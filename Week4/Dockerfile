FROM node:22-alpine AS frontend-build
WORKDIR /build/frontend
COPY frontend/package*.json ./
RUN npm install --no-audit --no-fund
COPY frontend/ ./
RUN npm run build

FROM node:22-alpine AS backend-runtime
WORKDIR /app
ENV NODE_ENV=production PORT=4000
COPY backend/package*.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY backend/server ./server
COPY --from=frontend-build /build/frontend/dist ./dist
RUN mkdir -p /app/server/uploads && chown -R node:node /app
USER node
EXPOSE 4000
CMD ["node", "server/index.js"]
