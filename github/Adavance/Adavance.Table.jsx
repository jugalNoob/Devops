💡 Tip: Advanced Git topics are all about history management, debugging, and workflow optimization.

bisect, blame → debugging

rebase, cherry-pick, reset → history rewrite

submodule, worktree → repo organization

clean, stash, hooks → workflow efficiency




| **Topic**           | **Meaning / Purpose**                                   | **Key Commands / Notes**                                                    | **Use Cases / Examples**                                           |
| ------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `git bisect`        | Binary search to find a commit that introduced a bug    | `git bisect start` → `good <commit>` → `bad <commit>` → test                | Quickly identify the commit that broke a feature                   |
| `git submodule`     | Include one repo inside another as a subdirectory       | `git submodule add <repo> <path>` → `update --init --recursive`             | Manage shared libraries or dependencies with separate histories    |
| `git grep`          | Search for text patterns in tracked files               | `git grep "pattern"` → branch / commit / regex                              | Locate usage of functions, variables, or code snippets across repo |
| `git clean`         | Remove untracked files and directories from working dir | `git clean -n` (dry run) → `git clean -fdx`                                 | Clean build artifacts, temp files, or reset working directory      |
| `git reflog`        | Shows history of HEAD and branch movements              | `git reflog` → `git checkout <hash>`                                        | Recover lost commits or branches                                   |
| `git cherry-pick`   | Apply a specific commit from another branch             | `git cherry-pick <commit>`                                                  | Pick specific fixes without merging full branch                    |
| `git rebase`        | Move or combine commits to rewrite history              | `git rebase <branch>`                                                       | Keep linear history, integrate changes cleanly                     |
| `git stash`         | Temporarily save uncommitted changes                    | `git stash save "msg"` → `git stash pop`                                    | Switch branches without committing unfinished work                 |
| `git reset`         | Move HEAD and optionally index/working tree             | `--soft` (keep changes staged), `--mixed` (default), `--hard` (discard all) | Undo commits or reset branch state                                 |
| `git revert`        | Create a new commit that undoes a previous commit       | `git revert <commit>`                                                       | Safely undo changes in shared branches                             |
| `git tag`           | Mark commits with human-readable identifiers            | `git tag <name>` → `git push --tags`                                        | Version releases, milestones                                       |
| `git log --graph`   | Visualize branch history and merges                     | `git log --oneline --graph --all`                                           | Understand complex branch structures                               |
| `git merge --no-ff` | Force merge commit even if fast-forward possible        | `git merge --no-ff <branch>`                                                | Preserve branch history in main branch                             |
| `git worktree`      | Multiple working directories for same repo              | `git worktree add <path> <branch>`                                          | Work on multiple branches simultaneously                           |
| `git subrepo`       | Alternative to submodule; embed another repo            | `git subrepo clone <repo> <path>`                                           | Easier subproject management without separate submodule commands   |
| `git blame`         | Shows who last modified each line of a file             | `git blame <file>`                                                          | Track changes and authors for debugging or accountability          |
| `git archive`       | Create tar/zip of repo at a commit                      | `git archive --format=zip <commit>`                                         | Distribute specific snapshot of code                               |
| `git bisect run`    | Automate bug detection with a script                    | `git bisect run <script>`                                                   | Automate bisect for reproducible tests                             |
| `git filter-repo`   | Rewrite repository history (successor to filter-branch) | `git filter-repo --path <file>`                                             | Remove sensitive data, split repo, or refactor history             |
| `git hooks`         | Scripts triggered by Git events                         | `.git/hooks/pre-commit`, `.git/hooks/post-merge`                            | Enforce coding standards, automate tasks                           |
