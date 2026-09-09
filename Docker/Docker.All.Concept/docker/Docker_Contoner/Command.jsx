🧪 Debug if container exits
docker logs basic-app
docker ps -a



🔥 MOST USED COMMANDS (MEMORIZE)

docker run
docker ps -a
docker logs
docker exec
docker stop
docker rm

 docker stop basic-app   

 docker start basic-app   


Docker Container Commands (ALL IMPORTANT)
🔹 Create & Run Containers
▶️ docker run

Create and start a container

docker run nginx
docker run -d -p 80:80 --name web nginx
docker run -it ubuntu bash

▶️ docker create

Create container without starting

docker create --name myapp nginx

🔹 Start / Stop / Restart
▶️ docker start

docker start myapp

▶️ docker stop
docker stop myapp

▶️ docker restart
docker restart myapp

▶️ docker pause / docker unpause


docker pause myapp

docker unpause myapp

🔹 List Containers

▶️ docker ps

Running containers

docker ps

▶️ docker ps -a

All containers

docker ps -a

🔹 Remove Containers

▶️ docker rm

docker rm myapp


Force remove:

docker rm -f myapp


Remove all stopped containers:

docker container prune

🔹 Logs & Debugging (VERY IMPORTANT)
▶️ docker logs
docker logs myapp
docker logs -f myapp

▶️ docker inspect

Full container details

docker inspect myapp

▶️ docker stats

Live CPU / Memory usage

docker stats

▶️ docker top

Running processes inside container

docker top myapp

🔹 Execute Commands Inside Container
▶️ docker exec
docker exec -it myapp bash
docker exec myapp ls


📌 Interview tip:

exec runs command in an already running container.

🔹 Attach / Detach
▶️ docker attach
docker attach myapp


Detach without stopping:

CTRL + P + Q

🔹 Copy Files
▶️ docker cp
docker cp myapp:/app/log.txt .
docker cp local.txt myapp:/app/

🔹 Container Lifecycle Management
▶️ Auto-remove container
docker run --rm nginx

▶️ Rename container
docker rename oldname newname

▶️ Update container resources
docker update --memory 512m myapp

🔹 Networking with Containers
▶️ Port mapping
docker run -p 9000:9000 myapp

▶️ List container networks
docker network ls

🔹 Environment Variables
docker run -e NODE_ENV=production myapp


From file:

docker run --env-file .env myapp

🔹 Volume Mounting

▶️ Bind mount

docker run -v $(pwd):/app myapp

▶️ Named volume

docker volume create myvol

docker run -v myvol:/data myapp

🔹 Container Save / Export

▶️ Export container filesystem

docker export myapp > myapp.tar

🔹 Kill Container (Immediate stop)

docker kill myapp

🔹 Container Events
docker events

🧠 Container vs Image (INTERVIEW MUST)


