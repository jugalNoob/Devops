🔹 Interview One-Line Answer 🎯

Multi-stage Dockerfile reduces image size and improves security by separating build and runtime environments.

🔹 Interview Questions You’ll Get

❓ Why multi-stage builds?
✔ Reduce image size
✔ Remove build dependencies
✔ Improve security

❓ How many FROM allowed?
✔ Multiple

❓ Is multi-stage mandatory?
✔ No, but best practice for production


🔹 Full Dockerfile
FROM node:18 AS backend-builder
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .

FROM node:18-alpine
WORKDIR /app
COPY --from=backend-builder /app /app
EXPOSE 9000
CMD ["node", "index.js"]

🧱 STAGE 1 – BUILD STAGE
1️⃣ FROM node:18 AS backend-builder
FROM node:18 AS backend-builder


📌 What it means

Uses Node.js version 18

Names this stage backend-builder

📌 Why

This stage is used to install dependencies

Name allows us to copy files later

👉 Interview line:

AS backend-builder names the build stage for reuse.

2️⃣ WORKDIR /app
WORKDIR /app


📌 What it means

Creates /app directory inside container

All commands run inside /app

📌 Why

Keeps code organized

Avoids writing full paths every time

3️⃣ COPY package*.json ./
COPY package*.json ./


📌 What it means

Copies package.json + package-lock.json

📌 Why

Docker layer caching 🚀

If code changes but dependencies don’t → npm install is skipped

👉 Interview keyword: Layer caching

4️⃣ RUN npm install --production
RUN npm install --production


📌 What it means

Installs only production dependencies

📌 Why

Skips devDependencies

Smaller image

Faster container start

❓ Why not normal npm install?

Dev dependencies not needed in production

5️⃣ COPY . .
COPY . .


📌 What it means

Copies all project files to /app

📌 Why

App code needed to run

🚀 STAGE 2 – RUNTIME STAGE
6️⃣ FROM node:18-alpine
FROM node:18-alpine


📌 What it means

Uses lightweight Alpine Linux Node image

📌 Why

Much smaller image

Better security

Faster deployments

📦 Size comparison:

node:18 → ~1GB

node:18-alpine → ~40MB

7️⃣ WORKDIR /app
WORKDIR /app


📌 What it means

Sets working directory again (new stage = fresh container)

📌 Why

Each stage is independent

8️⃣ COPY --from=backend-builder /app /app
COPY --from=backend-builder /app /app


📌 What it means

Copies files from stage 1 to stage 2

📌 Why

Only required output is moved

Build tools stay behind ❌

👉 Interview line:

Copies build artifacts from builder stage to runtime stage.

9️⃣ EXPOSE 9000
EXPOSE 9000


📌 What it means

Documents that app runs on port 9000

📌 Why

Helps Docker and developers

Does NOT open port automatically

🔟 CMD ["node", "index.js"]
CMD ["node", "index.js"]


📌 What it means

Default command when container starts

Runs Node.js application

📌 Why

Keeps container alive

Starts backend server

❗ JSON array format is best practice

🔥 What This Dockerfile Achieves


| Benefit          | Result         |
| ---------------- | -------------- |
| Smaller image    | ✅ Alpine       |
| Faster build     | ✅ Caching      |
| Secure           | ✅ No dev tools |
| Production ready | ✅              |
 