docker run --env-file .env -p 9000:9000 myapp

docker run -d --env-file .env 9000:9000 name .


Your first command is correct. The second has one small mistake: remove the . at the end.

1. Build image
docker build -t my-webhook:latest .

Meaning:

docker build     → build Docker image
-t               → give image a name/tag
my-webhook       → image name
latest           → tag
.                → use current folder as build context

You get:

my-webhook:latest


2. Run container

Use:

docker run -p 9000:9000 my-webhook:latest

Not:

docker run -d -p 9000:9000 my-webhook:latest .
What does -p 9000:9000 mean?
Your computer        Container
     ↓                  ↓
   port 9000  ─────→  port 9000

So if your Node.js app is listening on:

app.listen(9000);

you can access:

localhost:9000
Complete flow
Dockerfile
    ↓
docker build
    ↓
my-webhook:latest  ← Image
    ↓
docker run
    ↓
Container
    ↓
Node.js :9000
    ↑
localhost:9000

Remember:

docker build -t my-webhook:latest .
docker run -p 9000:9000 my-webhook:latest

The . is needed for docker build because it specifies the build context, but it is not needed after the image name in docker run.