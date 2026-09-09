What is Git Reset ?

🔄 What is Git Reset?


Safe method

You can recommit with a new message


git reset is a powerful command used to move the current 
branch (HEAD) to a specific commit and optionally undo changes in the staging
 area and/or working directory.


 In simple words:

Git reset = “Go back to a previous state”

It is mainly used to:

Undo commits

Unstage files

Discard local changes

This command for UnStage  ---------->>

1:: git add .
2:: gIt reset -->meain unstage 



📌 Git Reset Has 3 Modes

Each mode controls what gets reset:



| Mode                | HEAD (commit) | Staging Area | Working Directory |
| ------------------- | ------------- | ------------ | ----------------- |
| `--soft`            | ✅ Reset       | ❌ Keep       | ❌ Keep            |
| `--mixed` (default) | ✅ Reset       | ✅ Reset      | ❌ Keep            |
| `--hard`            | ✅ Reset       | ✅ Reset      | ✅ Reset           |



1️⃣ git reset --soft

👉 Undo commit but keep changes staged

✅ Use case:

You committed too early and want to edit commit message or add more files

git reset --soft HEAD~1

Result:

Commit removed

Changes stay in staging area

📌 git status → files are still staged



2️⃣ git reset --mixed (DEFAULT)

👉 Undo commit + unstage files

git reset --mixed HEAD~1
# or simply
git reset HEAD~1


Result:

Commit removed

Files are unstaged

Code remains in working directory

📌 Very common for interview questions



3️⃣ git reset --hard

👉 ⚠️ Dangerous — deletes everything

git reset --hard HEAD~1

Result:

Commit removed

Staging cleared

Working directory reset

🚨 All local changes are lost forever


🧠 Visual Understanding (ASCII


    Before reset:
A --- B --- C (HEAD)

git reset --soft B
A --- B (HEAD)
Changes from C → staged

git reset --mixed B
A --- B (HEAD)
Changes from C → unstaged

git reset --hard B
A --- B (HEAD)
Changes from C → gone



🧪 Other Useful Reset Commands

🔹 Unstage a file

git reset file.js

🔹 Reset to a specific commit

git reset --hard abc123

🔹 Undo last commit (safe)

git reset --soft HEAD~1

⚔️ git reset vs git revert (Interview Favorite)


| Feature              | git reset | git revert              |
| -------------------- | --------- | ----------------------- |
| Rewrites history     | ✅ Yes     | ❌ No                    |
| Safe for shared repo | ❌ No      | ✅ Yes                   |
| Deletes commits      | Yes       | No (creates new commit) |


📌 Rule:

❌ Public branch → use git revert

✅ Local branch → use git reset

🎯 Interview One-Liner

git reset moves HEAD to a previous commit and optionally 
resets the staging area and working directory depending
 on the mode (soft, mixed, hard).