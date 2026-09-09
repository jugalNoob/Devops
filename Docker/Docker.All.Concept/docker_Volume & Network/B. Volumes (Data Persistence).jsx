B. Volumes (Data Persistence)

Keep your data even if containers are removed.

docker volume ls
docker volume create mydata
docker run -v mydata:/app/data my-image


With Docker Compose:

volumes:
  mydata: