🔥 GIT COMMAND TRAPS (INTERVIEW FAVORITES)
1️⃣ git reset vs git revert

⚠️ Trap Question:

“You pushed a wrong commit to main. How do you undo it?”

❌ Wrong Answer

git reset --hard HEAD~1


✅ Correct Answer

git revert HEAD


🧠 Why?

reset rewrites history (breaks team)

revert creates a new commit (safe)

2️⃣ git pull Trap

⚠️ Trap Question:

“What does git pull actually do?”

❌ Wrong

It just pulls code

✅ Correct

git pull = git fetch + git merge


🧠 Follow-up trap:

git pull --rebase


✔ Cleaner history
✔ No extra merge commit

3️⃣ git commit --amend

⚠️ Trap Question:

“When should you NOT use amend?”

❌ Wrong

Always safe

✅ Correct

Never amend already pushed commits

Changes commit hash → breaks collaborators

4️⃣ git stash Trap

⚠️ Trap Question:

“Does stash save untracked files?”

❌ Wrong

Yes

✅ Correct

git stash -u


🧠 Extra trap:

git stash pop   # removes stash
git stash apply # keeps stash

5️⃣ git checkout vs git switch

⚠️ Trap Question:

“Difference between checkout & switch?”

❌ Wrong

Same thing

✅ Correct

checkout → branch + file + commit

switch → branch only (safer)

restore → files only

6️⃣ git rm vs delete file

⚠️ Trap Question:

“Why file still appears in git after deletion?”

❌ Wrong

Git bug

✅ Correct

rm file.js        # deletes locally
git rm file.js    # deletes + stages

7️⃣ .env Trap

⚠️ Trap Question:

“You added .env to git by mistake, now ignored but still tracked. Why?”

✅ Correct

git rm --cached .env


🧠 .gitignore does NOT remove tracked files

8️⃣ git merge vs git rebase

⚠️ Trap Question:

“Why rebase is dangerous?”

❌ Wrong

It’s faster

✅ Correct

Rewrites commit history

Dangerous on shared branches

📌 Golden Rule

Rebase local, merge shared

9️⃣ Detached HEAD Trap (VERY COMMON)

⚠️ Trap

git checkout <commit-id>


🧠 HEAD detached → commits may be lost

✅ Fix:

git checkout -b new-branch

🔟 git log Trap

⚠️ Trap Question:

“Why commit missing from log?”

❌ Wrong

Deleted

✅ Correct

git reflog


🧠 Reflog tracks all HEAD movements

1️⃣1️⃣ Cherry-pick Trap

⚠️ Trap Question:

“Why cherry-pick causes conflicts?”

✅ Correct

Commit context differs

Changes depend on earlier commits

📌 Used for hotfix production bugs

1️⃣2️⃣ git diff Confusion

⚠️ Trap Question:

“Why git diff shows nothing but file changed?”

✅ Correct

git diff        # working vs staged
git diff --staged # staged vs commit

1️⃣3️⃣ Branch Delete Trap

⚠️ Trap

git branch -d feature


❌ Fails → branch not merged

✅ Force:

git branch -D feature

1️⃣4️⃣ Force Push Trap (🔥 SENIOR LEVEL)

⚠️ Trap Question:

“When is force push allowed?”

❌ Wrong

Never

✅ Correct

git push --force-with-lease


✔ Safer than --force
✔ Protects others’ commits

1️⃣5️⃣ Merge Conflict Auto-Resolve

⚠️ Trap

git checkout --theirs file.js
git checkout --ours file.js


🧠 Many don’t know this

🧠 INTERVIEW CLOSER ANSWER

When asked:

“How do you avoid Git mistakes in production?”

Say:

Protect main branch

No force push

Use PR + rebase locally

Squash before merge

🚀 Want Next Level?

I can give you:

🔥 Git interview Q&A PDF

🧪 Real production Git failure stories

📊 Git internals explained (HEAD, refs, objects)

⚔️ GitHub vs GitLab vs Bitbucket traps