Docker Compose — Question & Answer
1. What is Docker Compose?

Answer:
Docker Compose is a tool used to define and run multiple Docker containers as one application.

For example, a MERN backend may need:

Node.js
MongoDB
Redis
Nginx

Instead of starting every container manually, Compose lets you define everything in one docker-compose.yml file.

2. Why do we use Docker Compose?

Answer:
We use Docker Compose to manage multiple containers easily.

Without Compose:

docker run ...
docker run ...
docker run ...
docker run ...

With Compose:

docker compose up

It can create and start the required services together.

3. What is docker-compose.yml?

Answer:
docker-compose.yml is the configuration file where we define our Docker application.

Example:

services:
  node:
    build: .
    ports:
      - "5000:5000"

  mongodb:
    image: mongo

  redis:
    image: redis

It defines:

Services
Images
Ports
Networks
Volumes
Environment variables
Dependencies
Health checks
Services
4. What is a service in Docker Compose?

Answer:
A service represents a containerized application component defined in the Compose file.

Example:

services:
  node:
    image: node:22

  mongodb:
    image: mongo

  redis:
    image: redis

Here we have three services:

node
mongodb
redis

Compose creates containers for these services.

5. What is the difference between service and container?

Answer:

Compose Service
      ↓
Container

A service is the configuration/definition.

A container is the actual running instance created from that definition.

Important Commands
6. How do you start Docker Compose?

Answer:

docker compose up

It creates and starts the services.

7. What does docker compose up -d mean?

Answer:

docker compose up -d

-d means detached mode.

The containers run in the background.

8. What does docker compose up --build do?

Answer:

docker compose up --build

It rebuilds the images before starting the services.

Useful when you changed your:

Dockerfile
dependencies
application code included in image
9. What does docker compose up --build -d mean?

Answer:

docker compose up --build -d

It:

Builds/rebuilds required images
Creates containers if needed
Starts containers
Runs them in the background

Very common during development.

10. How do you stop Compose containers?

Answer:

docker compose stop

This stops containers but does not remove them.

You can start them again:

docker compose start
11. What does docker compose down do?

Answer:

docker compose down

It normally removes:

Compose containers
Compose-created default network

The images and named volumes are generally kept.

12. Difference between stop and down?

Answer:

stop
docker compose stop

Stops containers.

down
docker compose down

Stops and removes Compose containers and the default network.

Remember:

stop → Stop
down → Stop + Remove
13. What does docker compose down -v do?

Answer:

docker compose down -v

It also removes the Compose-managed volumes.

⚠️ Be careful when using this with databases because persistent database data may be deleted.

14. How do you restart Compose services?

Answer:

docker compose restart

You can restart one service:

docker compose restart node
15. How do you see running Compose services?

Answer:

docker compose ps

To see stopped containers too:

docker compose ps -a
Logs
16. How do you see Compose logs?

Answer:

docker compose logs

For one service:

docker compose logs node
17. How do you continuously watch logs?

Answer:

docker compose logs -f

For Node:

docker compose logs -f node

-f means follow the logs.

18. How do you see only the last 100 log lines?

Answer:

docker compose logs --tail=100

For one service:

docker compose logs --tail=100 node
Execute Commands
19. How do you enter a running Compose container?

Answer:

docker compose exec node sh

If Bash exists:

docker compose exec node bash
20. What is the difference between exec and run?

Answer:

exec

Runs a command inside an existing running container.

docker compose exec node sh
run

Creates a new temporary container for the service.

docker compose run node npm test

Simple:

exec → Existing container
run  → New temporary container
Build
21. How do you build Compose images?

Answer:

docker compose build

Builds the images defined using build:.

22. How do you build without Docker's build cache?

Answer:

docker compose build --no-cache

Useful when you want a fresh image build.

23. What is the difference between image and build?

Answer:

image

Use an existing Docker image:

services:
  redis:
    image: redis
build

Build an image using a Dockerfile:

services:
  node:
    build: .

Simple:

image → Use existing image
build → Build your own image
Networking
24. Does Docker Compose automatically create a network?

Answer:
Yes. Compose normally creates a default network for the application.

Services on that network can communicate with each other.

Example:

node
 ↓
Docker Compose Network
 ↓
mongodb
redis
25. How does Node connect to MongoDB in Compose?

Answer:

Suppose:

services:
  node:
    ...
  mongodb:
    image: mongo

Node should use:

mongodb:27017

not:

localhost:27017

Example:

const url = "mongodb://mongodb:27017/mydb";

Why?

Inside the Node container:

localhost
   ↓
Node container itself

The service name:

mongodb
   ↓
MongoDB container
26. How does Node connect to Redis?

Answer:

If the service is:

services:
  redis:
    image: redis

Use:

redis:6379

Example:

const redisUrl = "redis://redis:6379";
Environment Variables
27. How do you use environment variables in Compose?

Answer:

Example:

