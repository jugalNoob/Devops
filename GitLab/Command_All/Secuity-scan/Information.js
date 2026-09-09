Security scanning means automatically checking 
your application, code, dependencies, Docker 
images, or servers for security vulnerabilities
 inside a CI/CD pipeline like GitLab.

It helps detect:

hacked packages
secret leaks
unsafe code
vulnerable Docker images
SQL injection risks
XSS vulnerabilities
outdated libraries

before deployment.

:-: Simple Meaning#

Developer pushes code
        ↓
GitLab pipeline starts
        ↓
Security scanner checks project
        ↓
Finds vulnerabilities
        ↓
Pipeline warns or blocks deployment



:-: Why Security Scan Is Important

Suppose your app uses:

npm install old-package

but package has known vulnerability.

Security scan detects:

High Risk Vulnerability Found

before production deployment.

Main Types Of Security Scans


:-: Why Security Scan Is Important

Suppose your app uses:

npm install old-package

but package has known vulnerability.

Security scan detects:

High Risk Vulnerability Found

before production deployment.


| Scan Type        | Meaning                  |
| ---------------- | ------------------------ |
| SAST             | Scan source code         |
| DAST             | Scan running application |
| Dependency Scan  | Check npm packages       |
| Container Scan   | Check Docker image       |
| Secret Detection | Find passwords/API keys  |
| License Scan     | Detect risky licenses    |


1. SAST (Static Application Security Testing)

Scans source code without running app.

Checks:

SQL injection
insecure code
unsafe functions

Example problem:

app.get("/user", (req, res) => {
  db.query("SELECT * FROM users WHERE id=" + req.query.id)
});

Risk:
SQL Injection.

2. DAST (Dynamic Application Security Testing)

Scans running app/API.

Example:

curl http://localhost:9000/login

Scanner tests:

broken authentication
XSS
open endpoints
3. Dependency Scanning

Checks npm packages.

Example:

npm install express

Scanner checks:

CVEs
vulnerable versions
4. Container Scanning

Scans Docker images.

Example:

FROM ubuntu:18.04

Old OS may contain vulnerabilities.

Scanner checks:

insecure libraries
outdated OS packages
5. Secret Detection

Finds leaked secrets.

Example dangerous code:

const API_KEY = "123456SECRET";

Scanner warns:

Secret Detected
GitLab Security Scan Example
include:
  - template: Security/SAST.gitlab-ci.yml

GitLab automatically scans code.

Dependency Scan Example
include:
  - template: Security/Dependency-Scanning.gitlab-ci.yml

Checks:

npm
yarn
pip
Maven packages
Container Scan Example
include:
  - template: Security/Container-Scanning.gitlab-ci.yml

Scans Docker image.

Example Real CI/CD Flow
Developer Push
      ↓
GitLab Runner
      ↓
Install Packages
      ↓
Run Tests
      ↓
Security Scan
      ↓
Docker Build
      ↓
Deploy
Example Security Problems Found


| Vulnerability      | Meaning               |
| ------------------ | --------------------- |
| SQL Injection      | Database attack       |
| XSS                | JavaScript injection  |
| CSRF               | Fake request attack   |
| RCE                | Remote code execution |
| Secret Leak        | Password/API leak     |
| Vulnerable Package | Unsafe npm package    |


:-: Real DevOps Security Stack

Companies combine:


| Tool            | Purpose             |
| --------------- | ------------------- |
| GitLab Security | Built-in scanning   |
| Snyk            | Dependency scanning |
| SonarSource     | Code analysis       |
| Aqua Security   | Container scanning  |
| OWASP ZAP       | DAST testing        |





Example Production Security Pipeline
stages:
  - install
  - test
  - security
  - docker
  - deploy

Security stage:

security-scan:
  stage: security

  script:
    - npm audit
npm audit

Checks vulnerable npm packages.

npm audit

Fix automatically:

npm audit fix
Why Companies Use Security Scanning

Large companies:

banks
cloud providers
healthcare
government systems

must secure:

APIs
databases
containers
cloud infrastructure

before deployment.