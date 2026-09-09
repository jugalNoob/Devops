variables:
  NODE_ENV: "test"
  SERVER_PORT: "9000"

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

  
  rules:

    - if: '$CI_COMMIT_BRANCH == "main"'

  before_script:
    - echo "Starting Node.js application"

  script:
    - echo "name tes"
    - cd simple
    - npm install
    - node app.js

  environment:
    name: node-app
    url: http://localhost:9000

  retry: 2

test-github:
  stage: test
  image: node:18



security-test:
  stage: test

  allow_failure: true

  script:
    - npm audit

  script:
    - echo "Running test stage"
    - git config --global user.email "test@example.com"
    - git config --global user.name "CI Bot"
    - git init
    - git add .
    - git commit -m "CI test commit"
    - npm install
    - npm test

docker-test:
  stage: docker
  image: docker:25

  services:
    - docker:25-dind

  script:
    - cd server
    - docker build -t node-app:v1 .