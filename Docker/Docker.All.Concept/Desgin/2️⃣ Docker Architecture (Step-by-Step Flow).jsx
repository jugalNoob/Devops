        Developer
            |
            |  docker build
            v
      +--------------+
      |  Dockerfile  |
      +--------------+
            |
            v
      +--------------+
      |  Docker Image|
      +--------------+
            |
            | docker push
            v
     +--------------------+
     |    Registry        |
     | (Docker Hub)       |
     +--------------------+
            |
            | docker pull
            v
      +------------------+
      |   Docker Engine  |
      +------------------+
            |
            | docker run
            v
      +------------------+
      |   Container      |
      | Running App      |
      +------------------+
