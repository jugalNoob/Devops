| Line               | Meaning                            |
| ------------------ | ---------------------------------- |
| `docker-test:`     | Job name                           |
| `stage: docker`    | Run in docker stage                |
| `image: docker:25` | Use Docker container               |
| `services:`        | Extra containers                   |
| `docker:25-dind`   | Docker-in-Docker service           |
| `cd server`        | Move into server folder            |
| `docker build`     | Create Docker image                |
| `-t node-app:v1`   | Image name + tag                   |
| `.`                | Current folder contains Dockerfile |




docker-test:
  stage: docker

  image: docker:25

  services:
    - docker:25-dind

  script:
    - cd server
    - docker build -t node-app:v1 .