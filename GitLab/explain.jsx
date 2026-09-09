Explanation

image: node:20 → Uses Node.js 20 Docker image.

stages → Defines the pipeline stages.

cache → Caches node_modules for faster builds.

install_dependencies → Runs npm install.

test → Runs your tests (npm test).

build → Runs npm run build (optional, useful for frontend or compiled code).

deploy → Placeholder for deployment (can be SSH, Docker, Heroku, etc.). Only runs on the main branch.