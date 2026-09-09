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

⚙️ 2. Intermediate Git & GitHub Questions


🔹 Branching & Merging

What is branching in Git?

How do you create a new branch?

What is git merge?

What is a merge conflict and how do you resolve it?

What is git rebase and how does it differ from merge?

When should you use rebase instead of merge?

What happens internally during a rebase?

How do you squash commits?

What is git cherry-pick used for?

How can you move commits from one branch to another?

🔹 Collaboration & Remote Operations

How do you link a local repo to a remote repo?

What are GitHub pull requests (PRs)?

How do you perform a code review on GitHub?

What is the difference between “fork” and “branch”?

What is a protected branch in GitHub?

How do you resolve conflicts in a PR?

How do you enforce code reviews before merging in GitHub?

What is GitHub Actions?

How can you automate tests using GitHub Actions?

How do you handle large binary files in Git? (Git LFS)

🚀 3. Advanced Git & GitHub Questions
🔹 Advanced Commands & Concepts

Explain git reflog and how it helps recover lost commits.

What is a detached HEAD state, and how do you fix it?

How do you amend the last commit message or content?

What is the difference between soft, mixed, and hard reset?

How do you bisect commits to find a bug? (git bisect)

What is git stash and when do you use it?

How do you apply a stash to a different branch?

How do you clean untracked files? (git clean)

What is git submodule and when is it used?

How do you tag a release version in Git?

🔹 Real-World Scenarios

You committed secrets by mistake — how do you remove them from history?

Two developers pushed to the same branch — how do you resolve it?

How do you rollback a production deployment commit safely?

How do you maintain a long-running “develop” branch with multiple hotfixes?

What’s the Gitflow workflow, and how is it different from trunk-based development?

How do you manage feature branches in a large microservice system?

What happens when you force push (git push --force)?

How do you prevent force pushes on main branch?

How do you sign commits with GPG in GitHub?

How do you check which developer made changes to a specific line of code? (git blame)

🧠 4. GitHub DevOps & CI/CD-Level Questions

How does Git integrate with Jenkins/GitLab CI/CD pipelines?

What is GitHub Actions and how do you configure .yml workflows?

How do you create a multi-environment deployment (dev → staging → prod) with GitHub Actions?

How do you cache dependencies in GitHub Actions?

How can you trigger a workflow on PR creation or branch push?

What’s the purpose of workflow_dispatch and repository_dispatch events?

How can GitHub secrets be used securely in workflows?

How can you rollback deployments automatically using Git tags?

How do you deploy Docker images using GitHub Actions?

How would you handle monorepo vs. multi-repo setups in GitHub?

🏗 5. System Design & Team Workflow Questions

How do you design a Git branching strategy for a 10-person team?

How do you manage microservice repos — monorepo or multiple repos?

What’s your approach to versioning APIs and tagging releases?

How do you automate semantic versioning using commits?

How do you implement feature toggles with Git branching?

How do you ensure that merges to main always pass tests?

How can GitHub be used for code review metrics?

How do you ensure consistent commit messages across teams?

How do you use Git hooks to enforce linting/pre-commit checks?

How do you integrate GitHub with Jira or other ticketing systems?

💡 6. Practical Tasks Often Asked in Interviews

You might be asked to perform or explain these in coding rounds or take-home tasks:

Clone a repository and create a new branch for a feature.

Commit and push changes to GitHub.

Create a pull request and resolve merge conflicts.

Rebase your branch before merging.

Undo a commit that was pushed accidentally.

Recover a deleted branch.

Tag a release and push tags.

View which files were changed in a commit.

Configure a GitHub Action workflow for automatic tests.

Demonstrate how to use .gitignore, .gitattributes, and README.md effectively.

⚡ Bonus: Common Git Mistakes & Fixes