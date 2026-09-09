variables:
  NAME: "Jugal Sharma"

stages:
  - build

# Template for before_script
.before-script-template:
  before_script:
    - echo 'Hi everyone'

# Template for after_script
.after-script-template:
  after_script:
    - echo 'Your node running complete'

# Actual job
build-job:
  stage: build
  extends:
    - .before-script-template
    - .after-script-template
  script:
    - echo 'jugal sharma'
    - echo $NAME
  retry: 2
  timeout: 2m




