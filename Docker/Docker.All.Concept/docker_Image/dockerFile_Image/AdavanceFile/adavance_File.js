Correct version
FROM node:18 AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install


FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app /app

EXPOSE 9000

CMD ["node", "xxx.js"]
Your main mistake

You wrote:

COPY --from=/builder /app /app

It should be:

COPY --from=builder /app /app

Because builder is the stage name, not a filesystem path.

How this works

You have two stages:

                Dockerfile
                    │
                    ▼
        ┌─────────────────────────┐
        │ Stage 1: builder        │
        │                         │
        │ FROM node:18            │
        │ WORKDIR /app            │
        │ npm install             │
        │                         │
        │ /app                    │
        │ ├── package.json        │
        │ ├── node_modules        │
        │ └── ...                 │
        └────────────┬────────────┘
                     │
                     │ COPY --from=builder
                     ▼
        ┌─────────────────────────┐
        │ Stage 2: production     │
        │                         │
        │ FROM node:18-alpine     │
        │ WORKDIR /app            │
        │                         │
        │ Copy files from Stage 1 │
        │                         │
        │ CMD node xxx.js         │
        └─────────────────────────┘
Why use two stages?

The first stage:

FROM node:18 AS builder

is your build/install stage.

The second:

FROM node:18-alpine

is your final runtime image.

The final image can be smaller because Alpine is a lightweight Linux distribution.

One thing to understand carefully

This:

COPY --from=builder /app /app

copies everything inside /app from the builder stage, including:

/app
├── package.json
├── package-lock.json
├── node_modules
└── xxx.js

assuming those files were present in the builder stage.

So the final container gets the installed dependencies and application files.

Your complete flow
Stage 1
node:18
   ↓
/app
   ↓
package.json
   ↓
npm install
   ↓
node_modules
   ↓
application files

Stage 2
node:18-alpine
   ↓
COPY --from=builder
   ↓
/app
   ↓
EXPOSE 9000
   ↓
node xxx.js

Important: EXPOSE 9000 does not actually publish the port to your computer. When running the container, use:

docker run -p 9000:9000 my-app

Also, if you're building a normal Node.js app that doesn't need a compilation/build step, this two-stage setup is useful for learning, but you can m