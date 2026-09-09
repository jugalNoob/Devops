🔥 Slightly Hard GitHub Questions (with Simple Explain)
1️⃣ What happens internally when you run git commit?

Answer:

Git creates a snapshot of staged files

Stores it in .git directory

Generates a SHA hash

Links it to previous commit

Simple:
Git doesn’t save files → it saves snapshots + pointers

2️⃣ Difference between git fetch and git pull?


| git fetch         | git pull            |
| ----------------- | ------------------- |
| Downloads changes | Downloads + merges  |
| Safe              | Can cause conflicts |
| No code change    | Code may change     |


git pull = git fetch + git merge

3️⃣ What is HEAD in Git?

Answer:
HEAD is a pointer to the current branch or commit.

Simple:
HEAD = where you are right now

4️⃣ Detached HEAD – what is it?

Answer:
When HEAD points directly to a commit, not a branch.

Problem:
Changes may be lost if not saved to a branch.

Fix:

git checkout -b new-branch

5️⃣ Difference between git merge and git rebase?


| Merge                | Rebase                    |
| -------------------- | ------------------------- |
| Keeps history        | Rewrites history          |
| Creates merge commit | No extra commit           |
| Safe                 | Risky for shared branches |


Simple:
Merge = join
Rebase = replay commits

6️⃣ When should you NOT use rebase?

Answer:
❌ On shared/public branches

Reason:
It changes commit history → teammates get confused

7️⃣ What is Staging Area?

Answer:
Intermediate area between working directory and commit.

git add file.js


Simple:
Select what goes into next commit

8️⃣ What is git stash?

Answer:
Temporarily saves uncommitted changes.

git stash
git stash pop


Simple:
Put work aside without committing

9️⃣ How do you undo a commit?

Depends:

✔ Keep changes:

git reset --soft HEAD~1


❌ Remove changes:

git reset --hard HEAD~1


Interview Tip:
Always ask: local or pushed?

🔟 Difference between git reset and git revert?


| reset           | revert              |
| --------------- | ------------------- |
| Deletes history | Keeps history       |
| Local use       | Safe for production |
| Dangerous       | Safe                |


Interview line:

Revert is preferred in shared repos

1️⃣1️⃣ What is GitHub Fork vs Clone?

| Fork             | Clone                |
| ---------------- | -------------------- |
| Server-side copy | Local copy           |
| Used for OSS     | Used for development |
| Own repo         | Same repo            |


1️⃣2️⃣ What is a Pull Request review?

Answer:
Process where team:

Reviews code

Adds comments

Approves or rejects

Simple:
Quality check before merge

1️⃣3️⃣ How does GitHub handle permissions?

Answer:

Read

Write

Admin

Simple:
Controls who can see/change code

1️⃣4️⃣ What is CI/CD in GitHub?

Answer:
Using GitHub Actions to:

Test code

Build app

Deploy automatically

Simple:
Push code → pipeline runs

1️⃣5️⃣ What is Squash Merge?

Answer:
Combines all commits into one commit before merging.

Use case:
Clean commit history

1️⃣6️⃣ What happens if two PRs modify same file?

Answer:
First PR merges → second PR may get conflict

Solution:
Rebase or update branch

1️⃣7️⃣ How to resolve merge conflict?

Steps:

Open conflicted file

Choose correct code

Remove markers

Commit again

1️⃣8️⃣ What is .git folder?

Answer:
Contains:

Objects

Commits

Branch refs

Config

Simple:
Brain of Git

1️⃣9️⃣ Why Git uses SHA hashes?

Answer:
For:

Uniqueness

Integrity

Security

Simple:
Ensures no data corruption

2️⃣0️⃣ Real Interview Question ⭐

Q: Your teammate force-pushed to main. What do you do?
Answer:

Stop team

Identify last good commit

Restore branch

Enforce branch protection

🔥 One-Line Interview Killers

“Git stores snapshots, not diffs”

“Rebase rewrites history”

“Revert is safe for production”

“Pull = fetch + merge”

“Never rebase shared branches”

If you want next:

🔥 Hard Git internals

🔥 Real GitHub interview scenarios

🔥 Git command output based questions

🔥 System-design + GitHub flow

Just say NEXT 🚀