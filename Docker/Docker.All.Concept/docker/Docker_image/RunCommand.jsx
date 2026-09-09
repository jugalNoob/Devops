docker run -d -p 9000:9000 --name nodeapp my-node-image

docker run --name nodeapp -p 9000:9000 

1:::docker build -t  basic-app . 

2:: Run image from Docker Hub (ANY MACHINE)
docker run -d -p 9000:9000 --name basic-app jugalsharma/basic-app:1.0


🚀 Build & Run (AFTER FIX)
docker build -t basic-app .
docker run -d -p 9000:9000 --name basic-app basic-app


Open:



🚀 1️⃣ Build the Docker Image
docker build -t basic-app .

🔍 Meaning (Line by line)

docker build
👉 Tells Docker to create an image

-t basic-app
👉 Tag (name) the image as basic-app
(Like naming a file)

. (dot)
👉 Use the Dockerfile in the current folder

🧠 What actually happens?

Docker reads the Dockerfile

Executes each instruction (FROM, COPY, RUN, etc.)

Creates layers

Final output = Docker Image

📦 Result:
An image named basic-app is created.

Check it:

docker images

▶️ 2️⃣ Run the Docker Container
docker run -d -p 9000:9000 --name basic-app basic-app

🔍 Meaning (Line by line)
🔹 docker run

👉 Create AND start a container from an image

🔹 -d (detached mode)

👉 Run container in background

Without -d:

Terminal stays busy

With -d:

Terminal is free ✅

🔹 -p 9000:9000 (Port Mapping)

👉 Connect host port → container port

HOST (your laptop) : CONTAINER (Docker)
9000               : 9000


🧠 This allows you to open:

http://localhost:9000


⚠️ Interview Trap:

Left side → machine

Right side → container

🔹 --name basic-app

👉 Give a custom name to the container

Without this:

docker run basic-app


Docker auto-generates name like:

happy_morse 😄

🔹 basic-app (Image name)

👉 This is the image used to create the container

📌 Image → Blueprint
📌 Container → Running instance

🔄 Full Flow (Super Simple)
Dockerfile
   ↓
docker build
   ↓
Image (basic-app)
   ↓
docker run
   ↓
Container (basic-app running)

🧠 Real-Life Analogy


| Docker Term  | Real Life       |
| ------------ | --------------- |
| Dockerfile   | Recipe          |
| Image        | Cooked food     |
| Container    | Eating the food |
| docker build | Cooking         |
| docker run   | Serving         |



🧪 Useful Commands After Run
docker ps              # running containers
docker ps -a           # all containers
docker logs basic-app  # view logs
docker stop basic-app  # stop container
docker rm basic-app    # remove container

🎯 Interview One-Liners (Gold ✨)

Image is immutable

Container is a running image

docker build → creates image

docker run → creates + starts container

-p maps host to container port

-d runs container in background

If you want next:

🔥 Why container exits immediately

🔥 Difference between CMD vs ENTRYPOINT

🔥 Production Docker commands

🔥 Docker + Node.js interview questions