git commit -m "msg"
git diff
git diff --staged
git log
git log --oneline
git log --stat
git log -p
git show <commit>
git blame <file>
git reflog
git checkout <commit>
git restore <file>
git reset --soft <commit>
git reset --hard <commit>




🧠 Git Has 3 Areas (Golden Rule)

Working Directory  →  Staging Area  →  Repository (Commits)


Keep this mental model while reading 👇


1️⃣ git commit -m "msg"
🔹 What it does

Creates a snapshot of staged changes into Git history.

git commit -m "add login validation"

📌 Affects

✅ Repository

❌ Staging (cleared after commit)

❌ Working directory

🧠 Pro Tip

Commit message should be imperative:

❌ "added login"
✅ "add login"


2️⃣ git diff
🔹 What it does

Shows unstaged changes (working directory vs staging).

git diff

📌 Use when

You edited files but didn’t run git add.



3️⃣ git diff --staged (or --cached)
🔹 What it does

Shows staged changes (staging vs last commit).

git diff --staged


📌 This is exactly what will be committed next.



4️⃣ git log
🔹 What it does

Shows full commit history.

git log

📌 Includes

Commit hash

Author

Date

Message

⚠️ Can be long and noisy.




5️⃣ git log --oneline
🔹 What it does

Compact commit history.

git log --oneline


📌 Best for:

Finding commit hashes

Quick navigation



6️⃣ git log --stat

🔹 What it does

Shows files changed per commit + line count.

git log --stat


📌 Great for understanding impact of a commit.



7️⃣ git log -p
🔹 What it does

Shows actual code diff for each commit.

git log -p


📌 Think of it as:

git log + git diff

⚠️ Very verbose for large repos.



8️⃣ git show <commit>
🔹 What it does

Shows details of one commit.

git show e92c9ff

📌 Shows

Commit info

File changes

Exact diff

🧠 Faster than git log -p for one commit.



9️⃣ git blame <file>
🔹 What it does

Shows who changed each line and when.

git blame app.js


📌 Used for:

Debugging bugs

Accountability

Code archaeology 🧑‍🏫

⚠️ Don’t use it to blame people 😄




🔟 git reflog
🔹 What it does

Shows HEAD movement history.

git reflog


📌 Use to:

Recover deleted commits

Undo reset / rebase / amend

🔥 Ultimate recovery tool




1️⃣1️⃣ git checkout <commit>
🔹 What it does

Moves HEAD to a specific commit (detached HEAD).

git checkout e92c9ff

📌 Result

You are not on a branch

History is read-only

🧠 To keep work:

git checkout -b new-branch

1️⃣2️⃣ git restore <file>
🔹 What it does

Discards working directory changes.

git restore file.js


📌 Equivalent to:

git checkout -- file.js


⚠️ Changes are lost.

1️⃣3️⃣ git reset --soft <commit>
🔹 What it does

Moves HEAD but keeps changes staged.

git reset --soft HEAD~1

📌 Use when

Fix commit message

Combine commits

✔ Safe
✔ No data loss

1️⃣4️⃣ git reset --hard <commit>
🔹 What it does

Moves HEAD and deletes everything after it.

git reset --hard HEAD~1

📌 Affects

❌ Working directory

❌ Staging

❌ Commits

⚠️ Dangerous
🔥 Recoverable via git reflog (if fast)


🧠 PRO COMPARISON TABLE

| Command             | Working Dir | Staging | Repo |
| ------------------- | ----------- | ------- | ---- |
| `git diff`          | ✅           | ❌       | ❌    |
| `git diff --staged` | ❌           | ✅       | ❌    |
| `git commit`        | ❌           | ❌       | ✅    |
| `git reset --soft`  | ❌           | ❌       | ✅    |
| `git reset --hard`  | ❌❌❌         | ❌❌❌     | ❌❌❌  |
| `git restore`       | ❌           | ❌       | ❌    |
| `git reflog`        | 👀          | 👀      | 👀   |



🎯 Interview Killer Lines


git diff vs git diff --staged → unstaged vs staged


Safest undo command → git revert


Ultimate recovery tool → git reflog


Most dangerous command → git reset --hard



🔥 If you want next:


Git stash (deep + recovery)


Git merge vs rebase (with disasters)


Git internals (objects, blobs, trees)


FAANG-level Git interview questions

