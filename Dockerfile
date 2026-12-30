FROM node:20-alpine
WORKDIR /app
COPY package.json server.mjs README.md LICENSE ./
ENV NODE_ENV=production
CMD ["node", "server.mjs"]
