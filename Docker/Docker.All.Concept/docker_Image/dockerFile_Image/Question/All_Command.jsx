1. FROM

Every Dockerfile normally starts with:

FROM node:18

It tells Docker:

Start with this image.

Examples:

FROM node:18
FROM python:3.12
FROM nginx:alpine

You can also use multiple FROM instructions for multi-stage builds:

FROM node:18 AS builder

FROM node:18-alpine
2. WORKDIR

Sets the working directory.

WORKDIR /app

Now:

RUN npm install

runs inside:

/app

instead of /.

3. COPY

Copies files into the image.

COPY package.json ./

Copy everything:

COPY . .

Copy from another stage:

COPY --from=builder /app /app

This is extremely important for multi-stage Dockerfiles.

4. ADD

Similar to COPY, but has additional behavior.

ADD app.tar.gz /app

Docker can automatically extract local tar archives.

For normal application files, prefer COPY.

COPY . .

is generally clearer than:

ADD . .
5. RUN

Runs a command during image building.

RUN npm install

Another example:

RUN apt-get update && apt-get install -y curl

Think:

docker build
      ↓
RUN executes
      ↓
image created
6. CMD

Defines the default command when the container starts.

CMD ["node", "app.js"]

Then:

docker run myapp

runs:

node app.js

Important:

RUN  → build time
CMD  → container start time
7. ENTRYPOINT

Defines the main executable.

Example:

ENTRYPOINT ["node"]

Then:

docker run myapp app.js

effectively runs:

node app.js
CMD vs ENTRYPOINT
CMD	ENTRYPOINT
Default command	Main executable
Easier to override	Usually harder to override
CMD ["node","app.js"]	ENTRYPOINT ["node"]

They can also work together:

ENTRYPOINT ["node"]
CMD ["app.js"]

Result:

node app.js
8. EXPOSE

Documents which port the application listens on.

EXPOSE 9000

If Node.js uses:

app.listen(9000);

you can document:

EXPOSE 9000

But this doesn't publish the port.

You still need:

docker run -p 9000:9000 myapp
9. ENV

Creates an environment variable available in the container.

ENV NODE_ENV=production

Your Node.js application can access it:

console.log(process.env.NODE_ENV);

Output:

production

Multiple:

ENV NODE_ENV=production
ENV PORT=9000
10. ARG

Defines a variable available mainly during image build.

ARG NODE_VERSION=18

FROM node:${NODE_VERSION}

Build:

docker build --build-arg NODE_VERSION=20 .

Then Docker uses:

FROM node:20
ARG vs ENV
ARG	ENV
Build-time	Available to running container
Mainly docker build	Build + runtime
ARG VERSION=18	ENV NODE_ENV=production
11. USER

Changes the user that runs commands/application.

Example:

USER node

Instead of running your Node application as root, you can run it as the non-root node user.

This is an important security practice.

12. VOLUME

Defines a location intended for persistent/mounted data.

VOLUME ["/data"]

For example:

Container
   │
   └── /data
          │
          ▼
       persistent storage

Useful for databases and persistent application data, although modern Docker setups often explicitly manage volumes with docker run or Compose.

13. LABEL

Adds metadata to an image.

LABEL maintainer="Jugal"
LABEL app="node-backend"

You can inspect it with Docker commands.

14. HEALTHCHECK

Tells Docker how to determine whether your container is healthy.

For example:

HEALTHCHECK --interval=30s --timeout=5s \
  CMD curl -f http://localhost:9000/health || exit 1

Your application might have:

GET /health

and return:

{
  "status": "ok"
}

Docker can then monitor the application.

15. ONBUILD

Runs an instruction when another Dockerfile uses your image as a base.

Example:

ONBUILD COPY . /app

Imagine:

Your base image
       ↓
Another Dockerfile
       ↓
FROM your-image
       ↓
ONBUILD executes

This is more advanced and less commonly needed for normal Node.js applications.

16. SHELL

Changes the shell Docker uses for shell-form commands.

Example:

SHELL ["/bin/bash", "-c"]

Normally Linux images use something like:

/bin/sh

You might use Bash when you specifically need Bash behavior.

17. STOPSIGNAL

Specifies the signal Docker sends when stopping the container.

STOPSIGNAL SIGTERM

For most applications, you can leave the default.

Most important for you

Since you're learning Node.js + Docker, focus on these first:

FROM
WORKDIR
COPY
RUN
CMD
EXPOSE
ENV
ARG
USER

Then learn:

ENTRYPOINT
HEALTHCHECK
VOLUME

And later:

ADD
LABEL
ONBUILD
SHELL
STOPSIGNAL