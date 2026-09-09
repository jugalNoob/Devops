✅ Option 1: Global rule (BEST PRACTICE)

This applies to all jobs.

workflow:
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'

🔥 Full example
workflow:
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'

stages:
  - build
  - test
  - deploy
  


➡️ Pipeline triggers only when main is updated

✅ Option 2: Job-level control (older style)
build-node:
  stage: build
  only:
    - main


⚠️ Works, but not recommended for new pipelines.

✅ Option 3: Modern rules: (recommended per job)
build-node:
  stage: build
  rules:
    - if: '$CI_COMMIT_BRANCH == "main"'


    | Case                        | Best Choice         |
| --------------------------- | ------------------- |
| Whole pipeline only on main | `workflow: rules` ✅ |
| Few jobs only on main       | `rules:` per job    |
| Old GitLab                  | `only:`             |
