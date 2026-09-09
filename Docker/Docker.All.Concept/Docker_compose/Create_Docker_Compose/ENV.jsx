🔐 How .env Works in Docker Compose (Step-by-Step)

Docker Compose supports .env natively.
You do NOT need extra libraries.

1️⃣ Project Structure
project-root/
│
├── .env
├── docker-compose.yml
│
├── server/
│   ├── Dockerfile
│   ├── package.json
│   └── index.js


⚠️ .env must be in the same folder as docker-compose.yml

2️⃣ Create .env File
NODE_ENV=development
PORT=9000
MONGO_URI=mongodb://mongo:27017/mydb


🚫 No quotes
🚫 No spaces
🚫 No commas

3️⃣ Use .env in docker-compose.yml
✅ Correct Way (Recommended)
version: "3.8"

services:
  node-app:
    build: ./server
    container_name: node_app
    ports:
      - "${PORT}:${PORT}"
    env_file:
      - .env
    depends_on:
      - mongo

  mongo:
    image: mongo:6
    container_name: mongo_db
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:

4️⃣ How Node.js Accesses .env
Inside Node app:
console.log(process.env.NODE_ENV);
console.log(process.env.MONGO_URI);


👉 Docker injects env vars directly into the container
👉 dotenv package is optional in Docker


5️⃣ env_file vs environment (Interview Question)

| Method              | Use case                   |
| ------------------- | -------------------------- |
| `.env` + `env_file` | Clean, secure, recommended |
| `environment:`      | Hard-coded values          |
| Docker secrets      | Production (K8s / Swarm)   |


6️⃣ Important Rules (Very Important ⚠️)
❌ DON’T DO THIS
MONGO_URI=mongodb://localhost:27017/db

✅ DO THIS
MONGO_URI=mongodb://mongo:27017/db


📌 Inside Docker → service name = hostname

7️⃣ Run the App
docker compose up --build


Check inside container:

docker exec -it node_app env

🧠 How Docker Compose .env REALLY Works (Internals)

1️⃣ Docker reads .env
2️⃣ Injects vars into container
3️⃣ Replaces ${VAR} in compose
4️⃣ Node reads process.env

🎯 Production Tip

For production:

.env → .env.prod

.gitignore .env

Use Docker secrets / Kubernetes config maps