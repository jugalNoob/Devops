🧠 Memory Trick

restore → files

reset → commits

revert → history safe undo


Here’s a clear, interview-ready explanation of git restore 👇
(simple → advanced, with real scenarios)

🔹 What is git restore?

Answer:
git restore is used to discard
 changes and restore files from:

the working directory

the staging area

👉 Introduced to separate concerns from git checkout.

🔹 Why was git restore introduced?

Earlier:

git checkout file.js


❌ Confusing (branch switch + file restore)

Now:

git switch → change branches

git restore → restore files

Interview line:

“Git split checkout into switch and restore for clarity.”

🔹 Basic Usages
1️⃣ Discard local changes (working directory)
git restore file.js


✔ Removes uncommitted changes
❌ Cannot recover

2️⃣ Restore multiple files
git restore .


⚠️ Discards all local changes

3️⃣ Unstage a file (remove from staging)
git restore --staged file.js


Simple:
Opposite of git add

4️⃣ Unstage + discard changes
git restore --staged file.js
git restore file.js

🔹 Restore from a Specific Commit

5️⃣ Restore file from previous commit
git restore --source=HEAD~1 file.js


Use case:
Undo accidental edit but keep history

6️⃣ Restore from a branch
git restore --source=main file.js

🔹 Advanced / Interview Scenarios
🔥 Scenario 1: File modified but not staged
git restore file.js


✔ Working tree reset

🔥 Scenario 2: File staged but want to edit again
git restore --staged file.js

🔥 Scenario 3: You want file exactly as
 in last commit
git restore --source=HEAD file.js

🔥 Scenario 4: Restore deleted file
git restore file.js


(If deletion not committed)

🔹 git restore vs git reset

| git restore  | git reset    |
| ------------ | ------------ |
| File-level   | Commit-level |
| Safer        | Powerful     |
| Clear intent | Risky        |

🔹 git restore vs git checkout

| checkout   | restore        |
| ---------- | -------------- |
| Overloaded | Single purpose |
| Confusing  | Clear          |
| Old style  | Modern         |




🔹 What git restore CANNOT do

❌ Undo committed changes
❌ Recover deleted commits
❌ Replace git revert

🔥 Common Interview Trap Question

Q:
Does git restore change commit history?

Answer:
❌ No
✔ Only affects working tree or index

🔥 One-Line Interview Answers

“git restore discards uncommitted changes”

“Use --staged to unstage files”

“It does not rewrite history”

“Introduced to replace checkout misuse”

🧠 Memory Trick

restore → files

reset → commits

revert → history safe undo

If you want next:

🔥 git reset vs restore vs revert (deep)

🔥 Git undo cheat sheet

🔥 Git interview trick questions

🔥 Real disaster recovery drills
