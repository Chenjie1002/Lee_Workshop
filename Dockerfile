FROM node:20-slim AS builder

WORKDIR /app

# Install dependencies including build tools
COPY package*.json ./
RUN npm install

# Copy source and compile both frontend (Vite) and backend (esbuild)
COPY . .
RUN npm run build

# Production image
FROM node:20-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Install only production dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Copy compiled frontend and bundled server from builder stage
COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/server.cjs"]
