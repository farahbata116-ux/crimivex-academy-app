# CRIMIVEX Academy Credential Vault — Phase 1

- AES-256-GCM encryption at the API boundary with a unique 96-bit nonce and authentication tag per secret.
- Only ciphertext, nonce, tag and a non-reversible key fingerprint are stored in Neon.
- Master key is read from CRIMIVEX_VAULT_KEY, a 32-byte base64 value stored in the hosting secret manager.
- Admin-only access based on active Academy administrator profile.
- List returns metadata only. Reveal is explicit, audited and no-cache. Rotation re-encrypts with a fresh nonce.
- No secret values are logged or returned by normal list operations.

## Required host configuration
Generate 32 random bytes using a trusted local secret manager or password manager, base64-encode them, and add as CRIMIVEX_VAULT_KEY in the Academy hosting environment. Never paste it into chat, GitHub, a source file, or the database. Keep a protected offline recovery copy. Do not change the key after credentials have been stored unless a key-rotation migration is prepared; losing the key makes stored credentials unrecoverable.

## Remaining
- Link credentials to services in the UI.
- Add delete/revoke workflow with dual confirmation.
- Add key-version migration and controlled key rotation.
- Test key isolation, decrypt failures, access audit and backup recovery.
- Do not use this vault for highly regulated personal data or MFA one-time codes.
