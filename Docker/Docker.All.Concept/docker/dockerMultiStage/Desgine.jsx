            Docker Build
                |
                v
        +-------------------+
        |  Stage 1 Builder  |
        |-------------------|
        | node:18           |
        | npm install       |
        | build app         |
        +-------------------+
                 |
                 | copy result
                 v
        +-------------------+
        |  Stage 2 Runtime  |
        |-------------------|
        | node:18-alpine    |
        | smaller image     |
        | run application   |
        +-------------------+
                 |
                 v
             Container


             | Benefit           | Explanation                 |
| ----------------- | --------------------------- |
| Smaller image     | Removes build dependencies  |
| More secure       | Only runtime files included |
| Faster deployment | Lightweight container       |
| Production ready  | Used in real systems        |



5️⃣ Image Size Example

Without multi-stage:

Node image + build tools + source
≈ 900MB


With multi-stage:

Node Alpine + app
≈ 150MB

6️⃣ Build and Run

Build image:

docker build -t mynodeapp .


Run container:

docker run -p 3000:3000 mynodeapp

7️⃣ Real Production Example

Typical container stack:

            Client
               |
               v
        +-------------+
        |   Nginx     |
        +-------------+
               |
        -------------------
        |        |        |
     Node API  Node API  Node API
        |
        v
      Redis


Used technologies:

Node.js

Redis

Nginx

✅ Interview one-line answer

Multi-stage Docker builds allow us to use multiple base images in one Dockerfile, so we build the application in one stage and copy only the required artifacts into a smaller production image.