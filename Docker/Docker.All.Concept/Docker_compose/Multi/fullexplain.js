services:

  node-api:
    build: .
    container_name: node-api
    command: npm start
    ports:
      - "5000:5000"
    environment:
      NODE_ENV: production
      MONGO_URI: ${MONGO_URI}
      REDIS_URL: ${REDIS_URL}
      KAFKA_BROKER: ${KAFKA_BROKER}
    restart: unless-stopped

  outbox-worker:
    build: .
    container_name: outbox-worker
    command: node Command/controller/post.service/OutBox/service/worker.start.js
    environment:
      NODE_ENV: production
      MONGO_URI: ${MONGO_URI}
      REDIS_URL: ${REDIS_URL}
      KAFKA_BROKER: ${KAFKA_BROKER}
    restart: unless-stopped

  kafka-consumer:
    build: .
    container_name: kafka-consumer
    command: node Kafak.post/Consumer/Consumer.DataSave/Mongodb.data.js
    environment:
      NODE_ENV: production
      MONGO_URI: ${MONGO_URI}
      REDIS_URL: ${REDIS_URL}
      KAFKA_BROKER: ${KAFKA_BROKER}
    restart: unless-stopped