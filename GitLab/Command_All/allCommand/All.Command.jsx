Most Important GitLab CI/CD Commands
1. stages

Defines pipeline flow order.

stages:
  - build
  - test
  - deploy

Meaning:

Build runs first
Test runs second
Deploy runs last


2. stage

Defines which stage a job belongs to.

build-job:
  stage: build


3. script

Main commands executed inside CI.

script:
  - npm install
  - npm test

Like terminal commands.

4. image

Docker image used for job.

image: node:18

Meaning:
Use Node.js version 18 container.

Other examples:

image: python:3.12
image: ubuntu:22.04
image: docker:25


5. before_script

Runs before main script.

before_script:
  - npm install

Used for:

install packages

setup environment


6. after_script

Runs after script completes.

after_script:

  - echo "Completed"

Used for:

cleanup

notifications

logs


7. variables

Global environment variables.

variables:

  NODE_ENV: "production"

  PORT: "9000"

Access in app:

echo $NODE_ENV


8. only

Run pipeline only for specific branch.

only:
  - main

Meaning:

Run only on main branch.

9. except

Skip branches.

except:
  - dev

Meaning:

Do not run on dev.

10. rules

Modern condition system.

rules:
  - if: '$CI_COMMIT_BRANCH == "main"'

Better than only.

11. retry

Retry failed jobs.

retry: 2

Meaning:

Retry 2 times if failed.

12. timeout

Maximum execution time.

timeout: 10m

Meaning:

Stop after 10 minutes.

13. tags

Choose GitLab runner.

tags:
  - docker

Used when multiple runners exist.

14. cache

Stores dependencies for speed.

cache:
  paths:
    - node_modules/

Speeds future pipelines.

15. artifacts

Save files after job.

artifacts:
  paths:
    - dist/

Used for:

build files
logs
reports


16. dependencies

Use artifacts from previous jobs.

dependencies:
  - build-job



17. needs

Run jobs faster in parallel.

needs:
  - build-job



18. services

Run extra containers.

services:
  - mongo

Example:
MongoDB container for testing.

Other examples:

services:
  - redis
  - postgres
  - docker:dind




19. environment

Deployment environment.

environment:
  name: production
  url: https://example.com



20. when

Control execution timing.

when: manual

Meaning:
Run manually.

Other:

when: always
when: on_success
when: delayed


21. allow_failure

Pipeline continues even if job fails.

allow_failure: true


22. extends

Reuse configurations.

extends: .node-template
23. include

Import external YAML files.

include:
  - local: '.gitlab/common.yml'



24. trigger

Trigger another pipeline.

trigger:
  project: my/project



25. parallel

Run multiple jobs simultaneously.

parallel: 3



26. coverage

Test coverage extraction.

coverage: '/Coverage: \d+\.\d+%/'



27. interruptible

Cancel old running pipelines.

interruptible: true


28. workflow

Control entire pipeline creation.

workflow:
  rules:
    - if: '$CI_COMMIT_BRANCH'