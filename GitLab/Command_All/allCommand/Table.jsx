| Command / Keyword       | Purpose                    | Easy Meaning              | Example                           |
| ----------------------- | -------------------------- | ------------------------- | --------------------------------- |
| `stages`                | Define pipeline flow       | Order of jobs             | `stages: [build, test, deploy]`   |
| `stage`                 | Assign job to stage        | Which step job belongs to | `stage: test`                     |
| `script`                | Run commands               | Main terminal commands    | `script: - npm test`              |
| `image`                 | Docker image               | Environment/container     | `image: node:18`                  |
| `before_script`         | Run before script          | Setup commands            | `before_script: - npm install`    |
| `after_script`          | Run after script           | Cleanup commands          | `after_script: - echo done`       |
| `variables`             | Store values               | Environment variables     | `NODE_ENV: "test"`                |
| `only`                  | Run on specific branch     | Allow selected branches   | `only: - main`                    |
| `except`                | Skip branches              | Block selected branches   | `except: - dev`                   |
| `rules`                 | Advanced conditions        | Smart pipeline logic      | `if: '$CI_COMMIT_BRANCH=="main"'` |
| `retry`                 | Retry failed jobs          | Auto rerun                | `retry: 2`                        |
| `timeout`               | Max execution time         | Stop long jobs            | `timeout: 10m`                    |
| `tags`                  | Select runner              | Choose server/runner      | `tags: - docker`                  |
| `cache`                 | Save dependencies          | Faster pipeline           | `cache: paths: - node_modules/`   |
| `artifacts`             | Save files                 | Store build/log files     | `artifacts: paths: - dist/`       |
| `depen dencies`         | Use previous artifacts     | Get files from old jobs   | `dependencies: - build-job`       |
| `needs`                 | Faster parallel jobs       | Run jobs earlier          | `needs: - build-job`              |
| `services`              | Extra containers           | Add DB/Redis/etc          | `services: - mongo`               |
| `environment`           | Deployment info            | App environment           | `environment: production`         |
| `when`                  | Control execution time     | Manual/delayed run        | `when: manual`                    |
| `allow_failure`         | Ignore failure             | Pipeline continues        | `allow_failure: true`             |
| `extends`               | Reuse config               | Inherit templates         | `extends: .node-template`         |
| `include`               | Import YAML files          | Use external config       | `include: local: test.yml`        |
| `trigger`               | Start another pipeline     | Connect projects          | `trigger: project: app/test`      |
| `parallel`              | Multiple simultaneous jobs | Faster execution          | `parallel: 3`                     |
| `coverage`              | Test coverage              | Check tested code %       | `coverage: '/\\d+%/'`             |
| `interruptible`         | Cancel old pipelines       | Save resources            | `interruptible: true`             |
| `workflow`              | Control full pipeline      | Global pipeline rules     | `workflow: rules:`                |
| `services: docker:dind` | Docker inside Docker       | Build Docker images       | `services: - docker:dind`         |
| `npm install`           | Install packages           | Download dependencies     | `- npm install`                   |
| `npm test`              | Run tests                  | Execute test files        | `- npm test`                      |
| `npm run build`         | Build app                  | Production build          | `- npm run build`                 |
| `node app.js`           | Run Node app               | Start server              | `- node app.js`                   |
| `git init`              | Create Git repo            | Start Git tracking        | `- git init`                      |
| `git add .`             | Add files                  | Stage all changes         | `- git add .`                     |
| `git commit -m`         | Save snapshot              | Commit code               | `- git commit -m "msg"`           |
| `docker build`          | Create Docker image        | Build container           | `- docker build -t app .`         |
| `docker run`            | Run container              | Start Docker app          | `- docker run app`                |
| `echo`                  | Print message              | Show output               | `- echo "hello"`                  |
