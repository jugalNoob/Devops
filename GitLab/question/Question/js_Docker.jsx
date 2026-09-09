Great pipeline example 👍
Your question is “how Docker commands are used in separate stages” and how this job really runs internally.

I’ll explain in simple language → then production-level understanding.

🔹 First: What your current pipeline is doing
image: node:18


👉 This means:

GitLab Runner pulls Node 18 Docker image

Your job runs inside that container

You are already using Docker, just implicitly

Internal execution (important)
GitLab Runner
   ↓
docker pull node:18
   ↓
docker run node:18
   ↓
before_script
   ↓
script
   ↓
after_script

🔹 Why we separate Docker into stages

In real projects we separate:



| Stage   | Purpose              |
| ------- | -------------------- |
| build   | Install deps & build |
| test    | Run tests            |
| package | Create Docker image  |
| deploy  | Run container        |



👉 One responsibility per stage (best practice)

🔹 Example: Docker commands in separate stages (PRODUCTION WAY)
✅ Full multi-stage CI pipeline
stages:
  - build
  - test
  - docker
  - deploy

🔨 BUILD STAGE (Node build)
build_app:
  stage: build
  image: node:18
  script:
    - cd server
    - npm install
    - npm run build
  artifacts:
    paths:
      - server/dist


👉 Output saved for next stages

🧪 TEST STAGE
test_app:
  stage: test
  image: node:18
  script:
    - cd server
    - npm test

🐳 DOCKER STAGE (Docker commands live here)
docker_build:
  stage: docker
  image: docker:25
  services:
    - docker:25-dind
  script:
    - docker build -t mynodeapp:latest .
    - docker tag mynodeapp:latest registry.gitlab.com/myapp/node
    - docker push registry.gitlab.com/myapp/node


👉 Docker commands MUST run in Docker image

🚀 DEPLOY STAGE
deploy_app:
  stage: deploy
  image: docker:25
  script:
    - docker pull registry.gitlab.com/myapp/node
    - docker run -d -p 3000:3000 mynodeapp
  environment:
    name: production

🔹 Architecture Diagram (ASCII)
Code Push
   ↓
Build (Node)
   ↓
Test (Node)
   ↓
Docker Build
   ↓
Docker Push
   ↓
Deploy Container

🔹 Key Rule (VERY IMPORTANT)

❌ This will FAIL:

image: node:18
script:
  - docker build .


✅ Correct:

image: docker
services:
  - docker:dind


👉 Docker CLI needs Docker daemon

🔹 Your job vs production separation
Your current job (all-in-one)
Node container
  ├── run node
  ├── no build isolation
  └── no container packaging

Production job (clean separation)
Node container → Build/Test
Docker container → Image
Docker container → Deploy

🔹 Why this matters in interviews

Say this confidently:

“We separate Docker build and runtime into dedicated CI stages to isolate responsibilities, improve caching, and ensure reproducible deployments.”

🔹 BONUS: Multi-stage Dockerfile (Real World)
FROM node:18 AS builder
WORKDIR /app
COPY server .
RUN npm install && npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist .
CMD ["node", "index.js"]


👉 CI stage builds image, runtime stage is small & fast

🚀 Want next?

Docker-in-Docker vs Shell Runner

Kubernetes deploy stage

Node.js production GitLab pipeline

Blue-Green deployment