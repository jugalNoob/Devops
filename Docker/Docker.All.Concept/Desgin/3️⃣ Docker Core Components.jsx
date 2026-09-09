3️⃣ Docker Core Components
1️⃣ Docker CLI

Command line tool.

Examples:

docker build
docker run
docker pull
docker push
docker ps

2️⃣ Docker Engine

Core runtime that manages containers.

Components:

Docker Engine
   |
   |--- Docker Daemon (dockerd)
   |--- REST API
   |--- Container Runtime

3️⃣ Docker Image

An image is a template used to create containers.

Example:

Node.js Image
 ├── Ubuntu OS
 ├── Node.js Runtime
 └── Application Code


Example command:

docker build -t myapp .
