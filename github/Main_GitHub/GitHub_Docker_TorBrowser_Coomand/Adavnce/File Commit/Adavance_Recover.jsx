🚨 SCENARIO 1: Accidentally committed to main
❌ Mistake
git commit -m "WIP feature"

✅ Recovery (not pushed)
git reset --soft HEAD~1
git checkout -b feature-branch
git commit -m "Feature work"


📌 Commit moved safely to a new branch.

🚨 SCENARIO 2: Pushed a buggy commit to
 production
❌ Mistake
git push origin main

✅ Recovery (SAFE way)
git revert HEAD
git push origin main


✔ No history rewrite
✔ Team safe
✔ CI/CD stable

🚨 SCENARIO 3: Deleted a commit using git reset --hard
❌ Mistake
git reset --hard HEAD~1

✅ Recovery using reflog
git reflog
git reset --hard <commit-hash>


📌 reflog tracks every HEAD movement (life saver 🔥)

🚨 SCENARIO 4: Force-pushed and broke the shared branch
❌ Mistake
git push --force

✅ Recovery
git reflog
git reset --hard <correct-commit>
git push --force-with-lease


📌 --force-with-lease prevents overwriting others' work.

🚨 SCENARIO 5: Committed secrets (API key, password)
❌ Mistake
const API_KEY = "123-secret";

✅ Recovery
git revert <commit-hash>


⚠️ Then:

Rotate the secret immediately

Never rely only on revert

📌 Interview point: Git history ≠ security

🚨 SCENARIO 6: Want to undo last commit but keep code
❌ Mistake

Bad commit message or missing files

✅ Recovery
git reset --soft HEAD~1


✔ Code preserved
✔ Ready to recommit

🚨 SCENARIO 7: Want to undo last commit AND discard code
❌ Mistake

Bad experimental changes

✅ Recovery
git reset --hard HEAD~1


⚠️ Permanent delete

🚨 SCENARIO 8: Reverted a commit by mistake
❌ Mistake
git revert A

✅ Recovery (revert the revert)
git revert <revert-commit-hash>


📌 Git is undoable twice 😄

🚨 SCENARIO 9: Staged wrong file
❌ Mistake
git add .

✅ Recovery
git reset file.js


✔ File unstaged
✔ Changes kept

🚨 SCENARIO 10: Lost work after git checkout
❌ Mistake
git checkout main

✅ Recovery
git reflog
git checkout <lost-commit>


📌 Git rarely deletes anything immediately.

🔥 GOLDEN TOOL: git reflog
git reflog


📌 Shows:

Deleted commits

Reset history

Checkout history

Recovery points

💡 If reflog exists → your code exists

🧠 Interview Cheat Sheet


| Situation              | Best Command               |
| ---------------------- | -------------------------- |
| Undo pushed commit     | `git revert`               |
| Undo local commit      | `git reset`                |
| Recover deleted commit | `git reflog`               |
| Fix force-push         | `reset + force-with-lease` |
| Fix merge bug          | `git revert -m 1`          |



🎯 Final Interview Line

“In real projects, git reflog is the ultimate recovery tool. Most Git mistakes are recoverable if you act before garbage collection.”

🔥 Want next?

Git merge vs rebase (with disaster recovery)

CI/CD Git mistakes

Advanced Git interview traps

Real Git workflows used in FAANG teams