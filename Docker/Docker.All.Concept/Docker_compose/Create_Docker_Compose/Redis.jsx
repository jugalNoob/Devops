1️⃣ Updated Docker Compose (Node.js + MongoDB + Redis)


version: "3.8"

services:
  node-app:
    build: ./server
    container_name: node_app
    ports:
      - "9000:9000"
    env_file:
      - .env
    depends_on:
      - mongo
      - redis

  mongo:
    image: mongo:6
    container_name: mongo_db
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  redis:
    image: redis:7-alpine
    container_name: redis_cache
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  mongo_data:
  redis_data:

2️⃣ What Changed?

| Service      | Purpose                                       |
| ------------ | --------------------------------------------- |
| `redis`      | In-memory cache for fast reads / hot data     |
| `depends_on` | Ensures Mongo and Redis start before Node app |
| `volumes`    | Persist Redis/Mongo data across restarts      |






