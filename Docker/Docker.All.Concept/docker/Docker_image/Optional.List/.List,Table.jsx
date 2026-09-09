1️⃣ Basic Dockerfile Structure
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "index.js"]


Each line is an instruction creating a layer.

2️⃣ Dockerfile Instructions Explained

| Instruction     | Description                                                                              | Optional / Common Use |
| --------------- | ---------------------------------------------------------------------------------------- | --------------------- |
| **FROM**        | Base image. Can be official or custom. Multi-stage builds use multiple FROMs.            | Required (first line) |
| **WORKDIR**     | Sets the working directory inside the container. All subsequent instructions run here.   | Optional              |
| **RUN**         | Executes commands during build (e.g., install packages).                                 | Optional              |
| **CMD**         | Default command when container runs. Only one CMD per Dockerfile.                        | Optional              |
| **ENTRYPOINT**  | Set a fixed command that cannot easily be overridden. CMD can provide default arguments. | Optional              |
| **COPY**        | Copy files/folders from host to container.                                               | Optional              |
| **ADD**         | Similar to COPY, but can also extract tar files and fetch URLs.                          | Optional              |
| **ENV**         | Set environment variables.                                                               | Optional              |
| **ARG**         | Define build-time arguments (passed with `--build-arg`).                                 | Optional              |
| **EXPOSE**      | Document which ports the container listens on. Doesn’t actually publish ports.           | Optional              |
| **VOLUME**      | Declare mount points for persistent storage.                                             | Optional              |
| **USER**        | Specify the user to run commands inside the container.                                   | Optional              |
| **LABEL**       | Add metadata like author or version.                                                     | Optional              |
| **HEALTHCHECK** | Configure a command to test container health at runtime.                                 | Optional              |
| **ONBUILD**     | Add triggers for child images that inherit from this image.                              | Rare / Optional       |
| **STOPSIGNAL**  | Define which signal stops the container.                                                 | Optional              |
| **SHELL**       | Change the default shell for RUN, CMD, ENTRYPOINT instructions.                          | Optional              |




3️⃣ Multi-Stage Build Example
# Stage 1: Build
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
CMD ["node", "dist/index.js"]


FROM … AS builder → gives a name to reference layers in another stage

COPY --from=builder → copy only necessary artifacts → smaller image

4️⃣ Dockerfile Best Practices

Minimize layers → combine commands using && in RUN.

Leverage caching → COPY only what changes frequently after dependencies.

Use .dockerignore → avoid copying unnecessary files (node_modules, logs).

Use multi-stage builds → keep final image small.

Set a non-root user → security best practice.

5️⃣ Example Optimized Node.js Dockerfile
# Stage 1: Build
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm ci --only=production
USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]


USER node → do not run as root

npm ci --only=production → only production dependencies

EXPOSE 3000 → documents port

Multi-stage → small image (~150MB vs 900MB)

6️⃣ Quick Interview Tip

CMD vs ENTRYPOINT:

CMD can be overridden at runtime:

docker run myapp node test.js


ENTRYPOINT is fixed; CMD provides default args.

RUN vs CMD:

RUN executes during build, makes a layer

CMD executes when container runs

ENV vs ARG:

ENV persists in runtime

ARG only available at build-time