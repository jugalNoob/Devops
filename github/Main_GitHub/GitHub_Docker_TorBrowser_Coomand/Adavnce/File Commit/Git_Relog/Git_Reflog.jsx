it> git reflog
0216bec (HEAD -> master) HEAD@{0}: reset: moving to HEAD~1
348adf4 HEAD@{1}: commit: thired
0216bec (HEAD -> master) HEAD@{2}: reset: moving to HEAD
0216bec (HEAD -> master) HEAD@{3}: commit: second
c397c21 HEAD@{4}: reset: moving to HEAD~1
e2d8176 HEAD@{5}: commit: second change
c397c21 HEAD@{6}: reset: moving to HEAD
c397c21 HEAD@{7}: commit (initial): first

delete Commit thired and second 


🧪 Visual Graph (Simplified)

0216bec (HEAD -> master) second

c397c21 first

c397c21  (first)
   |
e2d8176  (second change)   ❌ reset
   |
0216bec  (second)          ← current HEAD
   |
348adf4  (thired)          ❌ reset





🧠 Interview Gold Explanation

Git reflog tracks every HEAD movement. Even if commits are removed b
y reset or rebase, they can be restored as long as reflog exists.

🔁 What is git reflog?

git reflog (reference log) records every movement 
of HEAD in your local repository.

🔥 Even if a commit is deleted, reset, or overwritten,
 reflog can usually bring it back.

💡 One-line (Interview-ready)

git reflog shows the history of where HEAD and branches have pointed, allowing recovery of lost commits.

📌 Why git reflog is so powerful

Works even after:

git reset --hard

git checkout

git commit --amend

git rebase

Force push (locally)

Tracks local history (not shared with others)

Git’s emergency recovery tool 🚑

🔍 Basic Command
git reflog


Example output:

a1b2c3d HEAD@{0}: reset: moving to HEAD~1
e92c9ff HEAD@{1}: commit: add login feature
ab91dec HEAD@{2}: checkout: moving from dev to main

🧠 How to Read Reflog

| Part                        | Meaning              |
| --------------------------- | -------------------- |
| `HEAD@{0}`                  | Current position     |
| `HEAD@{1}`                  | Previous state       |
| `a1b2c3d`                   | Commit hash          |
| `reset / commit / checkout` | What action happened |



📌 Think of it as Git’s black box recorder.

🚨 Recovery Scenarios (Most Important)
1️⃣ Recover a deleted commit (reset --hard mistake)
git reflog
git reset --hard <commit-hash>


✔ Commit restored
✔ Code back

2️⃣ Recover after git commit --amend
git reflog
git checkout <old-commit-hash>


Optional:

git branch recovery-branch <old-commit-hash>

3️⃣ Recover lost work after rebase
git reflog
git reset --hard HEAD@{3}


📌 Rebase is safe if reflog exists.

4️⃣ Recover after wrong branch checkout
git reflog
git checkout <commit-hash>

🛠️ Advanced Reflog Commands
🔹 Show reflog for a branch
git reflog show main

🔹 Reflog with date
git reflog --date=iso

🔹 Recover using reflog index
git reset --hard HEAD@{2}

⚠️ Important Limitations

❌ Reflog is local only

❌ Entries expire:

Default: 90 days

❌ Garbage collection (git gc) may delete old commits

📌 Act fast when something breaks.

⚔️ git reflog vs git log

| Feature               | git reflog | git log |
| --------------------- | ---------- | ------- |
| Shows deleted commits | ✅ Yes      | ❌ No    |
| Tracks HEAD movement  | ✅ Yes      | ❌ No    |
| Recovery tool         | ✅ Yes      | ❌ No    |
| Shared history        | ❌ No       | ✅ Yes   |



🎯 Interview Traps & Answers

Q: Can reflog recover a force-pushed commit?
👉 Locally yes, remotely no.

Q: Is reflog stored in remote repo?
👉 No, only locally.

Q: Is reflog safe for production?
👉 Yes, it’s read-only until you act.

🧠 Final Golden Rule

If you lost code locally and haven’t run aggressive GC, git reflog can save you.

🔥 Want next?

Rebase disasters & recovery

Git stash vs reflog

Internals: how Git stores commits