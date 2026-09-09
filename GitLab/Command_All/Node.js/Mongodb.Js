variables:
  NODE_ENV: "test"
  SERVER_PORT: "9000"
  MONGO_URI: "mongodb://mongo:27017/testdb"

stages:
  - run
  - test
  - docker

run-stage:
  stage: run
  timeout: 5m
  image: node:18

  only:
    - main

  before_script:
    - echo "Starting Node.js application"

  artifacts:
    paths:
      - simple/node_modules/

  script:
    - echo "name tes"
    - cd simple
    - npm install

  environment:
    name: node-app
    url: http://localhost:9000

  retry: 2

test-node:
  stage: test

  image: node:18

  services:
    - mongo:7

  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'

  before_script:
    - echo "start node running"
    - cd server
    - npm install

  script:
    - echo "node app running"
    - node app.js &
    - sleep 10
    - curl http://localhost:$SERVER_PORT/home

  retry: 2

docker-test:
  stage: docker

  image: docker:25

  services:
    - docker:25-dind

  script:
    - cd server
    - docker build -t node-app:v1 .