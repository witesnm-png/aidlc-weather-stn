FROM node:22-alpine

WORKDIR /app

# Install dependencies first (layer caching)
COPY package.json ./
RUN npm install --omit=dev

# Copy source
COPY src/ ./src/

# Expose API port
EXPOSE 3001

# Create data directory for SQLite volume mount
RUN mkdir -p /data

ENV PORT=3001

CMD ["node", "--experimental-sqlite", "src/index.js"]
