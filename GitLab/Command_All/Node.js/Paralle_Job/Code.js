variables:
  name: "jugal sharma"

stages:
  - run
  - test

run-stage:
  stage: run

  image: node:18

  allow_failure: true

  before_script:
    - cd server
    - npm install -g nodemon

  only:
    - master

  cache:
    paths:
      - server/node_modules/

  script:
    - echo $name
    - cd server
    - nodemon app.js

  environment:
    name: "jugal"
    url: "http://localhost:9000/home"

  after_script:
    - echo "your job successful"

docker-test:
  stage: test

  script:
    - echo "Docker test running"

github-test:
  stage: test

  script:
    - echo "GitHub test running"