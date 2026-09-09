1:: git restore --stage  sample/app.js

git restore --source=HEAD~2 file.js


You’re asking about:

1️⃣ git restore --staged sample/app.js meaning
2️⃣ ALL related Git restore / undo commands (complete list, interview-ready)

I’ll explain cleanly + practically, no confusion.

1️⃣ What does this command mean?
git restore --staged sample/app.js

📌 Meaning

➡ Unstage sample/app.js
➡ Move file from staging area → back to working directory

✔ Code changes are NOT lost
✔ Only staging is affected

🧠 Before & After
Before:
Working Tree → git add → Staging Area → git commit

After git restore --staged:
Working Tree ← Staging Area

🧪 Example
git add sample/app.js
git status

Changes to be committed:
  modified: sample/app.js


Now run:

git restore --staged sample/app.js


Result:

Changes not staged for commit:
  modified: sample/app.js


✔ File is safe
✔ Commit will NOT include it

2️⃣ ALL git restore Commands (Complete Guide)

git restore is used to undo changes 
safely (Git ≥ 2.23)

🔹 Restore from Staging Area

Unstage a file

git restore --staged file.js

Unstage ALL files
git restore --staged .

🔹 Restore from Last Commit (⚠️ destructive)
Discard local changes (file)
git restore file.js


❗ This removes uncommitted changes

Discard changes (multiple files)

git restore file1.js file2.js

Discard ALL changes
git restore .


⚠️ Cannot be undone unless backed up

🔹 Restore from a Specific Commit
git restore --source=HEAD~1 file.js


➡ Restore file from previous commit

git restore --source=<commit-hash> file.js


➡ Restore file from any commit

🔹 Restore Both Staged + Working Tree
git restore --staged --worktree file.js


➡ Fully reset file to last commit

🔹 Restore Deleted File
git restore file.js


(If deleted but not committed)

🔹 Restore After Accidental git add
git restore --staged .

🔹 Restore Specific Path
git restore src/components/

3️⃣ git restore vs OLD Commands (Interview ⭐)


| Old Command               | New Replacement                |
| ------------------------- | ------------------------------ |
| `git checkout file.js`    | `git restore file.js`          |
| `git reset file.js`       | `git restore --staged file.js` |
| `git checkout -- file.js` | `git restore file.js`          |



4️⃣ Common Undo Scenarios (🔥 Interview Ready)
❓ Undo git add
git restore --staged file.js

❓ Undo local changes (not staged)
git restore file.js

❓ Undo both staged & unstaged
git restore --staged --worktree file.js

❓ Restore file from older commit
git restore --source=HEAD~2 file.js

5️⃣ Important Warnings ⚠️

❌ git restore file.js DESTROYS changes
✔ git restore --staged is safe

6️⃣ One-Line Interview Answer 🎯

git restore --staged removes files from staging without deleting code, while git restore discards working tree changes.

🚀 Want Next?

