⭐ READY-TO-COPY REBASE CHEAT SHEET
git rebase main                   # reapply commits on top of main
git rebase -i main                # interactive rebase
git rebase -i HEAD~5              # rebase last 5 commits
git pull --rebase                 # pull without merge commits
git rebase --continue             # continue after conflict
git rebase --abort                # cancel rebase
git rebase --skip                 # skip faulty commit
git push -f                       # required after rebase




🚀 WHAT IS GIT REBASE? (Simple Explanation)

Git rebase is used to:

✔ Move your branch on top of another branch
✔ Rewrite commit history
✔ Make cleaner and linear history

Rebase = taking commits from one branch and applying them on another branch.

🎯 Simple Example

You have this structure:

main
   A — B — C
            \
             D — E   (feature branch)


After rebase:

main
   A — B — C — D — E


Your branch is now rebuilt on top of main.

⭐ WHY REBASE?

✔ Makes history clean
✔ Removes unnecessary merge commits
✔ Good for feature branches
✔ Used heavily in professional teams

❌ Not good for public/shared branches (dangerous)

📌 MOST IMPORTANT REBASE COMMANDS
✅ 1. git rebase <branch>

Rebase your current branch on top of another.

git checkout feature
git rebase main


Meaning:
“Replay feature branch commits on top of main.”

✅ 2. git rebase -i <branch> — Interactive Rebase

Lets you:

✔ squash commits
✔ reorder commits
✔ edit commit messages
✔ delete commits

Example:

git rebase -i HEAD~5


This opens last 5 commits in an interactive editor.

🎯 Interactive Rebase Commands

Inside the editor you see:

pick 123abc Fix bug
pick 456def Add log
pick 789ghi Cleanup code


You can replace:

pick → keep the commit

squash (s) → merge commit with previous

reword (r) → change commit message

edit → stop rebase to modify code

drop → remove commit

Example (Squash):

pick 123abc Fix bug
squash 456def Add log
pick 789ghi Cleanup code

✅ 3. git pull --rebase

Pulls new changes from remote but avoids merge commits.

git pull --rebase


✔ Clean history
✔ No Merge branch 'main' messages

✅ 4. git rebase --continue

Used when rebase stops due to conflicts.

git rebase --continue


After fixing conflicts:

git add .
git rebase --continue

✅ 5. git rebase --abort

Cancel the rebase and return to original state.

git rebase --abort


Useful if things go wrong.

✅ 6. git rebase --skip

Skip the commit causing conflict.

git rebase --skip


(Use carefully)

⭐ FULL GIT REBASE WORKFLOW (Professional Style)
git checkout feature
git fetch origin
git rebase origin/main
# fix conflicts
git add .
git rebase --continue
git push -f      # Important (force push)

⚠ WARNING: When NOT to use rebase

❌ Don’t rebase shared public branches (main, dev)
❌ Don’t rebase if other developers already pulled your commits

Rebase rewrites history → creates conflicts.