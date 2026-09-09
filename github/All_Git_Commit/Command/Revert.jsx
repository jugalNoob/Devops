<<<<<<< HEAD

| Action                | Keys          |
| --------------------- | ------------- |
| Save & quit           | `:wq` + ENTER |
| Quit without saving   | `:q!` + ENTER |
| Save only             | `:w` + ENTER  |
| Switch to normal mode | `ESC`         |


🔁 Option 3: Cherry-pick lost commit
git cherry-pick 4d06598

first
  ↓
secondrow        (code added)
  ↓
revert secondrow (code removed)
  ↓
reapply secondrow (code added back)



🔁 What is git revert? (Super Easy)

👉 git revert = UNDO a commit safely

It does not delete anything

It adds a new commit that cancels old changes

Safe for teams & production

🧠 Think like this

Imagine you wrote something wrong in a notebook:

❌ Wrong way: erase the page
✅ Right way: write a new note saying “Ignore page 3”

👉 git revert is the “Ignore page” note

📦 Example (Very Simple)
Your commits
first
second   ← mistake here
third

You run
git revert <hash-of-second>

New history
first
second
third
revert-second   ← new commit


✔️ Code from second is removed
✔️ History is safe

✅ Basic command (ONLY THIS)
git revert COMMIT_HASH


Example:

git revert 4d06598

🪟 What happens after command?

Git opens a message editor

Message like:

Revert "second"


Save & exit

Done 🎉

🟢 When SHOULD you use git revert

✔️ Code already pushed
✔️ Bug found later
✔️ Team is working
✔️ Production rollback

🔴 When NOT to use git revert

❌ Commit not pushed yet
❌ You want to rewrite history

Use git reset instead (advanced)

⚠️ Common Beginner Errors (You faced these)
❌ Error: nothing to commit

👉 Means commit already reverted

❌ Error: local changes would be overwritten

👉 Means you must commit or stash first

git stash
git revert <hash>
git stash pop

🔁 Revert a revert (Undo the undo)
git revert <revert-commit-hash>


👉 This brings code back

Message:

Reapply "commit-name"

👀 See what will change (optional)
git show <commit-hash>

🧪 Real-Life Flow (BEST PRACTICE)
git log --oneline
git revert BAD_COMMIT
git push origin master

🎯 One-Line Interview Answer

git revert safely undoes a commit by creating a new commit that reverses its changes without deleting history.

🧠 Tiny Cheat Sheet

| Goal               | Command                  |
| ------------------ | ------------------------ |
| Undo commit safely | `git revert HASH`        |
| Undo undo          | `git revert REVERT_HASH` |
| Cancel revert      | `ESC → :q!`              |
| Save revert        | `ESC → :wq`              |
=======
>>>>>>> parent of 8b634fd (thired)
