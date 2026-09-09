1. Start Docker Compose
docker compose up

Starts all services defined in docker-compose.yml.

Run in background:

docker compose up -d

Rebuild images and start:

docker compose up --build

Rebuild + background:

docker compose up --build -d
2. Stop Docker Compose

Stop containers:

docker compose stop

Stop a specific service:

docker compose stop node-api

Stop and remove containers:

docker compose down

Remove containers + networks:

docker compose down

Remove containers + volumes ⚠️:

docker compose down -v

Remove containers + images:

docker compose down --rmi all

Remove everything:

docker compose down -v --rmi all
3. Build Commands

Build all services:

docker compose build

Build one service:

docker compose build node-api

Build without cache:

docker compose build --no-cache

Build and start:

docker compose up --build

Force recreation:

docker compose up --force-recreate
4. Check Containers

Show running containers:

docker compose ps

Show all containers:

docker compose ps -a

Show services:

docker compose config --services

Example:

node-api
mongodb
redis
outbox-worker
5. Logs

Show all logs:

docker compose logs

Follow logs in real time:

docker compose logs -f

Logs for one service:

docker compose logs node-api

Follow one service:

docker compose logs -f node-api

Last 100 lines:

docker compose logs --tail=100
6. Execute Commands Inside Container

Open shell:

docker compose exec node-api sh

If Bash exists:

docker compose exec node-api bash

Run Node command:

docker compose exec node-api node --version

Run npm:

docker compose exec node-api npm --version

Run Redis CLI:

docker compose exec redis redis-cli

Run Mongo shell:

docker compose exec mongodb mongosh
7. Restart

Restart everything:

docker compose restart

Restart one service:

docker compose restart node-api

Restart multiple:

docker compose restart node-api redis mongodb
8. Start / Stop Specific Services

Start only Node:

docker compose up node-api

Start Node in background:

docker compose up -d node-api

Start Node + its dependencies:

docker compose up -d --build node-api

Stop only Node:

docker compose stop node-api

Remove only Node:

docker compose rm node-api
9. Scale Services

For example:

docker compose up -d --scale node-api=3

Creates 3 Node API containers.

              Nginx
                |
       ┌────────┼────────┐
       ↓        ↓        ↓
    node-api node-api node-api

Note: If the service has a fixed host port such as:

ports:
  - "5000:5000"

scaling it directly can cause port conflicts.

10. Pull Images

Pull latest images:

docker compose pull

Pull one service:

docker compose pull redis
11. Remove Containers

Remove stopped containers:

docker compose rm

Force removal:

docker compose rm -f

Remove one:

docker compose rm node-api
12. Validate docker-compose.yml

Check configuration:

docker compose config

Very useful for finding YAML/environment-variable problems.

Check services only:

docker compose config --services

Check images:

docker compose config --images
13. Environment Variables

If your .env contains:

MONGO_URI=mongodb://mongodb:27017/app
REDIS_URL=redis://redis:6379

Compose automatically reads .env in the project directory.

You can also specify:

docker compose --env-file .env.production up -d
14. Docker Compose with Different Files

Default:

docker compose -f docker-compose.yml up -d

Production:

docker compose -f docker-compose.prod.yml up -d

Multiple Compose files:

docker compose \
  -f docker-compose.yml \
  -f docker-compose.prod.yml \
  up -d
15. Recreate After Code/Config Changes

Common development command:

docker compose up --build -d

If containers don't reflect configuration changes:

docker compose up --build --force-recreate -d

Complete reset:

docker compose down -v
docker compose up --build -d

⚠️ -v removes Compose-managed volumes, so don't use it if you need the persisted database data.

16. Volumes

List volumes:

docker volume ls

Compose volumes:

docker compose config --volumes

Remove Compose volumes:

docker compose down -v

Example:

services:
  mongodb:
    image: mongo
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:

Here:

MongoDB container
       ↓
   mongo-data
       ↓
Persistent database data
17. Networks

Show networks:

docker network ls

Inspect a network:

docker network inspect <network-name>

Compose normally creates a network automatically.

For example:

myproject_default

   node-api
      |
      ├── mongodb
      |
      └── redis

Inside Compose, services can communicate using their service names:

MONGO_URI=mongodb://mongodb:27017/mydb
REDIS_URL=redis://redis:6379

Not:

MONGO_URI=mongodb://localhost:27017/mydb

because localhost inside node-api means the Node container itself.

18. Run One-Time Commands

Run a command without starting a permanent container:

docker compose run node-api npm install

Run shell:

docker compose run node-api sh

Run migration:

docker compose run node-api npm run migrate

Remove temporary container automatically:

docker compose run --rm node-api npm run migrate
19. Copy Files

Docker Compose itself doesn't have the same cp command as the Docker CLI.

Use:

docker cp <container>:/path ./local-path

Find container:

docker compose ps

Example:

docker cp my-node-api:/app/logs ./logs
20. See Resource Usage
docker stats

For Compose containers:

docker compose stats

Useful for checking:

CPU
Memory
Network
Block I/O
21. Inspect Services

Inspect container:

docker inspect <container-name>

Using Compose:

docker compose ps

Then:

docker inspect <container-id>
22. Common Docker Compose Workflow

For your Node.js + MongoDB + Redis type project:

First time
docker compose up --build -d
Check
docker compose ps
Check logs
docker compose logs -f node-api
Enter Node container
docker compose exec node-api sh
Restart
docker compose restart node-api
Stop
docker compose stop