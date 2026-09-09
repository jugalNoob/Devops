Project → Settings → CI/CD → Variables → Create PASSWORD (Masked)



# what is use in my gitlab !reference:

# 1:gobal variables:  
# 2:protect and masked variables:
3: matrix Variables
# 3:stages: run 
# 4:image node 18 !reference:




variables:
  Name: "elon sharma"
  Language: "javascript"
  GIT_STRATEGY: clone   # Needed for git push

stages:
  - run
  - github

run:
  stage: run
  parallel:
    matrix:
      - Node_v: 18
      - Node_v: 19
      - Node_v: 20
      - Node_v: 21
      - Node_v: 22
      - Node_v: 23
      - Node_v: 24

    parallel:
    matrix:
      - NODE_VERSION: [16, 18, 20]

  image: "node:${Node_v}"

  before_script:
    - echo "Node version:${Node_v}"

  script:
    - echo "this is my first js"
    - echo "name:$Name"
    - echo "language:$Language"
    - echo "password:$PASSWORD"   # Masked if stored in GitLab Settings
    - cd simple
    - node index.js

  after_script:
    - echo "run stage completed"

  only:
    - main

  environment:
    name: "my js website"
    url: "http://j-s.com"

github_command:
  stage: github
  image: alpine/git
  script:
    - git status
    - git add .
    - git commit -m "my new js file"
    - git push origin main
  only:
    - master




:::::::::::::::: ----------------Docker
