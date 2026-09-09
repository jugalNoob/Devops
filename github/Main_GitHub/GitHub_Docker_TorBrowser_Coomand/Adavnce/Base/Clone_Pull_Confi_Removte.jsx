Here is a clean, simple, interview-ready explanation of the Git commands you listed + the missing ones, with examples.

🚀 GIT COMMAND BASICS (Clone, Fork, Pull, Push, Fetch)
✅ 1. git clone <url> — Download a repository

This copies a complete project from GitHub/GitLab to your local system.

git clone https://github.com/user/project.git


✔ Creates folder
✔ Downloads all branches
✔ Sets up origin remote

✅ 2. Fork (GitHub action, NOT a git command)

Important:
git fork does NOT exist in Git.

Fork is done on GitHub/GitLab UI.

✔ Creates your own copy of someone’s repo
✔ Allows you to modify code independently
✔ Used in Open Source projects

Fork → clone → create pull request.

✅ 3. git pull — Pull new changes

Fetches code + merges it into your local branch.

git pull


Same as:

git fetch
git merge


Example:

git pull origin main


✔ Downloads updated code
✔ Automatically merges into local branch

✨ Extra commands you definitely need here

Because you typed git at the end, here are the important ones:

✅ 4. git push — Upload your code to remote
git push


Or for new branch:

git push -u origin jugal


✔ Sends commits to GitHub
✔ Updates the remote branch

✅ 5. git fetch — Download changes (but don’t merge)
git fetch


This:

✔ Gets latest changes
✔ DOES NOT merge them into your code

Then you merge manually:

git merge origin/main


Useful for checking remote changes safely.

✅ 6. git remote -v — Show remote URLs
git remote -v


Shows:

origin  https://github.com/user/repo.git (fetch)
origin  https://github.com/user/repo.git (push)

⭐ Ready-to-Copy Git Network Commands Cheat Sheet
git clone <url>               # download repo
git pull                      # fetch + merge changes
git fetch                     # fetch only (no merge)
git push                      # upload commits
git push -u origin branch     # push new branch
git remote -v                 # view remote URLs


Fork is NOT a git command
→ It’s an action on GitHub: “Create a copy of repo under your account”.



1::git config 

2: git confi -g name 'xyz'
3:: git confi -g email 'you"gamil.com'