FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY server/package*.json ./server/
COPY shared/package*.json ./shared/

# Install dependencies
RUN npm ci

# Copy source
COPY . .

# Build server
RUN npm run build -w server

# Prune dev dependencies
RUN npm prune --production

EXPOSE 3001

CMD ["node", "server/dist/index.js"]
