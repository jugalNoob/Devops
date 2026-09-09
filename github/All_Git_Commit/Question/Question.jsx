🔥 Core Interview Question
❓ What is the difference between git diff, git log, git blame, git show, and git reflog?


| Command      | Purpose                          |
| ------------ | -------------------------------- |
| `git diff`   | Shows **code changes**           |
| `git log`    | Shows **commit history**         |
| `git blame`  | Shows **who changed which line** |
| `git show`   | Shows **one commit in detail**   |
| `git reflog` | Shows **HEAD movement history**  |



🔥 Here are TRICKY Git interview questions — explained clearly + simply, exactly the kind asked for 2–5+ years dev roles.

🔥 1. Does Git track files or folders?

❌ Wrong: Git tracks files
✅ Correct: Git tracks snapshots of trees

👉 Git stores trees (folders) and blobs (file contents)
👉 Each commit points to a tree

🔥 2. What is the difference between git pull and git fetch?


| Command     | What it does           |
| ----------- | ---------------------- |
| `git fetch` | Downloads changes only |
| `git pull`  | `fetch + merge`        |


⚠️ Tricky: git pull --rebase = fetch + rebase

🔥 3. What happens internally when you commit?

Answer:

Files → blobs

Folders → trees

Commit object created

HEAD moves to new commit

👉 No file history, only snapshots

🔥 4. What is HEAD in Git?

HEAD is a pointer to the current commit or branch

Detached HEAD ❌ → HEAD points directly to a commit
Normal state ✅ → HEAD points to a branch

🔥 5. Difference between git reset and git revert?


| Reset                    | Revert                   |
| ------------------------ | ------------------------ |
| History rewritten ❌ safe | History preserved ✅      |
| Local only               | Safe for shared branches |
| Moves HEAD               | Creates new commit       |


| Reset                    | Revert                   |
| ------------------------ | ------------------------ |
| History rewritten ❌ safe | History preserved ✅      |
| Local only               | Safe for shared branches |
| Moves HEAD               | Creates new commit       |




| Merge         | Rebase                     |
| ------------- | -------------------------- |
| Keeps history | Rewrites history           |
| Extra commit  | Linear history             |
| Safe          | Dangerous on shared branch |


🔥 12. What is .gitignore NOT for?

❌ Does NOT remove tracked files
✅ Only prevents new files from being tracked

🔥 13. Why is git cherry-pick dangerous?

Duplicates commits

Can cause conflicts later

Used carefully for hotfixes

🔥 14. What is git reflog?

History of HEAD movements

💥 Can recover lost commits

🔥 15. Difference between origin/main and main?

| origin/main   | main         |
| ------------- | ------------ |
| Remote branch | Local branch |
| Read-only     | Editable     |



🔥 16. Can Git track empty folders?

❌ NO
✅ Workaround: .gitkeep

🔥 17. Why does Git say “Already up to date”?

Local branch matches remote

OR wrong branch checked out (trap!)

🔥 18. What is a fast-forward merge?

When Git moves branch pointer forward without creating a merge commit.

🔥 19. What is git blame REALLY used for?

❌ To blame devs
✅ To understand why code exists

🔥 20. What makes a commit hash unique?

File contents

Author

Date

Parent commit

Commit message

🎯 ULTRA-TRICK QUESTION

Q: Can Git lose data?
A: ❌ Almost never — unless garbage collection removes unreachable objects.

🧠 Interview Golden Line

“Git is a content-addressable filesystem storing immutable snapshots.”


