🔥 Git Stash – All Commands (Complete Guide)
🔹 1️⃣ Save changes to stash
Save tracked files
git stash

Save with message
git stash push -m "login fix"

Save specific files
git stash push file1.js file2.js

Save including untracked files
git stash -u

Save including untracked + ignored
git stash -a

🔹 2️⃣ List stashes
git stash list

🔹 3️⃣ Show stash content
Summary
git stash show

Full diff (MOST IMPORTANT ⭐)
git stash show -p
git stash show -p 0

🔹 4️⃣ Apply stash (keep stash)
Apply latest
git stash apply

Apply specific stash
git stash apply 0

🔹 5️⃣ Pop stash (apply + delete)
Pop latest
git stash pop

Pop specific stash
git stash pop 0

🔹 6️⃣ Delete stash
Delete one stash
git stash drop 0

Delete all stashes (DANGEROUS ⚠️)
git stash clear

🔹 7️⃣ Restore staged state
git stash apply --index

🔹 8️⃣ Create branch from stash (PRO ⭐)
git stash branch new-branch 0


✔ Applies stash
✔ Removes stash
✔ No conflicts

🔹 9️⃣ Stash only staged changes
git stash push --staged

🔹 🔟 Stash only unstaged changes
git stash push --keep-index

🔹 1️⃣1️⃣ Drop stash by name
git stash drop stash@{1}

🔹 1️⃣2️⃣ Show stash commit
git log stash@{0}

🔹 1️⃣3️⃣ Inspect stash files
git stash show --name-only

🔹 1️⃣4️⃣ Undo stash apply (manual)
git reset --hard


⚠️ Dangerous – removes working changes

🔹 1️⃣5️⃣ Recover dropped stash (ADVANCED)
git reflog

🧠 Golden Rules (INTERVIEW GOLD ⭐)

Clean working tree → stash works

Dirty working tree → stash pop fails

apply keeps stash

pop deletes only if success

drop is permanent

🧠 One-Line Memory Trick
stash → save
list  → see
show  → preview
apply → use
pop   → use + delete
drop  → delete
clear → delete all
