| Command                                        | Purpose                      |
| ---------------------------------------------- | ---------------------------- |
| `docker build -t app .`                        | Build image from Dockerfile  |
| `docker images`                                | List Docker images           |
| `docker pull image`                            | Download image from registry |
| `docker rmi image`                             | Remove an image              |
| `docker run -d --name name -p 3000:3000 image` | Create + start container     |
| `docker ps`                                    | List running containers      |
| `docker ps -a`                                 | List all containers          |
| `docker start container`                       | Start stopped container      |
| `docker stop container`                        | Stop running container       |
| `docker restart container`                     | Restart container            |
| `docker rm container`                          | Remove container             |
| `docker logs container`                        | View container logs          |
| `docker exec -it container bash`               | Enter container shell        |
| `docker cp src dest`                           | Copy files in/out            |
| `docker inspect container`                     | Inspect container            |
| `docker stats`                                 | Monitor CPU/RAM              |



Got it! Let’s make a complete, clear guide for Docker container commands. Containers are the running instances of images, so these commands let you manage them.

Docker Container Commands Cheat Sheet
1. List Containers

Running containers only:

docker ps


All containers (including stopped ones):

docker ps -a


Columns you’ll see: CONTAINER ID, IMAGE, COMMAND, STATUS, PORTS, NAMES.

2. Run a Container
docker run [options] <image_name> [command]


Example:

docker run -d --name my-node -p 3000:3000 node:20


-d → run in detached mode (background)

--name → give the container a name

-p hostPort:containerPort → map ports

[command] → optional command inside container

3. Start / Stop / Restart a Container

Start stopped container:

docker start <container_id_or_name>


Stop a running container:

docker stop <container_id_or_name>


Restart a container:

docker restart <container_id_or_name>

4. Remove a Container
docker rm <container_id_or_name>


Remove stopped container only.

To force remove a running container:

docker rm -f <container_id_or_name>

5. View Container Logs
docker logs <container_id_or_name>


Options:

-f → follow logs in real-time

--tail 50 → last 50 lines

Example:

docker logs -f --tail 100 my-node

6. Attach to a Running Container
docker attach <container_id_or_name>


Shows live output and allows interaction if container accepts input.

Press Ctrl + P + Q to detach without stopping the container.

7. Execute a Command Inside a Container
docker exec [options] <container_id_or_name> <command>


Examples:

Open bash shell:

docker exec -it my-node bash


Run a Node.js script:

docker exec my-node node index.js

8. Copy Files In / Out of Container

Copy from host → container:

docker cp ./localfile.txt my-node:/app/localfile.txt


Copy from container → host:

docker cp my-node:/app/output.txt ./output.txt

9. Inspect a Container
docker inspect <container_id_or_name>


Shows detailed info: IP, mounts, ports, environment variables.

10. Stop All Containers
docker stop $(docker ps -q)


docker ps -q gives all running container IDs.

Remove all stopped containers:

docker container prune

11. Container Stats (Resource Usage)
docker stats


Live CPU, memory, network, and I/O stats for running containers.