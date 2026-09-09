Docker Layer Caching

Docker layer caching is a feature of Docker that reuses previously built image layers to make builds much faster.

Instead of rebuilding everything, Docker only rebuilds the layers that changed.

1️⃣ Docker Layer Concept

Every instruction in a Dockerfile creates a new layer.

Example:

FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["node","index.js"]


Layer structure:

Layer 1  FROM node:18
Layer 2  WORKDIR /app
Layer 3  COPY package.json
Layer 4  RUN npm install
Layer 5  COPY source code
Layer 6  CMD node index.js


Docker stores these layers in cache.

2️⃣ Docker Layer Cache Architecture
             Dockerfile
                 |
                 v
        +-------------------+
        |  Layer 1          |
        |  Base Image       |
        +-------------------+
                 |
        +-------------------+
        |  Layer 2          |
        |  WORKDIR /app     |
        +-------------------+
                 |
        +-------------------+
        |  Layer 3          |
        |  COPY package.json|
        +-------------------+
                 |
        +-------------------+
        |  Layer 4          |
        |  npm install      |
        +-------------------+
                 |
        +-------------------+
        |  Layer 5          |
        |  COPY app code    |
        +-------------------+
                 |
              Container


Each layer is cached locally.

3️⃣ Example: First Build

Command:

docker build -t nodeapp .


Output:

Step 1/6 : FROM node:18
 ---> pulled image

Step 2/6 : WORKDIR /app
 ---> created layer

Step 3/6 : COPY package.json
 ---> created layer

Step 4/6 : RUN npm install
 ---> installing dependencies

Step 5/6 : COPY .
 ---> created layer


Everything is built from scratch.

4️⃣ Second Build (Using Cache)

If you change only source code, Docker reuses previous layers.

Example change:

index.js modified


Build output:

Step 1/6 : FROM node:18
 ---> Using cache

Step 2/6 : WORKDIR /app
 ---> Using cache

Step 3/6 : COPY package.json
 ---> Using cache

Step 4/6 : RUN npm install
 ---> Using cache

Step 5/6 : COPY .
 ---> rebuilding only this layer


Result:

⚡ Build becomes 10x faster.

5️⃣ Best Dockerfile for Caching (Node.js)

Good Dockerfile:

FROM node:18

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

CMD ["node","index.js"]


Why?

dependencies change rarely
source code changes often


So:

npm install layer cached
only code layer rebuilds

6️⃣ Bad Dockerfile (No Caching)
FROM node:18

WORKDIR /app

COPY . .

RUN npm install


Problem:

COPY . .


Any file change → npm install runs again.

Slow build.

7️⃣ Real Production Optimization

Large companies structure Dockerfiles like this:

1. base image
2. dependency install
3. build
4. runtime copy


Example:

Base Image
   |
Dependencies
   |
Build Application
   |
Runtime Container

8️⃣ Interview Answer (Short)

Docker layer caching works by storing each Dockerfile instruction as a layer.
During rebuilds, Docker reuses unchanged layers from cache, so only modified layers are rebuilt, making builds faster.

✅ Example one-line:

Docker layer caching improves build performance by reusing previously built layers instead of rebuilding the entire image.