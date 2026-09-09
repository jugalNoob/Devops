🐳 Dockerfile — All Concepts (Zero → Advanced)
1️⃣ What is a Dockerfile?

A Dockerfile is a blueprint for building a Docker image.

📌 It defines:

Base OS / runtime

App dependencies

Environment config

Startup command

👉 Dockerfile → Image → Container

2️⃣ Dockerfile Structure (Basic Flow)
FROM base-image
WORKDIR /app
COPY files
RUN commands
EXPOSE port
CMD start-command

3️⃣ Core Dockerfile Instructions (Must Know)
🔹 FROM (Base Image)
FROM node:18


📌 Rules:

Must be first instruction

Can use multiple FROM (multi-stage builds)

Best Practice
FROM node:18-alpine   # smaller, faster

🔹 WORKDIR (Working Directory)
WORKDIR /usr/src/app


✔ Replaces:

RUN mkdir /app
RUN cd /app


📌 Automatically creates directory if not exists

🔹 COPY vs ADD
COPY (Recommended ✅)
COPY package.json .

ADD (Avoid unless needed ❌)
ADD file.tar.gz /app


📌 ADD has extra features (auto-extract, remote URLs) → security risk

✔ Use COPY in production

🔹 RUN (Build-time execution)
RUN npm install


📌 Creates a new layer

❌ Bad:

RUN apt update
RUN apt install -y curl


✔ Good:

RUN apt update && apt install -y curl

🔹 CMD (Runtime command)
CMD ["node", "index.js"]


📌 Only ONE CMD allowed
📌 Can be overridden at runtime

❌ Shell form:

CMD node index.js


✔ Exec form (recommended):

CMD ["node", "index.js"]

🔹 ENTRYPOINT (Fixed command)
ENTRYPOINT ["node"]
CMD ["index.js"]


📌 ENTRYPOINT = fixed
📌 CMD = default args

Interview Question 🎯

Difference between CMD and ENTRYPOINT?

| CMD               | ENTRYPOINT       |
| ----------------- | ---------------- |
| Can be overridden | Cannot           |
| Default args      | Fixed executable |



🔹 EXPOSE (Documentation Only)
EXPOSE 3000


📌 Does NOT open port
📌 Actual mapping:

docker run -p 3000:3000 app

🔹 ENV (Environment Variables)
ENV NODE_ENV=production


Use in app:

process.env.NODE_ENV


✔ Best practice:

ENV NODE_ENV production

🔹 ARG (Build-time variables)
ARG NODE_VERSION=18
FROM node:${NODE_VERSION}


📌 Available only during build
📌 Not available in container runtime

🔹 USER (Security 🔐)

❌ Bad (default root):

USER root


✔ Good:

RUN addgroup app && adduser -S -G app app
USER app


📌 Prevents container escape attacks

🔹 VOLUME (Persistent Data)
VOLUME ["/data"]


📌 Used for:

DB data

Logs

Uploads

🔹 HEALTHCHECK (Production ⭐)
HEALTHCHECK --interval=30s --timeout=5s \
CMD curl -f http://localhost:3000/health || exit 1


📌 Used by:

Kubernetes

Docker Swarm

ECS

🔹 LABEL (Metadata)
LABEL maintainer="jugal@company.com"
LABEL version="1.0"

4️⃣ Layer Caching (Very Important ⚡)

❌ Bad (breaks cache):

COPY . .
RUN npm install


✔ Good:

COPY package*.json .
RUN npm install
COPY . .


📌 If code changes → deps cached

5️⃣ Multi-Stage Builds (Advanced ⭐⭐⭐)
Why?

Smaller images

No dev dependencies

Example (Node.js)
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json .
RUN npm install
COPY . .
RUN npm run build

# Runtime stage
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
CMD ["node", "dist/index.js"]


📉 Image size reduced by 60–70%

6️⃣ .dockerignore (Must Use 🚀)
node_modules
.git
.env
logs
Dockerfile


📌 Reduces:

Build time

Image size

Security risk

7️⃣ Node.js Production Dockerfile (BEST PRACTICE)
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "server.js"]

8️⃣ Common Dockerfile Errors (Interview 🔥)
❌ Dockerfile not found
failed to read dockerfile


✔ Fix:

docker build -f Dockerfile .

❌ npm install fails

✔ Use:

RUN npm ci

❌ Container exits immediately

✔ Ensure CMD exists
✔ App is not crashing

9️⃣ Dockerfile vs Docker Compose


| Dockerfile    | docker-compose       |
| ------------- | -------------------- |
| Build image   | Run multi-containers |
| App level     | System level         |
| One container | Many services        |


🔟 Interview Rapid-Fire Questions 🎯

Q: Why alpine image?
A: Smaller size, faster pull

Q: Why multi-stage?
A: Security + smaller image

Q: Why USER non-root?
A: Prevent privilege escalation

Q: CMD vs RUN?
A: RUN → build time, CMD → runtime

1️⃣1️⃣ Production Checklist ✅

✔ Multi-stage build
✔ Non-root user
✔ .dockerignore
✔ HEALTHCHECK
✔ Minimal base image
✔ ENV variables externalized