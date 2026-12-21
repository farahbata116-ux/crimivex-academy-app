import { randomUUID } from 'node:crypto';
import { neon } from '@neondatabase/serverless';
import { S3Client, PutObjectCommand, GetObjectCommand, HeadObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { session } from '../lib/crimivex-admin.js';

const allowedTypes = new Set(['cover_front','cover_spine','cover_back','interior_image','figure','table','attachment']);
const allowedMime = new Set(['image/jpeg','image/png','image/webp','application/pdf']);
const clean = (v: unknown, max = 500) => typeof v === 'string' ? v.trim().slice(0,max) : '';
const error = (res: any, status: number, message: string) => res.status(status).json({ error: message });
function storage() {
  const endpoint = process.env.CRIMIVEX_PUBLISHER_S3_ENDPOINT;
  const accessKeyId = process.env.CRIMIVEX_PUBLISHER_S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.CRIMIVEX_PUBLISHER_S3_SECRET_ACCESS_KEY;
  const bucket = process.env.CRIMIVEX_PUBLISHER_S3_BUCKET;
  const region = process.env.CRIMIVEX_PUBLISHER_S3_REGION || 'us-east-1';
  if (!endpoint || !accessKeyId || !secretAccessKey || !bucket) throw new Error('Private Publisher storage is not configured.');
  return {
    bucket,
    client: new S3Client({ region, endpoint, forcePathStyle: process.env.CRIMIVEX_PUBLISHER_S3_FORCE_PATH_STYLE === 'true', credentials: { accessKeyId, secretAccessKey } })
  };
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control','no-store, private');
  const actor = session(req.headers.cookie || '');
  if (!actor) return error(res,401,'Publisher administrator sign-in required.');
  const connection = process.env.CRIMIVEX_PUBLISHER_DATABASE_URL || process.env.DATABASE_URL;
  if (!connection) return error(res,503,'Publisher database is not configured.');
  try {
    const sql = neon(connection);
    const { client, bucket } = storage();
    if (req.method === 'POST') {
      const body = req.body || {}, action = clean(body.action,30);
      const publicationId = clean(body.publicationId,80);
      if (!publicationId) return error(res,400,'Publication ID is required.');
      const exists = await sql`SELECT id FROM public.publisher_publications WHERE id::text=\${publicationId} LIMIT 1`;
      if (!exists.length) return error(res,404,'Publication not found.');
      if (action === 'upload-url') {
        const filename = clean(body.filename,180).replace(/[^a-zA-Z0-9._-]+/g,'-').replace(/^-+|-+$/g,'') || 'publication-asset';
        const contentType = clean(body.contentType,100).toLowerCase();
        const assetType = clean(body.assetType,40);
        const byteSize = Number(body.byteSize);
        if (!allowedTypes.has(assetType) || !allowedMime.has(contentType)) return error(res,400,'Unsupported asset type or file format.');
        if (!Number.isFinite(byteSize) || byteSize < 1 || byteSize > 15 * 1024 * 1024) return error(res,400,'Files must be smaller than 15 MB.');
        const key = publicationId + '/' + randomUUID() + '-' + filename;
        const command = new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: contentType });
        const uploadUrl = await getSignedUrl(client,command,{expiresIn:300});
        return res.status(200).json({ uploadUrl, objectKey:key, contentType, expiresIn:300 });
      }
      if (action === 'record') {
        const key = clean(body.objectKey,1024), filename = clean(body.filename,180), contentType = clean(body.contentType,100).toLowerCase();
        const assetType = clean(body.assetType,40), altText = clean(body.altText,500);
        if (!key.startsWith(publicationId + '/') || !filename || !allowedTypes.has(assetType)) return error(res,400,'Invalid asset record.');
        const head = await client.send(new HeadObjectCommand({ Bucket:bucket,Key:key }));
        const size = Number(head.ContentLength || 0);
        if (size < 1 || size > 15 * 1024 * 1024 || head.ContentType !== contentType) return error(res,400,'Uploaded asset failed file validation.');
        const rows = await sql`INSERT INTO public.publisher_assets(publication_id,asset_type,object_key,original_filename,content_type,byte_size,alt_text) VALUES (\${publicationId}::uuid,\${assetType},\${key},\${filename},\${contentType},\${size},\${altText}) RETURNING id,asset_type,original_filename,content_type,byte_size,created_at`;
        const downloadUrl = await getSignedUrl(client,new GetObjectCommand({Bucket:bucket,Key:key}),{expiresIn:3600});
        await sql`INSERT INTO public.publisher_audit_events(publication_id,actor_label,action,details) VALUES (\${publicationId}::uuid,\${actor.email},'asset_uploaded',jsonb_build_object('asset_type',\${assetType},'filename',\${filename}))`;
        return res.status(201).json({ asset:rows[0], downloadUrl });
      }
      return error(res,400,'Unknown asset action.');
    }
    if (req.method === 'GET') {
      const id = clean(req.query?.id,80);
      if (id) {
        const rows = await sql`SELECT id,publication_id,asset_type,object_key,original_filename,content_type,byte_size,alt_text,created_at FROM public.publisher_assets WHERE id::text=\${id} LIMIT 1`;
        if (!rows.length) return error(res,404,'Asset not found.');
        const downloadUrl = await getSignedUrl(client,new GetObjectCommand({Bucket:bucket,Key:rows[0].object_key}),{expiresIn:3600});
        return res.status(200).json({asset:rows[0],downloadUrl});
      }
      const publicationId = clean(req.query?.publicationId,80);
      if (!publicationId) return error(res,400,'Publication ID is required.');
      const rows = await sql`SELECT id,asset_type,original_filename,content_type,byte_size,alt_text,created_at FROM public.publisher_assets WHERE publication_id::text=\${publicationId} ORDER BY created_at DESC`;
      const assets = await Promise.all(rows.map(async (item:any) => {
        const keyRows = await sql`SELECT object_key FROM public.publisher_assets WHERE id=\${item.id}::uuid LIMIT 1`;
        const downloadUrl = keyRows.length ? await getSignedUrl(client,new GetObjectCommand({Bucket:bucket,Key:keyRows[0].object_key}),{expiresIn:3600}) : null;
        return {...item,downloadUrl};
      }));
      return res.status(200).json({assets});
    }
    res.setHeader('Allow','GET, POST');
    return error(res,405,'Method not allowed.');
  } catch (err) {
    console.error('[CRIMIVEX Publisher assets]',err);
    return error(res,500,'Publisher asset operation could not be completed.');
  }
}
