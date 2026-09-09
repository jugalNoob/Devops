🚀 GIT BASIC COMMANDS (BEGINNER FOUNDATION)

These are the most important commands every developer uses daily.

✅ 1. git init — Initialize a new repository
git init


✔ Creates a .git folder
✔ Starts version control
✔ Converts normal folder → Git repository

✅ 2. git status — Check the current status
git status


Shows:

modified files

untracked files

staged files

branch name

This command is used after almost every step.

✅ 3. git add . — Add all files
git add .


✔ Stages ALL changes (new + modified + deleted)

✅ 4. git add jsx.js — Add a single file
git add jsx.js


✔ Stages only this one file

✅ 5. git branch -m master — Rename branch

Your command:

git branch -m master


This renames the current branch to:

master


Common usage:

git branch -m main

✅ 6. git commit -m "lolo" — Save changes
git commit -m "lolo"


✔ Takes a snapshot
✔ Stores it in history
✔ Every commit needs a message

❌ 7. Wrong: git removye -u ''

This command does NOT exist.

✔ Correct version: git rm commands
A. Remove file from Git + local:
git rm filename

B. Remove file only from Git (keep local):
git rm --cached filename

C. Update index for deleted files:
git rm -u


(“-u” means remove files that were deleted manually.)

❌ 8. Wrong: git push orgine -u master

Correct:

git push origin -u master

Meaning:

✔ Push branch to remote
✔ Set upstream (tracking) branch

❌ 9. Wrong: git push orgine -f master

Correct:

git push origin -f master


Force push is used when:

you rebased

you rewrote commit history

you're fixing remote history

⚠ Use carefully.

⭐ Full Corrected List (READY TO COPY)
git init                      # initialize repository
git status                    # check status
git add .                     # stage all files
git add jsx.js                # stage single file
git branch -m master          # rename current branch
git commit -m "lolo"          # create commit
git rm filename               # remove file
git rm --cached filename      # untrack file but keep local
git rm -u                     # remove deleted files from git index
git push origin -u master     # push branch first time
git push origin -f master     # force push
