Docker Container — Question & Answer
1. What is a Docker Container?

Answer:
A Docker Container is a running instance of a Docker Image.

Simple:

Docker Image
     ↓
 docker run
     ↓
Docker Container

Example:

docker run nginx

Docker downloads the nginx image if it is not available locally and creates a container from it.

2. Why do we use Docker Containers?

Answer:
Containers are used to run applications in an isolated and consistent environment.

Benefits:

Same environment on development and production
Easy deployment
Application isolation
Easy scaling
Fast startup
Easy to remove/recreate
Dependency isolation

Example:

Your Computer
│
├── Node Container
├── MongoDB Container
├── Redis Container
└── Nginx Container

Each application runs separately.

3. What is the difference between Image and Container?

Answer:

Docker Image	Docker Container
Blueprint/template	Running instance
Read-only image layers	Has writable container layer
Does not run by itself	Runs the application
Created using Dockerfile/build	Created from image
Can create many containers	Is an instance of an image

Example:

Image: node:22
       ↓
       ├── Container 1
       ├── Container 2
       └── Container 3
4. How do you create a container?

Answer:

Use:

docker run nginx

General syntax:

docker run IMAGE

Example:

docker run node:22
5. What does docker run do?

Answer:

docker run generally:

Image
  ↓
Create Container
  ↓
Start Container
  ↓
Run Application

Example:

docker run redis
6. How do you run a container in the background?

Answer:

Use -d:

docker run -d nginx

-d means detached mode.

Your terminal is released while the container continues running.

7. How do you give a container a name?

Answer:

Use --name:

docker run -d --name my-nginx nginx

Now you can use:

docker stop my-nginx
docker start my-nginx
docker logs my-nginx

instead of using the container ID.

8. How do you see running containers?

Answer:

docker ps

Example:

CONTAINER ID   IMAGE   STATUS       PORTS
abc123         nginx   Up 2 minutes 0.0.0.0:8080->80/tcp
9. How do you see all containers?

Answer:

docker ps -a

This shows:

Running containers
Stopped containers
Exited containers
Created containers
10. What is the difference between docker ps and docker ps -a?

Answer:

docker ps

Shows running containers only.

docker ps -a

Shows all containers.

11. How do you stop a container?

Answer:

docker stop my-nginx

or:

docker stop CONTAINER_ID

stop gracefully asks the container's main process to terminate.

12. How do you start a stopped container?

Answer:

docker start my-nginx

Important:

docker start

starts an existing container.

While:

docker run

creates a new container from an image.

13. What is the difference between docker run and docker start?

Answer:

docker run

Creates and starts a new container.

docker run nginx
docker start

Starts an existing stopped container.

docker start my-nginx

Think:

docker run   → New container
docker start → Existing container
14. How do you restart a container?

Answer:

docker restart my-nginx

It stops and starts the container.

15. How do you remove a container?

Answer:

docker rm my-nginx

The container normally needs to be stopped first.

docker stop my-nginx
docker rm my-nginx
16. How do you force remove a running container?

Answer:

docker rm -f my-nginx

-f means force.

Be careful with this in production because it immediately removes the container.

17. How do you see container logs?

Answer:

docker logs my-nginx

To continuously watch logs:

docker logs -f my-nginx

-f means follow.

Very useful for debugging Node.js applications.

18. How do you execute a command inside a running container?

Answer:

Use:

docker exec -it my-container sh

For Bash:

docker exec -it my-container bash

Example:

docker exec -it node-app sh

Now you are inside the container.

19. What does -it mean?

Answer:

-it

combines:

-i → interactive
-t → terminal/TTY

Together:

docker exec -it my-container sh

gives you an interactive terminal inside the container.

20. How do you check the details of a container?

Answer:

docker inspect my-container

It can show information such as:

IP address
Network
Mounts
Environment variables
Container configuration
Image
Ports
21. How do you see the IP address of a container?

Answer:

You can use:

docker inspect my-container

or:

docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' my-container

But in Docker Compose, applications should normally communicate using the service name, rather than hard-coding container IPs.

Example:

Node → mongodb:27017
Node → redis:6379
22. How do you expose a container port?

Answer:

Use -p.

docker run -d -p 8080:80 nginx

Meaning:

Host machine       Container
    8080     →        80

So:

localhost:8080
      ↓
Container port 80
23. What is port mapping?

Answer:

Port mapping connects a host port to a container port.

Syntax:

-p HOST_PORT:CONTAINER_PORT

Example:

-p 5000:5000

Means:

Host 5000 → Container 5000
24. What happens if you don't use -p?

Answer:

The container can still run, but its port is not automatically exposed to the host through Docker's port publishing mechanism.

Example:

docker run -d nginx

The Nginx container may listen on port 80 internally, but you haven't published it as something like:

-p 8080:80
25. How do you pass environment variables to a container?

Answer:

Use -e.

docker run -d \
  -e NODE_ENV=production \
  -e PORT=5000 \
  my-node-app

Inside the container:

process.env.NODE_ENV

returns:

production
26. How do you mount a volume into a container?

Answer:

Use:

-v

Example:

docker run -d \
  -v mydata:/data \
  mongo

This allows data to persist outside the container's writable layer.

27. Why are volumes important?

Answer:

Containers are designed to be replaceable.

If you remove a container:

docker rm mongo

data stored only inside the container can be lost.

A volume provides persistent storage:

Container
    ↓
Volume
    ↓
Persistent Data

This is especially important for:

MongoDB
PostgreSQL
MySQL
Redis persistence
Uploaded files
28. Can multiple containers use the same Docker image?

Answer: Yes.

Example:

node:22
   ↓
   ├── node-app-1
   ├── node-app-2
   └── node-app-3

One image can create many containers.

This is useful for scaling applications.

29. Can one container contain multiple applications?

Answer: Technically you can run multiple processes, but the recommended Docker design is generally:

One main service/process per container.

For example:

Node.js → Container 1
MongoDB → Container 2
Redis   → Container 3
Nginx   → Container 4

This makes scaling and management easier.

30. What happens when a container stops?

Answer:

The container itself still exists, but its main process is no longer running.

Check:

docker ps -a

You may see:

STATUS
Exited (0)

You can start it again:

docker start my-container
31. What happens when the main process inside a container exits?

Answer:

The container normally stops.

Example:

CMD ["node", "app.js"]

If:

node app.js

exits, the container exits too.

Important concept:

Container lifetime
       =
Main process lifetime
32. What is a container ID?

Answer:

Every container gets a unique ID.

Example:

a8f72c91d123

You can use either the ID or container name:

docker stop a8f72c91d123

or:

docker stop my-app
33. How do you rename a container?

Answer:

docker rename old-name new-name

Example:

docker rename node-app backend-app
34. How do you copy files between host and container?

Answer:

Use:

docker cp

Host → Container:

docker cp app.js my-container:/app/app.js

Container → Host:

docker cp my-container:/app/log.txt .
35. What is container networking?

Answer:

Docker containers can communicate with each other through Docker networks.

Example:

Node Container
      ↓
 Docker Network
      ↓
MongoDB Container

In Compose, you commonly use the service name:

mongodb://mongodb:27017/mydb

not:

mongodb://localhost:27017/mydb

because localhost inside the Node container refers to the Node container itself.

Important Container Commands