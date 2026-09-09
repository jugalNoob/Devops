| Key                            | Purpose                                  |
| ------------------------------ | ---------------------------------------- |
| `timeout: 10m`                 | Stop job after 10 minutes                |
| `retry: 2`                     | Auto rerun job up to 2 times on failure  |
| `only: main`                   | Run job only on main branch              |
| `environment:`                 | Track where your app is deployed         |
| `before_script / after_script` | Setup and cleanup steps                  |
| `script`                       | The main command to run your Node.js app |


00000000000 ----------------------->>

✅ rules / only / except – simple explanation
1️⃣ only

Runs a job only for specified branches, tags, or merge requests.

2️⃣ except

Runs a job for all branches except the specified ones.

3️⃣ rules (modern way)

More flexible than only/except, allows conditions, variables, pipeline events, etc.

✅ Example using except
build-job:
  stage: build
  script:
    - echo 'jugal sharma'
  except:
    - develop   # Won't run on 'develop' branch

✅ Example using rules (recommended modern way)
build-job:
  stage: build
  script:
    - echo 'jugal sharma'
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'  # Run only on main branch
    - when: manual                        # Or manual trigger

🔑 Key points


Q what is different between Need and dependencies ?


variables: 
  NAME: Jugal Sharma

stages:
  - build
  - deploy

build-job:
  stage: build
  script:
    - mkdir dist
    - echo "Hello App" > dist/app.txt
  artifacts:
    paths:
      - dist/
  retry: 2
  timeout: 2m # variable works now

deploy-job:
  stage: deploy
  dependencies:
    - build-job
  script:
    - cat dist/app.txt



# // --- What need --------------->>

# stages:
#   - build
#   - test
#   - deploy

# build-job:
#   stage: build
#   script:
#     - mkdir dist
#   artifacts:
#     paths:
#       - dist/

# deploy-job:
#   stage: deploy
#   needs:
#     - job: build-job
#       artifacts: true
#   script:
#     - ls dist


| Feature                  | dependencies | needs    |
| ------------------------ | ------------ | -------- |
| Artifact download        | ✅ Yes        | ✅ Yes    |
| Controls execution order | ❌ No         | ✅ Yes    |
| Parallel execution       | ❌ No         | ✅ Yes    |
| Pipeline speed           | Slow         | Fast     |
| Recommended              | ❌ Old        | ✅ Modern |


Key points

Used only for artifacts

Stage order is still followed

Slower pipelines

2️⃣ needs (MODERN & RECOMMENDED)
What it does

Controls execution order AND artifact sharing.

Why it’s better

✅ Jobs can run before previous stages finish

✅ Faster pipelines (DAG-based)

✅ Replaces dependencies


⭐ Interview one-liners

dependencies is used to fetch artifacts from previous jobs.

needs creates a DAG pipeline and enables faster execution.

needs is the modern replacement for dependencies.