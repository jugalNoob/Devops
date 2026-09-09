Complete shutdown
docker compose down
Rebuild after Dockerfile changes
docker compose down
docker compose build --no-cache
docker compose up -d