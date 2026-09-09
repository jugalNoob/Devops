🔁 What is git revert?

git revert is a safe way to undo a commit by creating a 
new commit that reverses the changes of a previous commit.

👉 It does NOT delete history
👉 It adds a new commit

That’s why it is safe for shared / production branches.

🧠 Simple Definition (Interview-ready)

git revert undoes a commit by creating 
 new commit that applies the opposite changes.




📌 Basic Command
git revert <commit-hash>


Example:

git revert e92c9ff


✔ A new commit is created
✔ The old commit stays in history

🔍 Visual Understanding
Before:
A ---- B ---- C (HEAD)

git revert C

After:
A ---- B ---- C ---- D (HEAD)
              ↑
        D = reverse of C

🎯 Common git revert Commands
1️⃣ Revert the last commit
git revert HEAD

2️⃣ Revert multiple commits
git revert HEAD~2..HEAD

3️⃣ Revert without auto-commit

(use when you want to review changes first)

git revert -n <commit-hash>


Then:

git commit -m "Reverted commit xyz"

4️⃣ Revert a merge commit

(Most common interview trap ⚠️)

git revert -m 1 <merge-commit-hash>


📌 -m 1 → keep main branch, revert merged branch
📌 -m 2 → opposite

⚔️ git revert vs git reset (Very Important)

| Feature             | git revert | git reset |
| ------------------- | ---------- | --------- |
| Deletes commit      | ❌ No       | ✅ Yes     |
| History rewritten   | ❌ No       | ✅ Yes     |
| Safe for production | ✅ Yes      | ❌ No      |
| Creates new commit  | ✅ Yes      | ❌ No      |



| Feature             | git revert | git reset |
| ------------------- | ---------- | --------- |
| Deletes commit      | ❌ No       | ✅ Yes     |
| History rewritten   | ❌ No       | ✅ Yes     |
| Safe for production | ✅ Yes      | ❌ No      |
| Creates new commit  | ✅ Yes      | ❌ No      |
