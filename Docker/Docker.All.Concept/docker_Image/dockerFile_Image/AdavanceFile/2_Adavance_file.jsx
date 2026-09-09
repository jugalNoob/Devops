concepts to understand are:

FROM node:18 AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .


FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app /app

ENV NODE_ENV=production

EXPOSE 9000

USER node

CMD ["node", "app.js"]