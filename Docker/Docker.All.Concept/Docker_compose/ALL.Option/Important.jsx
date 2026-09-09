2️⃣ Optional Fields Explained
build

Path to the directory containing Dockerfile.

Can include dockerfile and args.

build:
  context: ./server
  dockerfile: Dockerfile.prod
  args:
    NODE_ENV: production

image

Prebuilt Docker image to pull from registry.

Example:

image: node:18-alpine


Optional if build is used.

container_name

Override default container name.

Example:

container_name: my-node-app

ports

Map container ports to host.

Syntax: "host_port:container_port"

ports:
  - "9000:9000"

environment

Set environment variables.

environment:
  NODE_ENV: production
  MONGO_URL: mongodb://mongo:27017


Can also use .env file.

volumes

Mount persistent storage (volumes or bind mounts).

volumes:
  - mongo-data:/data/db
  - ./logs:/app/logs

depends_on

Specify service startup order.

depends_on:
  - mongo
  - redis


Note: This does not wait for service readiness.

networks

Connect containers to custom Docker networks.

networks:
  - backend


Define networks at bottom:

networks:
  backend:
    driver: bridge

restart

Container restart policy.

Options:


| Value            | Meaning                         |
| ---------------- | ------------------------------- |
| `no`             | Default, do not restart         |
| `always`         | Always restart if stopped       |
| `on-failure`     | Restart only on failure         |
| `unless-stopped` | Restart unless manually stopped |




command

Override the CMD from Dockerfile.

command: node src/index.js

entrypoint

Override the ENTRYPOINT from Dockerfile.

entrypoint: ["sh", "-c"]

healthcheck

Define container health for dependency checks.

healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:9000/health"]
  interval: 30s
  timeout: 10s
  retries: 5

logging

Configure logging driver and options.

logging:
  driver: "json-file"
  options:
    max-size: "10m"
    max-file: "3"

extra_hosts

Map hostnames to IPs inside container.

extra_hosts:
  - "host.docker.internal:host-gateway"

deploy (Swarm only)

Set replicas, resources, and placement.

deploy:
  replicas: 3
  resources:
    limits:
      cpus: "0.5"
      memory: 512M

secrets and configs

Use Docker secrets for sensitive info.

secrets:
  - db_password

3️⃣ Volumes & Networks Section
volumes:
  mongo-data:
  redis-data:

networks:
  backend:
    driver: bridge

4️⃣ Minimal Production Example
version: "3.8"

services:
  node-app:
    build: ./server
    container_name: node_app
    ports:
      - "9000:9000"
    environment:
      NODE_ENV: production
    volumes:
      - app-logs:/app/logs
    depends_on:
      - mongo
      - redis
    networks:
      - backend
    restart: always
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:9000/health"]
      interval: 30s
      retries: 3

  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
    networks:
      - backend

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data
    networks:
      - backend

volumes:
  mongo-data:
  redis-data:
  app-logs:

networks:
  backend:
    driver: bridge


✅ Summary / Interview Tip

Optional fields like volumes, networks, healthcheck, restart, depends_on allow production-ready, resilient, and persistent setups.

Always explain why each optional field is used during interviews: persistence, container communication, reliability, or monitoring.

If you want, I can make a diagram showing how all optional fields like volumes, networks, depends_on, healthcheck work together in a Node.js + MongoDB + Redis Docker Compose setup.

Do you want me to do that?