services:
  node:
    environment:
      NODE_ENV: production
      PORT: 5000

Inside Node:

process.env.NODE_ENV
28. What is a .env file?

Answer:
A .env file stores environment values separately from the Compose YAML.

Example:

PORT=5000
MONGO_PORT=27017
REDIS_PORT=6379

Compose can use these variables.

Example:

services:
  node:
    ports:
      - "${PORT}:5000"
Volumes
29. Why do we use volumes in Docker Compose?

Answer:
Volumes provide persistent data storage.

Example:

services:
  mongodb:
    image: mongo
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:

Now MongoDB data can survive container recreation.

30. What happens to database data after docker compose down?

Answer:

Normally, a named volume is not removed by:

docker compose down

So database data remains.

But:

docker compose down -v

removes the Compose-managed volumes.

Dependencies
31. What is depends_on?

Answer:
depends_on defines a startup dependency between services.

Example:

services:
  node:
    depends_on:
      - mongodb

  mongodb:
    image: mongo

This tells Compose that mongodb should be started before node.

32. Does depends_on guarantee that MongoDB is ready?

Answer: Not by itself.

It primarily controls startup ordering. A container can be started while its application is still initializing.

For proper readiness handling, use:

healthcheck
+
depends_on condition

when appropriate.

Health Check
33. What is a healthcheck?

Answer:
A healthcheck tests whether a container's application is actually healthy/ready.

Example:

services:
  mongodb:
    image: mongo
    healthcheck:
      test: ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]
      interval: 10s
      timeout: 5s
      retries: 5

Docker can then track the health status.

Scaling
34. Can Docker Compose run multiple instances of a service?

Answer: Yes.

Example:

docker compose up --scale node=3

This can create multiple instances of the node service.

Conceptually:

          Load Balancer
               ↓
       ┌───────┼───────┐
       ↓       ↓       ↓
    Node 1   Node 2   Node 3
Configuration
35. What does docker compose config do?

Answer:

docker compose config

It validates and displays the final Compose configuration after processing things such as variables and Compose-file settings.

Very useful for debugging your YAML configuration.

36. How do you see Compose service names?

Answer:

docker compose config --services

Example:

node
mongodb
redis
nginx
37. How do you pull images defined in Compose?

Answer:

docker compose pull

It downloads newer versions of the configured images from their registries when available.

Practical MERN Example
38. How can Docker Compose run Node.js + MongoDB + Redis?

Answer:

Example:

services:

  node:
    build: .
    ports:
      - "5000:5000"
    depends_on:
      - mongodb
      - redis

  mongodb:
    image: mongo:8
    volumes:
      - mongo_data:/data/db

  redis:
    image: redis:7

volumes:
  mongo_data:

Start everything:

docker compose up --build -d

Architecture:

                 Docker Compose
                      │
        ┌─────────────┼─────────────┐
        ↓             ↓             ↓
      Node          MongoDB        Redis
     :5000           :27017        :6379
        │             │             │
        └─────────────┴─────────────┘
             Compose Network
Important Interview Questions
39. What is Docker Compose in one sentence?

Answer:

Docker Compose is a tool for defining and managing multi-container Docker applications using a Compose YAML file.

40. What is the most common Docker Compose command?

Answer:

docker compose up -d

It starts the application in detached mode.

41. What is the difference between docker compose up and docker compose start?

Answer:

docker compose up

Creates/recreates and starts services as needed.

docker compose start

Starts existing stopped containers.

42. What is the difference between docker compose down and docker compose rm?

Answer:

down brings the whole Compose application down and removes its containers/network.

rm removes stopped service containers.

43. What is Docker Compose networking?

Answer:

Docker Compose creates a network so services can communicate with each other using their service names.

Example:

Node → mongodb:27017
Node → redis:6379
44. Why shouldn't we use localhost between Compose services?

Answer:

Because localhost refers to the current container.

For example, inside Node:

localhost:27017

means:

Node container → port 27017

It does not mean MongoDB.

Use:

mongodb:27017

instead.

⭐ Docker Compose Lifecycle

Remember this flow:

docker-compose.yml
       ↓
docker compose build
       ↓
Docker Images
       ↓
docker compose up
       ↓
Containers
       ↓
Running Application
       ↓
docker compose logs
       ↓
Debug
       ↓
docker compose stop
       ↓
Stopped Containers
       ↓
docker compose down
       ↓
Containers Removed
Most important commands to remember
docker compose up
docker compose up -d
docker compose up --build
docker compose down
docker compose down -v
docker compose start
docker compose stop
docker compose restart
docker compose ps
docker compose logs
docker compose logs -f
docker compose exec
docker compose run
docker compose build
docker compose build --no-cache
docker compose pull
docker compose config
docker compose config --services
docker compose up --scale node=3

Interview shortcut:

Compose = YAML file + multiple services + networking + volumes + environment variables + one-command application management.