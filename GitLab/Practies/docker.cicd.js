variables:
  IMAGE_NAME: my-node-app

stages:
  - build
  - deploy

build:
  stage: build
  image: docker:latest
  services:
    - docker:dind

  script:
    - docker build -t $IMAGE_NAME .
    - echo "Docker image built"

deploy:
  stage: deploy
  image: docker:latest
  services:
    - docker:dind

  script:
    - echo "Deploying Docker container"
    - docker run -d -p 9000:9000 $IMAGE_NAME