✅ GitLab CI/CD → All Variable Types (with example)

GitLab supports these types of variables:

1. Predefined Variables

GitLab automatically provides these.

Example:

$CI_PIPELINE_ID

$CI_COMMIT_BRANCH

$CI_JOB_STAGE

$CI_PROJECT_NAME

2. Custom Variables (Defined in .gitlab-ci.yml)

You define them yourself.

3. Environment Variables (Project → Settings → CI/CD)

Stored with masked/protected values.

4. File Variables

Used to pass certificates, JSON, private keys as files.

5. Secret Variables (Protected/Masked)

Passwords, tokens, keys.

✅ Your Example With ALL Variable Types Inside Build Job

Here is your YAML using all variable types, clean and correct:

stages:
  - build
  - run
  - deploy

# ----------------------------
# GLOBAL CUSTOM VARIABLES
# ----------------------------
variables:
  NAME: "Jugal Sharma"
  ROLE: "Node.js Developer"

build:
  stage: build

  # ----------------------------
  # JOB-LEVEL CUSTOM VARIABLES
  # ----------------------------
  variables:
    LOCATION: "India"
    PROJECT_TYPE: "Microservice"

  script:
    - echo "===== CUSTOM VARIABLES ====="
    - echo "Name: $NAME"
    - echo "Role: $ROLE"
    - echo "Location: $LOCATION"
    - echo "Project Type: $PROJECT_TYPE"
    - echo ""

    - echo "===== PREDEFINED VARIABLES ====="
    - echo "Pipeline ID: $CI_PIPELINE_ID"
    - echo "Branch: $CI_COMMIT_BRANCH"
    - echo "Stage: $CI_JOB_STAGE"
    - echo "Project: $CI_PROJECT_NAME"
    - echo ""

    - echo "===== ENV VARIABLES (from GitLab Settings) ====="
    - echo "API_KEY: $API_KEY"    # (set in GitLab → CI/CD → Variables)
    - echo ""

    - echo "Build Completed Successfully"

✅ What This Shows
✔ Custom variables
variables:
  NAME: "Jugal Sharma"

✔ Job-level variables
variables:
  LOCATION: "India"

✔ Predefined GitLab variables
$CI_PIPELINE_ID
$CI_COMMIT_BRANCH
$CI_JOB_STAGE

✔ Secret env variable
$API_KEY

⚡ Output (Example)
===== CUSTOM VARIABLES =====
Name: Jugal Sharma
Role: Node.js Developer
Location: India
Project Type: Microservice

===== PREDEFINED VARIABLES =====
Pipeline ID: 459201
Branch: main
Stage: build
Project: my-node-service

===== ENV VARIABLES=====
API_KEY: 1234-abcdef-6789

Want more?

I can also generate:

✅ variables for multiple environments (dev / staging / prod)
✅ dynamic variables
✅ artifact variables
✅ dotenv variables

Just say “show advanced variables”.