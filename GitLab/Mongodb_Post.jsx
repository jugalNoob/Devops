variables:
  NODE_ENV: "test"
  SERVER_PORT: "9000"
variables:
  NODE_ENV: "test"
  SERVER_PORT: "9000"

stages:
  - build
  - test
  - test-post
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
  script:
    - echo "Running Node.js"
    - echo $NODE_ENV
    - cd server
    - node index.js &
    - sleep 2
    - curl http://localhost:$SERVER_PORT/home

# ---------------- TEST POST ----------------
test-post:
  stage: test-post
  image: node:18
  script:
    - echo "Running POST test"
    - echo $NODE_ENV
    - cd server
    - node index.js &
    - sleep 2
    - curl -X POST "http://localhost:$SERVER_PORT/post?email=xxx.com&password=12345"


    //////// ---------------Mongodb Image Deplution  -=------------------------------------------------


    GitLab provides containers via services.

✅ Final Working .gitlab-ci.yml (MongoDB Connected)
variables:
  NODE_ENV: "test"
  SERVER_PORT: "9000"
  MONGO_URL: "mongodb://mongo:27017/testdb"

stages:
  - build
  - test
  - test-post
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
    - echo "Running Node.js"
    - echo $NODE_ENV
    - echo $MONGO_URL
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
    - echo "Running POST test"
    - echo $NODE_ENV
    - echo $MONGO_URL
    - cd server
    - npm install
    - node index.js &
    - sleep 5
    - curl -X POST "http://localhost:$SERVER_PORT/post?email=xxx.com&password=12345"


    // Docker Deploy

    docker_build:
  stage: docker
  image: docker:25
  services:
    - docker:25-dind
  script:
    - cd server
    - docker build -t mynodeapp:latest .


deploy_app:
  stage: deploy
  image: docker:25
  script:
    - cd server
     - docker run -d -p 3000:3000 mynodeapp:latest
     - docker ps
  environment:
    name: production


    # ---------------- DEPLOY TO GITHUB ----------------
deploy-github:
  stage: deploy
  image: alpine:latest
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'
  before_script:
    - apk add --no-cache git
  script:
    - git config --global user.email "ci@gitlab.com"
    - git config --global user.name "GitLab CI"
    - git remote add github https://$GITHUB_TOKEN@github.com/USERNAME/REPO.git
    - git push github main