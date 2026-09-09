To use Redis in GitLab CI/CD, you add Redis as a service.

GitLab automatically creates a Redis container connected to your Node.js app.

Simple GitLab Redis Example
variables:
  NODE_ENV: "test"
variables:
  MONGO_URI: "mongodb://mongo:27017/testdb"
  REDIS_URL: "redis://redis:6379"

stages:
  - test

test-node:
  stage: test

  image: node:18

services:
  - mongo:7
  - redis:7


  before_script:
    - cd server
    - npm install

  script:
    - node app.js &
    - sleep 10
    - curl http://localhost:9000/home


:-: Important Part

services:
  - redis:7

:-: GitLab starts Redis container.

Redis Connection URL

REDIS_URL: "redis://redis:6379"

| Part       | Meaning                  |
| ---------- | ------------------------ |
| `redis://` | Redis protocol           |
| `redis`    | Redis container hostname |
| `6379`     | Redis default port       |


