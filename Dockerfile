FROM node:26-alpine

LABEL io.modelcontextprotocol.server.name="io.github.DasRed/opencloud-mcp"

ENV NODE_ENV=production
ENV OPENCLOUD_MCP_SERVER_HOST=0.0.0.0
ENV OPENCLOUD_MCP_SERVER_PORT=3000

WORKDIR /var/www

# dist is one bundle with every dependency, package.json only provides the version
COPY ./package.json /var/www/package.json
COPY ./dist /var/www/dist

# nothing is written to disk and no port below 1024 is needed
USER node

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD node -e "fetch('http://127.0.0.1:' + process.env.OPENCLOUD_MCP_SERVER_PORT + '/healthz').then((response) => process.exit(response.ok ? 0 : 1)).catch(() => process.exit(1))"

# without npm, it wants to write logs and the container runs read-only
CMD ["node", "dist/index.js"]
