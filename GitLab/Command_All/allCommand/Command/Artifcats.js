  artifacts:
    untracked: false
    when: on_success
    access: all
    expire_in: 30 days



    2. artifacts → Save Files Between Jobs

Example:

artifacts:
  paths:
    - dist/
Meaning

Save generated files after job finishes.

Example

Build stage creates:

dist/

folder.

Artifacts save it.

Next job can download/use it.

Simple Flow
Build Job
   ↓
creates dist/
   ↓
artifact saved
   ↓
Test/Deploy job downloads artifact


Real Example

build-job:
  stage: build

  script:
    - npm run build

  artifacts:
    paths:
      - dist/
Artifact Options Meaning

Your example:

artifacts:
  untracked: false
  when: on_success
  access: all
  expire_in: 30 days

untracked


untracked: false

Meaning:

Do NOT save Git untracked files.

when

when: on_success

Meaning:

Save artifacts only if job succeeds.



| Feature        | Purpose                 | Used For     |
| -------------- | ----------------------- | ------------ |
| `cache`        | Speed future pipelines  | node_modules |
| `artifacts`    | Save files between jobs | build files  |
| `dependencies` | Download artifacts      | deploy/test  |





Real Visual Architecture
cache
   ↓
Future pipelines

artifacts
   ↓
Current pipeline jobs

dependencies
   ↓
Download previous artifacts
In Your Pipeline

You currently have:

artifacts:
  paths:
    - simple/node_modules/

This works, but usually:

node_modules should use cache

NOT artifacts.

Better Version
cache:
  paths:
    - simple/node_modules/

because:

dependencies reused
pipeline faster
Better Production Example
run-stage:
  stage: run

  image: node:18

  cache:
    paths:
      - simple/node_modules/

  script:
    - cd simple
    - npm install

Real Enterprise CI/CD


| Feature      | Real Use              |
| ------------ | --------------------- |
| cache        | npm/yarn dependencies |
| artifacts    | dist build            |
| dependencies | deployment jobs       |



