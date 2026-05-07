# Stage 1: Build the application
FROM oven/bun:1 AS builder

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Setup permissions for non-root user
RUN mkdir -p /var/cache/nginx/client_temp \
             /var/cache/nginx/proxy_temp \
             /var/cache/nginx/fastcgi_temp \
             /var/cache/nginx/uwsgi_temp \
             /var/cache/nginx/scgi_temp && \
    touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid /var/cache/nginx /var/log/nginx /etc/nginx/conf.d

# Configure Nginx with GitHub-specific CSP
RUN printf 'server {\n\
    listen 3000;\n\
    server_name _;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
\n\
    add_header X-Frame-Options "SAMEORIGIN";\n\
    add_header X-XSS-Protection "1; mode=block";\n\
    add_header X-Content-Type-Options "nosniff";\n\
    add_header Referrer-Policy "no-referrer-when-downgrade";\n\
\n\
    # Updated CSP:\n\
    # style-src & font-src: allow https sources for icons/fonts\n\
    # img-src: added avatars.githubusercontent.com\n\
    # connect-src: added api.github.com\n\
    add_header Content-Security-Policy "default-src '"'self'"'; script-src '"'self'"' '"'unsafe-inline'"'; style-src '"'self'"' '"'unsafe-inline'"' https:; font-src '"'self'"' data: https:; img-src '"'self'"' data: avatars.githubusercontent.com; connect-src '"'self'"' api.github.com;";\n\
\n\
    location ~* \\.(?:ico|css|js|gif|jpe?g|png|svg|woff2?|ttf|eot|map)$ {\n\
        expires 1y;\n\
        add_header Cache-Control "public, immutable";\n\
        try_files $uri =404;\n\
    }\n\
\n\
    location / {\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist /usr/share/nginx/html

USER nginx

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]