Beginner GitLab CI/CD Questions & Answers
1. What is GitLab?

GitLab is a platform where developers store code,
 manage projects, and automate testing and deployment.

2. What is CI/CD?

CI/CD means automatically building,
 testing, and deploying code after
  developers push changes.

CI = Continuous Integration

CD = Continuous Delivery/Deployment


3. What is a GitLab Runner?

A GitLab Runner is a machine/container 
that executes pipeline jobs.

4. What is .gitlab-ci.yml?

It is a configuration file where
 pipeline jobs and steps are written.

Example:

stages:
  - test


5. What is the purpose of stages?

Stages define the order of pipeline execution.

Example:

build → test → deploy


6. Difference between stage and stages?

stages:
Defines all pipeline steps.

stages:
  - build
  - test

stage:
Assigns a job to one stage.

test-job:
  stage: test


7. What does script do?

script contains commands executed by GitLab Runner.

Example:

script:
  - npm install
  - npm test
8. Why do we use image in GitLab CI/CD?

image creates the environment/container for the job.

Example:

image: node:18

This creates a Node.js 18 container.

9. What is before_script?

before_script runs commands before the main script.

Example:

before_script:
  - npm install


10. What is after_script?

after_script runs commands after the job finishes.

Used for:

cleanup
logs
notifications
11. What are environment variables?

Variables store reusable values.

Example:

variables:
  SERVER_PORT: "9000"


12. What is NODE_ENV?

NODE_ENV defines application mode.

Examples:

development
test
production


13. What is a pipeline?

A pipeline is the complete automation 
process executed after code push.

14. What is a job?

A job is one task inside the pipeline.

Example:

install dependencies
run tests
build Docker image


15. What is the difference between pipeline and job?

Pipeline = complete process

Job = single task inside pipeline

16. What happens when code is pushed to GitLab?

GitLab automatically:

Detects new code
Starts pipeline
Executes jobs
Shows results
17. What is YAML?

YAML is a configuration language used in GitLab CI/CD files.

18. Why is indentation important in YAML?

Wrong spacing causes YAML errors.

Correct:

script:
  - npm test

Wrong:

script:
- npm test


19. What is only?

only runs jobs only for selected branches/tags.

Example:

only:
  - main

Runs only on main branch.

20. What is except?

except prevents jobs from running on selected branches/tags.

Example:

except:
  - dev

Job will NOT run on dev branch.