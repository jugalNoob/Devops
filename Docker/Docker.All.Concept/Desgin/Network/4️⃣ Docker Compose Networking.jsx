4️⃣ Docker Compose Networking

With Docker Compose networks are created automatically.

Example:

version: "3"

services:
  api:
    image: node
  redis:
    image: redis


Docker creates network:

project_default


Communication:

api → redis:6379


Service name becomes DNS hostname.