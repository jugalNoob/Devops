⚡ Bonus: Common Git Mistakes & Fixes


| Mistake                       | Command to Fix                                                      |
| ----------------------------- | ------------------------------------------------------------------- |
| Accidentally committed secret | `git filter-branch --force --index-filter ...` or `git filter-repo` |
| Lost commits                  | `git reflog` then `git checkout <hash>`                             |
| Wrong branch commit           | `git cherry-pick` or `git rebase -i`                                |
| Merge conflict                | `git mergetool` or manual resolve + `git add` + `git commit`        |
| Detached HEAD                 | `git checkout -b new-branch`                                        |
| Untracked files clutter       | `git clean -fd`                                                     |



🧩 1. Basic Git & GitHub Questions
🔹 Core Concepts

What is Git, and how is it different from GitHub?

What is version control, and why do we use it?

What are repositories in Git?

What is the difference between local and remote repositories?

What does git init do?

What is the difference between git clone and git fork?

What is the staging area in Git?

What does git add . do?

What is git commit -m "message" used for?

What is the difference between git pull and git fetch?

What is the purpose of .gitignore?

How can you view the commit history?

How do you undo the last commit?

How do you remove a file from Git but keep it locally?

How do you rename a branch in Git?

What is the HEAD in Git?

What is the difference between git reset, git revert, and git restore?

What is git log used for?

How do you check the difference between two commits?

How do you delete a branch locally and remotely?