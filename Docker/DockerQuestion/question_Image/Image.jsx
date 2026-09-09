es. Let's make this in Question → Answer format for your Docker notes, starting with Docker Image.

Docker Image — Questions & Answers
Q1. What is a Docker Image?

Answer:
A Docker Image is a read-only template/package that contains everything required to create and run a container.

It can contain:

Application code
Runtime
Libraries
Dependencies
Configuration
Required files

Simple definition:

Docker Image = Blueprint for creating a Docker Container.

Q2. Why do we use Docker Images?

Answer:
We use Docker Images so that an application can run with the same environment everywhere.

For example:

Developer Computer
       ↓
Docker Image
       ↓
Testing Server
       ↓
Docker Image
       ↓
Production Server
       ↓
Docker Image

The same image can be used in development, testing and production.

This helps avoid:

"It works on my machine."

Q3. What is the difference between Image and Container?

Answer:

Docker Image	Docker Container
Blueprint/template	Running instance
Read-only	Has a writable container layer
Used to create containers	Runs the application
Stored locally/registry	Created from an image
Example: node:22	Example: running Node container

Think about a house:

Image
  ↓
Blueprint

Container
  ↓
Actual house created from blueprint
Q4. How is a Docker Image created?

Usually using a Dockerfile.

Example:

FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

CMD ["npm", "start"]

Then:

docker build -t my-node-app .

Flow:

Dockerfile
    ↓
docker build
    ↓
Docker Image
    ↓
docker run
    ↓
Container
Q5. What is a Dockerfile?

Answer:
A Dockerfile is a text file containing instructions for building a Docker Image.

Example:

FROM node:22
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "start"]

Each instruction helps construct the image.

Q6. What does FROM do?
FROM node:22

Answer:
FROM specifies the base image.

Here:

node:22

is the base image.

It already provides Node.js and the required runtime environment.

Q7. What does docker build do?
docker build -t my-app .

Answer:
It reads the Dockerfile and builds a Docker Image.

Breakdown:

docker
  ↓
Docker CLI

build
  ↓
Build an image

-t my-app
  ↓
Give image a name

.
  ↓
Use current directory as build context
Q8. What is an image tag?

Example:

node:22

Here:

node
 ↓
Image name

22
 ↓
Tag

Another example:

my-app:1.0
my-app → image name
1.0     → tag
Q9. What happens if we don't specify a tag?

For example:

docker pull node

Docker generally uses the default tag:

latest

So it is equivalent to requesting:

node:latest

But in production, explicitly pinning a version is usually safer.

Q10. Where do Docker Images come from?

There are two common ways.

1. Pull an existing image
docker pull redis

The image can come from a registry such as Docker Hub.

2. Build your own image
docker build -t my-app .
Dockerfile
    ↓
docker build
    ↓
Your Image
Q11. What is Docker Registry?

Answer:
A Docker Registry is a place where Docker Images are stored and distributed.

Example:

Docker Registry
      ↓
 ┌────┴────┐
 ↓         ↓
Node      Redis
Image     Image

You can:

docker pull redis

to download an image.

And:

docker push username/my-app:1.0

to upload your image to a registry you have access to.

Q12. What is Docker Hub?

Answer:
Docker Hub is a public container image registry provided by Docker.

For example:

docker pull node:22
docker pull redis:7
docker pull mongo:8

These images can be obtained from Docker Hub.

Q13. What is an image layer?

Docker Images are built in layers.

Example:

FROM node:22
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

Conceptually:

Layer 5 → COPY application
Layer 4 → npm install
Layer 3 → package files
Layer 2 → WORKDIR
Layer 1 → node:22

Each Dockerfile instruction can contribute to the image's layer structure.

Q14. Why are Docker layers useful?

Answer:
Layers allow Docker to reuse cached build results.

Suppose:

FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

If you only change:

app.js

Docker can often reuse the previous layers and rebuild only the affected later layer(s).

This makes builds faster.

Q15. What is Docker Image Cache?

Answer:
Docker stores previously built layers and can reuse them during another build.

Example:

docker build -t my-app .

Docker may say:

Using cache

That means it reused an existing layer instead of rebuilding it.

Q16. How do you build without cache?
docker build --no-cache -t my-app .

This forces Docker to rebuild the image without using the normal build cache.

Docker Image Commands
Q17. How do you list Docker Images?
docker images

Modern equivalent:

docker image ls
Q18. How do you pull an image?
docker pull node:22

Example:

docker pull redis:7
Q19. How do you remove an image?
docker image rm my-app

or:

docker rmi my-app
Q20. How do you inspect an image?
docker image inspect my-app

This provides information such as:

Image ID
Layers
Architecture
Environment
Entrypoint
Metadata
Q21. How do you see Docker image history?
docker history my-app

This helps you see the layers/instructions that contributed to the image.

Q22. How do you tag an image?
docker tag my-app username/my-app:1.0

Now you have:

my-app
   ↓
username/my-app:1.0

The tag doesn't necessarily create a second copy of all image data; it creates another reference to the image.

Q23. How do you push an image?

First login:

docker login

Tag:

docker tag my-app username/my-app:1.0

Push:

docker push username/my-app:1.0

Flow:

Local Image
     ↓
docker tag
     ↓
Registry Name
     ↓
docker push
     ↓
Docker Registry
Q24. How do you download an image?
docker pull username/my-app:1.0
Q25. Can one image create multiple containers?

Yes.

For example:

             Node Image
                 |
       ┌─────────┼─────────┐
       ↓         ↓         ↓
   Container  Container  Container
      #1         #2         #3

Commands could be:

docker run -d my-app
docker run -d my-app
docker run -d my-app

All three containers can be created from the same image.

Important Interview Questions
Q26. Is a Docker Image mutable or immutable?

Answer:
A Docker Image is treated as immutable.

If you need a changed application image, you normally build a new image.

For example:

my-app:1.0
     ↓
Code changed
     ↓
Build new image
     ↓
my-app:1.1
Q27. Does a Docker Image run?

Answer:
No.

An image itself is not the running application.

Image
  ↓
docker run
  ↓
Container
  ↓
Application runs
Q28. Can you delete an image while its container is using it?

Normally Docker will prevent removal of an image that is referenced by an existing container unless you force removal, and force-removing images can have consequences.

So first understand:

Image
  ↓
Container

The container is created from the image.

Q29. What is the difference between docker build and docker pull?

Answer:

docker build

Creates an image from a Dockerfile/build context.

docker pull

Downloads an existing image from a registry.

Dockerfile → build → Image
Registry   → pull  → Local Image
Q30. What is the complete Docker Image lifecycle?
Dockerfile
    ↓
docker build
    ↓
Docker Image
    ↓
docker tag
    ↓
docker push
    ↓
Docker Registry
    ↓
docker pull
    ↓
Docker Image
    ↓
docker run
    ↓
Container
⭐ Interview Short Answer

If the interviewer asks:

What is a Docker Image and why do we use it?

You can answer:

A Docker Image is a read-only, versioned template containing the application, runtime, dependencies, and required files needed to create a container. We use Docker Images to package applications into a consistent environment so the same application image can run reliably across development, testing, and production.