version: "3.8"

services:
  frontend:
    build: ./client
    container_name: frontend_app
    ports:
      - "9000:9000"

  server:
    build: ./server
    container_name: backend_app
    ports:
      - "5000:5000"
