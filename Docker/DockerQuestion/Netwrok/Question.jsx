s. After Image → Container → Volume, the next important Docker topic is Network.

Docker Network — Question & Answer
Q1. What is Docker Network?

Answer:
Docker Network is a system that allows Docker containers to communicate with each other and with the outside world.

Simple:

Container A
     ↓
 Docker Network
     ↓
Container B

For example:

Node.js Container
       ↓
   Docker Network
       ↓
MongoDB Container
Q2. Why do we use Docker Network?

Answer: We use Docker Network to:

Allow containers to communicate.
Isolate containers from unrelated containers.
Give containers their own networking environment.
Allow service-to-service communication using names.
Connect containers in microservice applications.

Example:

Node.js
   ↓
mongodb
   ↓
redis

All three can communicate through a Docker network.

Q3. How do containers communicate?

Suppose we have:

node
mongodb
redis

Instead of:

mongodb://localhost:27017

inside the Node.js container, use:

mongodb://mongodb:27017

And Redis:

redis://redis:6379

Here:

mongodb → Docker service/container name
redis   → Docker service/container name

Docker's network DNS resolves these names.

Q4. Why not use localhost?

Answer:

Inside a container:

localhost

means that same container.

For example:

Node Container
localhost
   ↑
Node Container itself

It does not mean MongoDB.

So:

mongodb://localhost:27017

usually won't connect to a MongoDB running in another container.

Use:

mongodb://mongodb:27017
Q5. What are the main Docker network types?

The important network drivers are:

bridge
host
none
overlay
macvlan

For normal Docker Compose development, bridge is the most important.

Q6. What is Bridge Network?

Answer:

Bridge is the default networking mechanism for Docker containers on a single Docker host.

Example:

        Bridge Network
       ┌───────────────┐
       │               │
    Node.js          MongoDB
   Container        Container
       │               │
       └───────────────┘

Containers connected to the same bridge network can communicate.

Q7. What is the default Docker network?

Run:

docker network ls

You may see:

NETWORK ID     NAME      DRIVER
xxxx           bridge    bridge
xxxx           host      host
xxxx           none      null

Docker normally creates these default networks:

bridge
host
none
Q8. How do I create a network?
docker network create my-network

Check:

docker network ls
Q9. How do I run a container inside a network?
docker run -d \
  --name mongodb \
  --network my-network \
  mongo

Now MongoDB is connected to:

my-network

Another container:

docker run -d \
  --name node \
  --network my-network \
  my-node-app

Now:

node
 ↓
my-network
 ↓
mongodb

The Node container can use:

mongodb:27017
Q10. How do I connect an existing container to a network?
docker network connect my-network node

Disconnect:

docker network disconnect my-network node
Q11. How do I inspect a network?
docker network inspect my-network

This shows information such as:

connected containers
IP addresses
subnet
gateway
network configuration
Q12. How do I remove a network?
docker network rm my-network

If the network is being used by containers, Docker may refuse to remove it until those containers are disconnected/removed.

Q13. What is Docker Compose Networking?

This is very important.

Suppose:

services:

  node:
    image: my-node

  mongodb:
    image: mongo

  redis:
    image: redis

Compose automatically creates a network for the application.

Conceptually:

             Compose Network
          ┌───────────────────┐
          │                   │
       node                mongodb
          │                   │
          │                 redis
          │                   │
          └───────────────────┘

The services can communicate using their service names.

Q14. How does Node connect to MongoDB in Compose?
services:

  node:
    image: my-node
    environment:
      MONGO_URL: mongodb://mongodb:27017/mydb

  mongodb:
    image: mongo

Notice:

mongodb://mongodb:27017
           ↑
      service name

Not:

mongodb://localhost:27017
Q15. How does Node connect to Redis?
services:

  node:
    image: my-node
    environment:
      REDIS_URL: redis://redis:6379

  redis:
    image: redis

Again:

redis://redis:6379
       ↑
   service name
