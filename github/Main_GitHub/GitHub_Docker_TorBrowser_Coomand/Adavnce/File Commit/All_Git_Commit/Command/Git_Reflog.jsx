git reflog -5

🔹 What is git reflog?


git reflog shows the history of where your HEAD and
 branch references have been.

👉 In simple words:

Git reflog is your “undo history” for Git commands.

Even if:

You deleted a commit

Reset a branch

Lost a commit

Used git reset --hard

👉 git reflog can recover it (as long as it’s not garbage-collected).

🔹 Why git reflog exists

git log shows commit history

git reflog shows movement history

Example:

commit A → commit B → commit C
git reset --hard A


git log → shows only A
git reflog → shows A ← B ← C (full trail)

🔹 Basic Command
git reflog

Example output:
a1b2c3d HEAD@{0}: reset: moving to HEAD~1
d4e5f6a HEAD@{1}: commit: add login feature
9f8e7d6 HEAD@{2}: commit: initial commit

| Part        | Explanation          |
| ----------- | -------------------- |
| `HEAD@{0}`  | Current position     |
| `HEAD@{1}`  | Previous position    |
| Commit hash | Commit at that state |
| Message     | What action happened |


🔹 Most Useful Commands
1️⃣ See reflog for a branch
git reflog main

2️⃣ Recover a lost commit
git reset --hard <commit-hash>


💡 Hash comes from git reflog

3️⃣ Checkout an old state
git checkout HEAD@{3}

4️⃣ Show reflog with dates
git reflog --date=relative

5️⃣ Limit reflog entries
git reflog -5

🔹 Real-World Recovery Example (VERY IMPORTANT)
❌ Mistake:
git reset --hard HEAD~2


Commits disappeared 😱

✅ Fix:
git reflog


Output:

abc123 HEAD@{1}: commit: payment feature


Recover:

git reset --hard abc123


🎉 Commit restored

🔹 git reflog vs git log


| Feature               | git log | git reflog |
| --------------------- | ------- | ---------- |
| Shows commits         | ✅       | ❌          |
| Shows HEAD movement   | ❌       | ✅          |
| Recovers lost commits | ❌       | ✅          |
| Local history         | ❌       | ✅          |
| Shared with remote    | ✅       | ❌          |



⚠️ Reflog is LOCAL ONLY
(Not pushed to remote)

🔹 How long reflog keeps data?

Default: 90 days

After that → Git garbage collection may delete it

🔹 Interview One-Liner

git reflog tracks reference updates and allows recovery of lost commits after destructive Git operations.

🔹 Quick Cheat Sheet
git reflog
git reflog -5
git checkout HEAD@{2}
git reset --hard <hash>


If you want next:

🔥 git reflog + reset vs revert

🔥 Recover deleted branch using reflog

🔥 Git disaster-recovery flow (INTERVIEW GOLD)

Just say the word 👍