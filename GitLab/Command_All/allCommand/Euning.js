tabletable

| Step | What Happens                    |
| ---- | ------------------------------- |
| 1    | Developer pushes code to GitLab |
| 2    | GitLab Runner starts            |
| 3    | Docker image/container created  |
| 4    | `before_script` runs            |
| 5    | `script` commands run           |
| 6    | Tests execute                   |
| 7    | Build created                   |
| 8    | Deployment happens              |
| 9    | Pipeline success/failure shown  |
