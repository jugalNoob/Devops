⭐ Ready-to-Copy List for Notes

git branch                       # check local branches
git branch -a                    # check all branches (local + remote)
git branch -r                    # check remote branches
git branch -M master             # rename current branch
git checkout -b jugal            # create + switch to new branch
git switch -c jugal              # create + switch (modern way)
git checkout branchName          # switch branch
git switch branchName            # switch branch (modern)
git push -u origin branchName    # push new branch
git branch -d branchName         # delete branch
git branch -D branchName         # force delete
git push origin --delete branch  # delete remote



✅ 1. git branch — Check branches

Shows all local branches.

git branch


Output example:

* main
  dev
  jugal


✔ Shows only local branches
✔ * means current active branch

✅ 2. git branch -a — Check local + remote branches
git branch -a


Shows:

Local branches

Remote branches (origin/*)

Example:

  main
  dev
* jugal
  remotes/origin/main
  remotes/origin/feature-x

✅ 3. git branch -r — Remote-only branches
git branch -r


Shows ONLY remote branches:

  origin/main
  origin/dev
  origin/new-feature


Useful for checking what exists on GitHub/GitLab.

✅ 4. git branch -M master — Rename current branch
git branch -M master


✔ Renames your current branch to master
✔ -M forces rename (even if branch exists)

Example:

git branch -M main   // rename to main

✅ 5. git checkout -b jugal — Create + switch to new branch
git checkout -b jugal


✔ Creates new branch jugal
✔ Moves you into that branch instantly

✅ 6. git switch -c <branch> — Create new branch (modern)
git switch -c jugal


Same as:

git checkout -b jugal

✅ 7. git checkout name — Switch to branch
git checkout dev


Switches to existing branch.

✅ 8. git switch name — Modern way to switch
git switch main


✔ Safer
✔ Recommended over checkout
✔ Only used for switching

⭐ Bonus Useful Git Branch Commands
✔ Delete a local branch
git branch -d jugal


Force delete:

git branch -D jugal

✔ Delete remote branch
git push origin --delete jugal

✔ Push newly created branch to remote
git push -u origin jugal

✔ Rename branch
git branch -m oldName newName
