🧠 Memory Trick (Explained Clearly)
restore → files
reset   → commits
revert  → history safe undo


Now your 3 doubts, one by one 👇

1️⃣ restore → files

👉 Does it convert staged file to unstaged?
✅ YES

git restore works on files only, not commits.

Examples
🔹 Unstage a file (staged → unstaged)
git restore --staged file.js


✔ File removed from staging
✔ Changes still exist

🔹 Discard local file changes
git restore file.js


✔ File goes back to last commit

❌ Cannot recover

❌ What restore CANNOT do

❌ Delete commits

❌ Change commit history

2️⃣ reset → commits

👉 Does reset delete commits?
✅ YES (depending on type)

git reset moves the branch pointer.

🔹 Types of reset
✔ --soft (undo commit, keep staged)
git reset --soft HEAD~1


✔ Commit removed
✔ Files still staged

✔ --mixed (default)
git reset HEAD~1


✔ Commit removed
✔ Files unstaged

❌ --hard (dangerous)
git reset --hard HEAD~1


❌ Commit deleted
❌ File changes deleted

🚨 Interview rule

Never use git reset on shared branches

3️⃣ revert → history safe undo

👉 Does revert undo commit history?
❌ NO — it keeps history

Instead, it:

Creates a new commit

That reverses changes

Example
git revert <commit-hash>


✔ Original commit still exists
✔ New commit cancels it

Why is revert safe?

Because no history is removed.

🔥 Final Clean Comparison (INTERVIEW READY)

| Command | Works On | Does It Delete Commits? | Safe for Main? |
| ------- | -------- | ----------------------- | -------------- |
| restore | Files    | ❌ No                    | ✅ Yes          |
| reset   | Commits  | ✅ Yes                   | ❌ No           |
| revert  | Commits  | ❌ No (adds new)         | ✅ Yes          |


If you want next:

🔥 Undo scenarios (real interview)

🔥 Git command traps

🔥 Git reflog recovery

🔥 Git mental model diagrams