                Developer / User
                       |
                       |  docker build / docker run / docker pull
                       v
              +--------------------+
              |    Docker CLI      |
              +--------------------+
                       |
                       v
              +--------------------+
              |    Docker Engine   |
              |--------------------|
              | Docker Daemon      |
              | Container Runtime  |
              | Image Manager      |
              +--------------------+
                 /        |        \
                /         |         \
               v          v          v
        +-----------+ +-----------+ +-----------+
        |  Image    | | Container | | Networks  |
        |  Storage  | | Runtime   | | Volumes   |
        +-----------+ +-----------+ +-----------+
               |
               v
        +--------------------+
        |    Docker Registry |
        | (Docker Hub / ECR) |
        +--------------------+



        