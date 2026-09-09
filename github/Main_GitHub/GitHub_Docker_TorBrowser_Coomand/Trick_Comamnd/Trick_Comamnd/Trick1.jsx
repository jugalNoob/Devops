🔥 MOST ASKED GIT TRICK COMMANDS (Interview Gold)
1️⃣ Undo Mistakes (VERY COMMON)
✅ Undo last commit (keep code)
git reset --soft HEAD~1


📌 Use when commit message is wrong

❌ Undo last commit (delete code)
git reset --hard HEAD~1


⚠️ Dangerous – deletes changes

🧠 Interview Trick Question

Q: Difference between --soft, --mixed, --hard?


| Mode            | Commit | Staging | Working Dir |
| --------------- | ------ | ------- | ----------- |
| soft            | ❌      | ✅       | ✅           |
| mixed (default) | ❌      | ❌       | ✅           |
| hard            | ❌      | ❌       | ❌           |


2️⃣ Fix Without New Commit
✨ Modify last commit
git commit --amend


📌 Fix commit message or add forgotten files
📌 Interview follow-up: Never amend pushed commits

3️⃣ Save Work Without Commit (Trick Favorite)
📦 Stash changes
git stash
git stash pop

📦 Name stash (advanced)
git stash push -m "login bug fix"

4️⃣ Recover Lost Commits (🔥 HARD QUESTION)
😱 “I ran git reset --hard, can I recover?”
git reflog
git checkout <commit-id>


🧠 Reflog = Git time machine

5️⃣ Branch Tricks (Interview Trap)
🔄 Rename branch
git branch -m old-name new-name

❌ Delete branch safely
git branch -d feature

💀 Force delete
git branch -D feature

6️⃣ Cherry Pick (System Design Favorite)
🍒 Pick commit from another branch
git cherry-pick <commit-id>


📌 Used in hotfix production bugs

7️⃣ Squash Commits (VERY COMMON)
🧹 Clean commit history
git rebase -i HEAD~5


Change:

pick → squash


🧠 Interview scenario:

“Before merging PR, clean commits”

8️⃣ Difference Commands (TRICKY)
🆚 Working vs staged
git diff

🆚 Staged vs committed
git diff --staged

9️⃣ Show File History (Advanced)
git blame file.js


📌 Who broke production 😄

🔟 Remove File from Git (Keep Locally)
git rm --cached config.env


📌 .env mistake question

1️⃣1️⃣ Reset vs Revert (TOP INTERVIEW QUESTION)
❌ Reset (rewrites history)
git reset --hard HEAD~1

✅ Revert (safe for prod)
git revert HEAD


🧠 Golden Rule:
👉 Use revert on shared branches

1️⃣2️⃣ One-Line Logs (Impress Interviewer)
git log --oneline --graph --all

1️⃣3️⃣ Clone Only One Branch (Trick)
git clone -b dev --single-branch <repo-url>

1️⃣4️⃣ Fix Merge Conflict Fast
git checkout --theirs file.js
git checkout --ours file.js

1️⃣5️⃣ Git Aliases (Senior Level)
git config --global alias.co checkout
git config --global alias.br branch

🎯 RAPID FIRE INTERVIEW QUESTIONS


| Question                    | Answer            |
| --------------------------- | ----------------- |
| How to undo pushed commit?  | `git revert`      |
| Recover deleted commit?     | `git reflog`      |
| Save work without commit?   | `git stash`       |
| Apply specific commit?      | `git cherry-pick` |
| Clean history before merge? | `git rebase -i`   |



🧠 Pro Tip for You (Based on Your Background)

Since you prepare Node.js + System Design, interviewers may ask:

“How do you hotfix production without deploying whole feature?”

✅ Answer:

Create hotfix branch

git cherry-pick bug commit

Deploy

Merge back