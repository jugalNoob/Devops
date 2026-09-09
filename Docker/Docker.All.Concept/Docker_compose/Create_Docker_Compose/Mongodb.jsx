version: "3.8"

services:
  node-app:
    build: ./server
    container_name: node_app
    ports:
      - "9000:9000"
    depends_on:
      - mongo

  mongo:
    image: mongo:6
    container_name: mongo
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:




  mongo:
  image: mongo:6
  ports:
    - "27017:27017"
  volumes:
    - mongo-data:/data/db
  healthcheck:
    test: ["CMD", "mongo", "--eval", "db.adminCommand('ping')"]
    interval: 10s
    timeout: 5s
    retries: 5


:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::


✅ Final docker-compose.yml (Node.js + MongoDB + ENV)
version: "3.8"

services:
  node-app:
    build: ./server
    container_name: node_app
    ports:
      - "9000:9000"
    environment:
      - NODE_ENV=development
      - PORT=9000
      - MONGO_URI=mongodb://mongo:27017/mydb
    depends_on:
      - mongo

  mongo:
    image: mongo:6
    container_name: mongo_db
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:

🧠 What’s happening here (important)
🔹 MongoDB Service
mongo:
  image: mongo:6


➡ Pulls MongoDB from Docker Hub
➡ Runs inside Docker network

🔹 Environment Variables
environment:
  - MONGO_URI=mongodb://mongo:27017/mydb


⚠️ Key rule
Inside Docker:

mongo = service name
localhost ❌

🔹 depends_on
depends_on:
  - mongo


➡ Ensures Mongo container starts before Node app