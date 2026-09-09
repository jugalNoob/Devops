docker-compose.yml – Dev + Prod Ready
version: "3.9"

services:
  server:
    # ======================
    # DEVELOPMENT SETUP
    # ======================
    # Use official Node.js image + live code updates
    image: node:20
    command: node app.js
    working_dir: /app
    volumes:
      - ./server:/app   # Bind mount local folder for live code updates
    ports:
      - "3000:3000"     # Development port
    restart: "no"

    # ======================
    # PRODUCTION SETUP
    # ======================
    # Uncomment these lines for production
    # build: ./server    # Build custom image from Dockerfile
    # container_name: node-file
    # ports:
    #   - "9000:9000"    # Production port
    # restart: always

How This Works

Development (default)

Uses image: node:20

volumes: ./server:/app → live code updates reflected immediately

Run:

docker compose up


Visit: http://localhost:3000

Edit server/app.js, changes are live.

Production (switch to build)

Comment out the development section and uncomment production section:

# image: node:20
# volumes: ./server:/app
# ports: "3000:3000"
build: ./server
container_name: node-file
ports:
  - "9000:9000"
restart: always


Run:

docker compose up -d --build


Container runs custom image, port 9000, code is static, restart policy ensures it stays alive.

Tips

Keep a single Compose file and just comment/uncomment sections depending on dev or prod.

For production, ensure your ./server/Dockerfile is optimized:

FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
CMD ["node", "app.js"]


This keeps the image small and production-ready.

✅ Summary


| Mode        | Docker Setup               | Ports | Code Updates       |
| ----------- | -------------------------- | ----- | ------------------ |
| Development | `image: node:20 + volumes` | 3000  | Live updates       |
| Production  | `build: ./server`          | 9000  | Must rebuild image |
