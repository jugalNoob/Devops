docker compose up -d --build 

docker build -t noide:1 .

docker run -d -p 9000:9000 node:1 