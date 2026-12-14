FROM node:22-alpine

ENV NODE_ENV=production
ENV CRIMIVEX_DEPLOY_API_PORT=4310
WORKDIR /srv/crimivex-deploy

COPY api/package.json ./package.json
RUN npm install --omit=dev --ignore-scripts   && npm cache clean --force   && addgroup -S crimivex   && adduser -S -G crimivex -h /srv/crimivex-deploy crimivex

COPY --chown=crimivex:crimivex api/ ./
COPY --chown=crimivex:crimivex index.html styles.css app.js ./
USER crimivex

EXPOSE 4310
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||4310)+'/livez').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.mjs"]
