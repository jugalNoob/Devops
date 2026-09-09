build-job:
  stage: build

  script:
    - npm run build

  artifacts:
    paths:
      - dist/

deploy-job:
  stage: deploy

  dependencies:
    - build-job

  script:
    - ls dist