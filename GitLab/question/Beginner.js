| Question                                                  | Easy Answer                                                                                         |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| What is GitLab and why do developers use it?              | GitLab is a platform where developers store code, manage projects, and automate testing/deployment. |
| What does CI/CD mean in simple words?                     | CI/CD means automatically testing, building, and deploying code after developers push changes.      |
| What is a GitLab Runner?                                  | GitLab Runner is a machine/container that executes pipeline jobs.                                   |
| What is the purpose of `.gitlab-ci.yml` file?             | It tells GitLab what steps/jobs to run in the pipeline.                                             |
| What are stages in GitLab CI/CD?                          | Stages define the order of pipeline execution like build → test → deploy.                           |
| What is the difference between `stage` and `stages`?      | `stages` defines all pipeline steps, `stage` assigns a job to one step.                             |
| What does `script` do in a pipeline?                      | `script` contains terminal commands executed by GitLab Runner.                                      |
| Why do we use `image: node:18` in GitLab?                 | It creates a Node.js 18 environment/container for running Node.js code.                             |
| What is `before_script` used for?                         | It runs setup commands before main commands.                                                        |
| What is `after_script` used for?                          | It runs cleanup or final commands after the job finishes.                                           |
| What are environment variables in CI/CD?                  | Variables store reusable values like ports, URLs, secrets, or environment names.                    |
| What is `NODE_ENV` in Node.js projects?                   | It defines application mode like development, test, or production.                                  |
| What is a pipeline in GitLab?                             | A pipeline is the complete automation process after code push.                                      |
| What is a job in GitLab CI/CD?                            | A job is one task inside the pipeline.                                                              |
| What is the difference between a pipeline and a job?      | Pipeline contains many jobs; job is one execution step.                                             |
| What happens after a developer pushes code to GitLab?     | GitLab starts a pipeline and executes configured jobs automatically.                                |
| What is YAML and why is it used in GitLab?                | YAML is a configuration language used to write pipeline instructions.                               |
| Why is spacing/indentation important in YAML?             | Wrong spacing breaks YAML structure and causes errors.                                              |
| What does `only:` mean in GitLab CI/CD?                   | It runs jobs only on selected branches/tags.                                                        |
| What does `except:` mean in GitLab CI/CD?                 | It prevents jobs from running on selected branches/tags.                                            |
| What is `rules:` in GitLab?                               | `rules` creates smart conditions for when jobs should run.                                          |
| Why do we use Docker images in CI/CD pipelines?           | Docker images create consistent environments for builds/tests.                                      |
| What happens inside a GitLab Runner when pipeline starts? | Runner creates environment/container and executes job commands.                                     |
| Why do we use `npm install` in CI/CD?                     | It installs project dependencies/packages.                                                          |
| What does `npm test` do in a pipeline?                    | It runs automated tests for the application.                                                        |
| Why do we use `retry:` in jobs?                           | It automatically reruns failed jobs.                                                                |
| What is `timeout:` in GitLab CI/CD?                       | It stops jobs that run too long.                                                                    |
| What is the purpose of `cache:`?                          | Cache speeds future pipelines by reusing dependencies like `node_modules`.                          |
| What is the purpose of `artifacts:`?                      | Artifacts save files between jobs like builds or reports.                                           |
| What is the difference between cache and artifacts?       | Cache improves speed; artifacts transfer files between jobs.                                        |
| What does `dependencies:` do?                             | It downloads artifacts from previous jobs.                                                          |
| What is `environment:` in GitLab?                         | It defines deployment environment like staging or production.                                       |
| Why do we use `services:` in CI/CD?                       | Services add extra containers like MongoDB or Redis.                                                |
| How do we use MongoDB in GitLab CI/CD?                    | Add MongoDB under `services:` and connect using `mongodb://mongo:27017`.                            |
| How do we use Redis in GitLab CI/CD?                      | Add Redis under `services:` and connect using `redis://redis:6379`.                                 |
| Why do we use `docker:dind` service?                      | It allows Docker commands inside GitLab jobs.                                                       |
| What is Docker-in-Docker?                                 | Running Docker inside another Docker container.                                                     |
| What is a Docker image?                                   | A Docker image is a packaged application template.                                                  |
| What is a Docker container?                               | A running instance of a Docker image.                                                               |
| What does `docker build` do?                              | It creates a Docker image from a Dockerfile.                                                        |
| What does `docker run` do?                                | It starts/runs a Docker container.                                                                  |
| Why do we use health checks in CI/CD?                     | To verify the app/API is working correctly.                                                         |
| What is auto rollback?                                    | Automatically returning to previous stable version if deployment fails.                             |
| What is security scanning in CI/CD?                       | Automatically checking code/packages/images for vulnerabilities.                                    |
| Why do companies use automated testing?                   | To detect bugs before deployment.                                                                   |
| What is parallel job execution?                           | Multiple jobs running at the same time.                                                             |
| Why are parallel jobs faster?                             | Because jobs execute simultaneously instead of waiting one-by-one.                                  |
| What happens if a job fails in GitLab?                    | Pipeline may stop unless failure is allowed.                                                        |
| What does `allow_failure: true` mean?                     | Pipeline continues even if that job fails.                                                          |
| What is the purpose of deployment in CI/CD?               | To automatically release application to server/cloud/production.                                    |