Q16. Do I need ports for container-to-container communication?

No, not necessarily.

Example:

services:

  node:
    image: my-node

  mongodb:
    image: mongo

Node can communicate with MongoDB through the Compose network:

mongodb:27017

You generally use ports when you want to expose a container service to the host machine or outside clients.

Example:

mongodb:
  image: mongo
  ports:
    - "27017:27017"

Then:

Host machine
     ↓
localhost:27017
     ↓
MongoDB container
Q17. What does ports mean?
ports:
  - "5000:5000"

Meaning:

HOST PORT : CONTAINER PORT
     ↓            ↓
    5000   →     5000

So:

Browser
   ↓
localhost:5000
   ↓
Docker
   ↓
Node Container :5000
Q18. What is the difference between Network and Port?
Network

Used mainly for:

Container ↔ Container
Port

Used mainly for:

Host ↔ Container

Example:

                Docker Network
        ┌─────────────────────────┐
        │                         │
 Browser → Host → Node → MongoDB │
        │           ↓             │
        │         Redis            │
        └─────────────────────────┘
Q19. What is Host Network?

With:

docker run --network host my-app

the container uses the host's network stack rather than getting the normal isolated container network.

Conceptually:

Container
    │
    └── Host Network

It reduces network isolation and is mainly useful for specific workloads.

Q20. What is None Network?
docker run --network none my-app

The container gets essentially no normal network connectivity.

Useful when a container should be isolated from networking.

Q21. What is Overlay Network?

Overlay network is mainly used when containers need to communicate across multiple Docker hosts, particularly with Docker Swarm.

Conceptually:

Docker Host 1              Docker Host 2

   Node                        Mongo
     │                           │
     └────── Overlay Network ────┘

For normal single-machine Docker Compose development, you usually don't need it.

Q22. What is Network Isolation?

Suppose:

Network A
 ├── Node
 └── MongoDB

Network B
 ├── Payment
 └── Database

Containers in Network A and Network B are separated unless you explicitly connect them through another network.

This helps with:

security
isolation
architecture
microservices
Q23. Can one container belong to multiple networks?

Yes.

Example:

             network-frontend
                    │
                  Node
                    │
             network-backend
                    │
                 MongoDB

Node can be connected to both networks.

docker network connect network-frontend node
docker network connect network-backend node

This can be useful when separating frontend/backend/database traffic.

Q24. Important Docker Network Commands
Command	Purpose
docker network ls	List networks
docker network create app-net	Create network
docker network inspect app-net	Inspect network
docker network connect app-net node	Connect container
docker network disconnect app-net node	Disconnect container
docker network rm app-net	Remove network
docker network prune	Remove unused networks
Q25. Docker Network Interview Answer

If interviewer asks:

What is Docker Network?

You can answer:

Docker Network provides communication between containers and controls how containers communicate with each other, the host, and external systems. In Docker Compose, services normally communicate through a shared network using service names such as mongodb or redis instead of localhost.

Docker Architecture — Now Your Order Is Good

You have learned the main Docker concepts in this order:

1. Docker Architecture
        ↓
2. Docker Image
        ↓
3. Docker Container
        ↓
4. Docker Volume
        ↓
5. Docker Network
        ↓
6. Docker Compose
        ↓
7. Dockerfile
        ↓
8. Multi-stage Build
        ↓
9. Health Check
        ↓
10. Production Docker

The 4 most important concepts to remember are:

IMAGE
  ↓
Blueprint

CONTAINER
  ↓
Running application

VOLUME
  ↓
Persistent data

NETWORK
  ↓
Container communication

And for your MERN project:

              Docker Network
        ┌─────────────────────────┐
        │                         │
   React/Node                MongoDB
        │                         │
        ├──────────────→ Redis    │
        │                         │
        └──────────────→ API      │
        └─────────────────────────┘

This is the foundation you need before moving into Docker Compose + MERN + Redis + MongoDB + Nginx + microservices.