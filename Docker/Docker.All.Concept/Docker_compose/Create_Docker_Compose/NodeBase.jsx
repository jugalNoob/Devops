
docker compose up --build -d


version: "3.8"

services:
  node-app:
    build: ./server
    container_name: node_app
    ports:
      - "9000:9000"


      🔍 What was wrong (quick breakdown)


      | Issue                        | Why it fails                                         |
| ---------------------------- | ---------------------------------------------------- |
| `image:` empty               | You must use **either** `image` or `build`, not both |
| `port:`                      | Correct key is `ports`                               |
| `- 9000`                     | Needs `host:container` mapping                       |
| `container_name: 'node app'` | Spaces cause errors                                  |
| Indentation                  | YAML is indentation-sensitive                        |


🧠 When to use build vs image
Use build (your case ✅)
build: ./server


➡ Builds image from your Dockerfile

Use image
image: node:18


➡ Pulls from Docker Hub