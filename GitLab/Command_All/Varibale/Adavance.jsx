Perfect — here is the FULL Advanced Variables Guide for GitLab CI/CD with real examples, best practices, and production-level usage.

This is the complete list of variable types GitLab supports + how to use each one.

🚀 ADVANCED GITLAB VARIABLES (FULL GUIDE + EXAMPLES)

We will cover:

1️⃣ Global variables
2️⃣ Job-level variables
3️⃣ Overriding variables
4️⃣ Protected & masked variables
5️⃣ Environment-scoped variables
6️⃣ dotenv variables
7️⃣ File-type variables
8️⃣ Dynamic variables
9️⃣ Matrix variables
🔟 Trigger & child pipeline variables
1️⃣1️⃣ Using variables in script
1️⃣2️⃣ Exporting variables between jobs

1️⃣ Global Variables (Top of YAML)
variables:
  APP_NAME: "node-microservice"
  AUTHOR: "Jugal Sharma"

2️⃣ Job-Level Variables
build:
  stage: build
  variables:
    BUILD_ENV: "production"

3️⃣ Override Variables

Global variable overridden inside job:

variables:
  DATABASE: "mysql"

run:
  stage: run
  variables:
    DATABASE: "mongodb"   # overrides!
  script:
    - echo "DB = $DATABASE"

4️⃣ Protected + Masked Variables (CI/CD Settings)

Create in GitLab UI:

PROJECT → Settings → CI/CD → Variables


Examples:

DB_PASSWORD

JWT_SECRET

PROD_API_KEY

Usage:

script:
  - echo "Password is $DB_PASSWORD"

5️⃣ Environment-Specific Variables

Define separate variables for dev/stage/prod:

CI/CD → Variables → Add Variable  
- Scope = production  
- Key = DB_URI  


In pipeline:

deploy_prod:
  stage: deploy
  environment: production
  script:
    - echo "Using DB: $DB_URI"

6️⃣ dotenv Variables (Export Vars to Next Job)

Create a .env file:

build:
  stage: build
  script:
    - echo "BACKEND_URL=http://localhost:3000" >> build.env
  artifacts:
    reports:
      dotenv: build.env


Next job can access:

deploy:
  stage: deploy
  script:
    - echo "URL = $BACKEND_URL"

7️⃣ File Variables (For certificates, keys, JSON)

Create variable in GitLab UI:
Key: GOOGLE_CLOUD_KEY
Type: File

Usage:

script:
  - cat "$GOOGLE_CLOUD_KEY" > key.json
  - gcloud auth activate-service-account --key-file=key.json

8️⃣ Dynamic Variables (Made at runtime)
script:
  - DATE=$(date +%F)
  - export VERSION="build-$DATE"
  - echo "Version: $VERSION"

9️⃣ Matrix Variables (Run same job with many inputs)

Like a loop:

test:
  stage: test
  parallel:
    matrix:
      - NODE_VERSION: [16, 18, 20]

  image: node:${NODE_VERSION}

  script:
    - node -v


This creates 3 jobs automatically:

node:16
node:18
node:20

🔟 Trigger Pipeline Variables (Parent → Child)

trigger_child:
  stage: deploy
  trigger:
    include: ".child-ci.yml"
    strategy: depend
  variables:
    VERSION: "v1.0.0"
    DEPLOY_ENV: "prod"


Child file receives variables:

deploy:
  script:
    - echo "Deploying version $VERSION"

1️⃣1️⃣ Using Variables in Bash
Lowercase Bash vars
myname="Jugal"
echo $myname

GitLab variables
echo $CI_PIPELINE_ID
echo $APP_NAME
echo ${ROLE}

Inside strings
echo "Service = ${SERVICE}"

1️⃣2️⃣ Export Variables to Jump Between Jobs
Write file
script:
  - echo "TOKEN=123456" >> vars.env
artifacts:
  reports:
    dotenv: vars.env

Next job:
script:
  - echo "Token is $TOKEN"

🎯 Full Example Combining All Variable Types
stages:
  - build
  - test
  - deploy

variables:
  GLOBAL_NAME: "Jugal"
  SERVICE_TYPE: "Microservice"

build:
  stage: build
  variables:
    NODE_ENV: "production"
  script:
    - echo "Build Started"
    - echo "Global: $GLOBAL_NAME"
    - echo "Node Env: $NODE_ENV"
    - echo "Service: $SERVICE_TYPE"
    - echo "API_URL=https://api.server.com" >> pipeline.env
  artifacts:
    reports:
      dotenv: pipeline.env

test:
  stage: test
  script:
    - echo "Testing with API = $API_URL"

deploy:
  stage: deploy
  environment: production
  script:
    - echo "Deploying $SERVICE_TYPE by $GLOBAL_NAME"
    - echo "Using API URL: $API_URL"

🎉 Want SUPER Advanced?

I can also give:

🔥 Dynamic environments (Review Apps)
🔥 Using variables in Docker builds
🔥 Kubernetes (K8s) deploy using variables
🔥 Monorepo microservice auto-detection with variables
🔥 PM2 production pipeline with caching

Just reply “yes advanced+”.