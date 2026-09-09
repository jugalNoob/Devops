3️⃣ What are repositories in Git?

Answer:
Repositories (repo) are folders containing
 project files and Git history.

Command to create a repo:

git init


4️⃣ Difference between local and remote repositories

| Local Repo                | Remote Repo              |
| ------------------------- | ------------------------ |
| On your machine           | Hosted on GitHub/GitLab  |
| Commands: git add, commit | Commands: git push, pull |


7️⃣ What is the staging area in Git?

Answer: Temporary area where you prepare files before committing (git add).


1️⃣4️⃣ How do you remove a file from Git but keep it locally?
git rm --cached filename




8️⃣ What does git add . do?

Answer: Adds all modified/created files to the staging area.

git add .





🔹 Basic GitHub Questions
1️⃣ What is GitHub?

Answer:
GitHub is a cloud platform to store, manage,
 and share code using Git.

Simple:
Git =Git is a distributed version control system used to track 
changes in code locally.

Break it down 👇

Version control

Keeps a history of changes 
(who changed what, when, and why).

Track my code

Git records:

File changes

Added / deleted lines

Previous versions (rollback possible)

Local

Git works on your local machine

You don’t need the internet to:

commit

create branches

check history

GitHub = place where Git projects live online

2️⃣ Difference between Git and GitHub?

Git	GitHub

Tool	Platform

Runs locally	Runs on cloud

Tracks code changes	Hosts Git repositories

3️⃣ What is a Repository?

Answer:
A repository (repo) is a folder that contains:

Code

Commit history

Branches

Simple:
Repo = project folder on GitHub

4️⃣ What is a Commit?

Answer:
A commit is a saved snapshot of code changes.

Simple:
Commit = save button with a message


00: Git Fetach ?

What happens when you use git fetch?

Short answer:

git fetch downloads the latest changes from the remote 
repository but 
does NOT update your local code.


5️⃣ What is a Branch?

Answer:
A branch is a separate line of development.

Simple:
You can work on new features without breaking main code

Example:

git branch feature-login

6️⃣ What is main / master branch?

Answer:
It is the default production-ready branch.

Simple:
Main = final stable code

7️⃣ What is Merge?

Answer:
Merge combines one branch into another.

Simple:
Feature branch → Main branch

git merge feature-login

8️⃣ What is a Pull Request (PR)?

Answer:
A request to review and merge code into another branch.

Simple:
“Please check my code and merge it”

9️⃣ What is Fork?

Answer:
Fork creates a copy of someone else’s repository into your 
account.

Simple:
Make your own version of another project

🔹 GitHub Workflow Questions
🔟 What is GitHub Workflow?

Answer:
Steps:

Fork repo

Clone repo

Create branch

Commit changes

Push code

Create Pull Request

1️⃣1️⃣ What is Clone?

Answer:
Clone downloads a GitHub repo to your local system.

git clone repo_url

1️⃣2️⃣ What is Push?

Simple meaning (corrected)

git pull means:

If there are new changes in the remote (GitHub) repository, git 
pull downloads those changes and updates my local repository.


Answer:
Push sends local commits to GitHub.

git push origin main

1️⃣3️⃣ What is Pull?

Answer:
Pull fetches latest code from GitHub to local.

git pull origin main

🔹 Advanced (But Simple) Questions
1️⃣4️⃣ What is Merge Conflict?

Answer:
Occurs when same file is changed in different ways.

Simple:
Git gets confused → you must decide correct code

1️⃣5️⃣ What is .gitignore?

Answer:
A file that tells Git which files not to track.

Example:

node_modules/
.env

1️⃣6️⃣ What is GitHub Actions?

Answer:
Tool to automate tasks like:

Testing

CI/CD

Deployment

Simple:
Auto-run code when you push

1️⃣7️⃣ What is README.md?

Answer:
A file that explains:

Project purpose

How to run

How to use

Simple:
Project introduction page

1️⃣8️⃣ What is Issue in GitHub?

Answer:
Used to track:

Bugs

Tasks

Features

Simple:
Todo list for project

1️⃣9️⃣ What is Release?

Answer:
A versioned snapshot of stable code.

Example:

v1.0

v2.1

2️⃣0️⃣ Is GitHub only for open-source?

Answer:
❌ No
✅ It supports private repositories also.

🔥 Interview Tip (Important)

Say Git handles version control, GitHub handles collaboration