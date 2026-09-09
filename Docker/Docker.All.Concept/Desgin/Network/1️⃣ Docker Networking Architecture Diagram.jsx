Docker Networking Architecture

Networking in Docker allows containers to communicate with:

other containers

the host machine

external internet services

Docker uses virtual networks managed by the Docker Engine.

1️⃣ Docker Networking Architecture Diagram


                        Internet
                           |
                           |
                    +--------------+
                    |  Host Server |
                    |--------------|
                    | Docker Engine|
                    +--------------+
                         |     |
                ----------     ----------
               |                         |
        +-------------+           +-------------+
        | Container A |           | Container B |
        | (Node API)  |           | (Redis DB)  |
        +-------------+           +-------------+
               |                         |
               -------- Docker Network ---
                        (Bridge)



                        Example services:

Node.js

Redis

Containers communicate via internal IP or service name.

Example:

Node.js → redis:6379