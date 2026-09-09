Got it! You want a simple Docker Compose that only runs Node.js behind Nginx — no MongoDB, no Redis.
Here’s the clean production-ready setup.

1️⃣ Project Structure
project/
│
├── docker-compose.yml
├── nginx/
│   └── default.conf
├── server/
│   ├── Dockerfile
│   └── src/index.js

2️⃣ docker-compose.yml
version: "3.8"

services:
  node-app:
    build: ./server
    container_name: node_app
    expose:
      - "9000"   # Expose to Nginx internally
    restart: always

  nginx:
    image: nginx:alpine
    container_name: nginx_proxy
    ports:
      - "80:80"
    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - node-app
    restart: always

3️⃣ Nginx Config (nginx/default.conf)
server {
    listen 80;

    server_name localhost;

    location / {
        proxy_pass http://node-app:9000;  # Use service name as hostname
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}


✅ Key points:

node-app:9000 → Docker networking (service name = hostname)

expose in Node.js → visible to Nginx, not outside

Port 80 → accessible externally