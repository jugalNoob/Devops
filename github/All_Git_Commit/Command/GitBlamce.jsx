git blame file.js
git blame -L 5,15 file.js
git blame -w file.js
git blame --follow file.js
git show <hash>


🔹 What is git blame?

git blame shows who last modified each line of a file, when, and in which commit.

👉 It answers:

Who wrote this line?

When was it changed?

Why did this change happen? (via commit message)

⚠️ “blame” is just a name — it’s for debugging, not blaming people 😄

🔹 Basic Command
git blame file.js

Output looks like this:
a1b2c3d4 (Jugal Sharma 2025-08-10 10:30:21 +0530 12) console.log("Hello");#


| Part           | Explanation |
| -------------- | ----------- |
| `a1b2c3d4`     | Commit hash |
| `Jugal Sharma` | Author      |
| `2025-08-10`   | Date        |
| `12`           | Line number |
| Code           | Actual line |



Most Useful git blame Options

1️⃣ Blame specific lines

git blame -L 10,20 file.js


✔ Shows blame only for lines 10–20

2️⃣ Show short commit hash

git blame -s -L 5,15 simple/app.js

3️⃣ Ignore whitespace changes
git blame -w -L file.js


✔ Very useful when formatting changes confuse blame

4️⃣ Show detailed author info
git blame -e -L 5,15 simple/app.js


✔ Shows email addresses

5️⃣ Blame at a specific commit

git blame <commit-hash> file.js

6️⃣ Follow file across renames (VERY IMPORTANT)
git blame --follow file.js

7::Combiane all ------------>>


🔹 Both together
git blame -w -s -L 5,15 simple/app.js

✔ Tracks history even if file was renamed

🔹 git blame vs git log


| Command           | Purpose                |
| ----------------- | ---------------------- |
| `git blame`       | Line-by-line history   |
| `git log file.js` | Commit history of file |
| `git show <hash>` | Details of one commit  |


🔹 Real-World Use Case
Scenario:

Bug in line 54 of auth.js

git blame -L 54,54 auth.js


➡️ Find commit
➡️ Check commit message:

git show <commit-hash>

🔹 Interview One-Liner

git blame is used to track the author and commit responsible for each line of code, helping debug issues and understand code history.

🔹 Common Mistakes

❌ Expecting git blame to show untracked files
❌ Forgetting --follow after file rename
❌ Confusing blame with log

🔹 Quick Cheat Sheet
git blame file.js
git blame -L 5,15 file.js
git blame -w file.js
git blame --follow file.js
git show <hash>

