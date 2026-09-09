Real Production Architecture
Git Push
   ↓
GitLab Pipeline
   ↓
----------------------------------
|       |        |              |
Tests  Docker  Security     Lint

Everything runs simultaneously.



GitLab Runner
      |
-------------------------
|                       |
github-test        docker-test
(Node.js)           (Docker)