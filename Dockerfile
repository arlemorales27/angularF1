# ==========================================
# 1. BUILD STAGE: Angular 22 Compilation
# ==========================================
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies first for Docker layer caching
COPY package*.json ./
RUN npm ci

# Copy full source and build production bundle
COPY . .
RUN npm run build

# ==========================================
# 2. RUNTIME STAGE: Production Nginx Server
# ==========================================
FROM nginx:alpine

# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy built Angular files to Nginx web root
COPY --from=builder /app/dist/game-dev-en-papel/browser /usr/share/nginx/html

# Copy custom nginx configuration template
# The official nginx docker image automatically uses envsubst on files in
# /etc/nginx/templates/*.template and outputs to /etc/nginx/conf.d/*.conf
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Default port (Render automatically sets $PORT in runtime, e.g. 10000)
ENV PORT=80

EXPOSE 80 10000

CMD ["nginx", "-g", "daemon off;"]
