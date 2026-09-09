| Command              | Use                 |
| -------------------- | ------------------- |
| `docker images`      | List images         |
| `docker build`       | Build image         |
| `docker pull`        | Download image      |
| `docker rmi`         | Remove image        |
| `docker tag`         | Version image       |
| `docker push`        | Upload image        |
| `docker image prune` | Clean unused images |




🐳 Docker – Manage Images (Explained)
1️⃣ docker build
👉 Build an image from a Dockerfile

Purpose:
Creates a Docker image from a Dockerfile.

Command

docker build -t myapp:1.0 .


Real life

You write a Node.js / Java / Python app

Dockerfile defines environment

build converts it into a reusable image

📌 Interview line:

docker build converts source code + Dockerfile into a runnable image.

2️⃣ docker history
👉 Show image layers (how image was built)

Command

docker history node:18


Use case

Debug large image size

See which layer added files

Optimize Dockerfile

📌 Interview line:

Every Docker image is made of layers; history shows them.

3️⃣ docker import
👉 Create image from a tar filesystem (NO Dockerfile)

Command

cat rootfs.tar | docker import - myimage:latest


Use case

Migrating legacy Linux filesystem

Not common in daily Dev work

📌 Key difference

| import         | build               |
| -------------- | ------------------- |
| No Dockerfile  | Requires Dockerfile |
| Raw filesystem | Layered image       |




4️⃣ docker inspect
👉 Deep details about image

Command

docker inspect myapp:1.0


Shows

Entrypoint

CMD

ENV variables

Architecture

Created time

📌 Interview line:

inspect is used for debugging & configuration verification.

5️⃣ docker load

👉 Load image from tar file

Command

docker load -i myimage.tar


Use case

Transfer images without internet

Move image between servers

📌 Scenario

Prod server has no internet → use docker save + docker load

6️⃣ docker ls (actually docker image ls)
👉 List all images

Command

docker image ls
# or
docker images


Shows

Repository

Tag

Image ID

Size

7️⃣ docker prune
👉 Remove unused images

Command

docker image prune


Remove ALL unused images:

docker image prune -a


📌 Use case

Free disk space

CI/CD servers

⚠️ Dangerous in production if not careful

8️⃣ docker pull
👉 Download image from registry (Docker Hub)

Command

docker pull node:18


Use case

Get base images

Run containers without building

📌 Interview line:

pull downloads image, run creates container.

9️⃣ docker push
👉 Upload image to registry

Steps

docker tag myapp:1.0 username/myapp:1.0
docker push username/myapp:1.0


Use case

CI/CD pipeline

Share image with team

Deploy to Kubernetes

📌 Interview line:

Images must be tagged with registry username before pushing.

🔟 docker rm (image)
👉 Remove image

Command

docker rmi myapp:1.0


Force remove:

docker rmi -f myapp:1.0


📌 Rule

Image cannot be deleted if container is using it

1️⃣1️⃣ docker save
👉 Export image as tar file

Command

docker save -o myapp.tar myapp:1.0


Use case

Backup

Offline transfer

Disaster recovery

1️⃣2️⃣ docker tag
👉 Create alias for image

Command

docker tag SOURCE_IMAGE TARGET_IMAGE


Example

docker tag 200689790a0a myapp:latest


📌 Important

Tag does NOT duplicate image

Multiple tags → same image ID

🔁 Image lifecycle (INTERVIEW GOLD)
Dockerfile
   ↓ build
Image
   ↓ tag
Registry
   ↓ pull
Server
   ↓ run
Container

🧠 One-line interview summary

Docker images are immutable templates. Containers are runtime instances of images.

If you want, I can also give:

🔥 Top Docker interview Q&A

📦 Docker image vs container deep dive

🚀 Docker + Node.js real project example

☸️ Docker images in Kubernetes