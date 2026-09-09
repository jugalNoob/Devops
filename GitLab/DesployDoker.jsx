variables:
  NODE_ENV: "test"
  SERVER_PORT: "9000"
  MONGO_URL: "mongodb://mongo:27017/testdb"
  DOCKER_TLS_CERTDIR: ""

stages:
  - build
  - test
  - test-post
  - docker
  - deploy

# ---------------- BUILD ----------------
build-node:
  stage: build
  image: node:18
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'
  script:
    - cd server
    - npm install
  artifacts:
    paths:
      - server/dist

# ---------------- TEST GET ----------------
test-node:
  stage: test
  image: node:18
  services:
    - name: mongo:6
      alias: mongo
  script:
    - cd server
    - npm install
    - node index.js &
    - sleep 5
    - curl http://localhost:$SERVER_PORT/home

# ---------------- TEST POST ----------------
test-post:
  stage: test-post
  image: node:18
  services:
    - name: mongo:6
      alias: mongo
  script:
    - cd server
    - npm install
    - node index.js &
    - sleep 5
    - curl -X POST "http://localhost:$SERVER_PORT/post?email=xxx.com&password=12345"

# ---------------- DOCKER BUILD ----------------
docker_build:
  stage: docker
  image: docker:25
  services:
    - docker:25-dind
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'
  script:
    - cd server
    - docker build -t mynodeapp:latest .
