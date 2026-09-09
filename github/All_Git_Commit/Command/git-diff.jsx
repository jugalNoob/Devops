git diff              # working tree vs staging
git diff --staged     # staging vs last commit
git diff HEAD         # working tree vs last commit
git diff HEAD~1 HEAD  # last commit changes
git diff HEAD~2 HEAD  # last 2 commits combined


git diff = before git add
git diff --cached = after git add but before git commit



🔹 5️⃣ Quick Example Workflow

Yes 👍 If you want to check your changes before running git add ., use:

git diff

Typical workflow:

# 1. Modify files


# 2. Check what you changed
git diff


# 3. If everything looks correct, stage it
git add .


# 4. Check what is now staged
git diff --cached


# 5. Commit
git commit -m "your message"

So remember:

Edit file
   ↓
git diff              ← CHECK BEFORE git add
   ↓
git add .
   ↓
git diff --cached     ← CHECK BEFORE git commit
   ↓
git commit

This is a good habit, because you can review your code before putting it into the commit.




| Situation         | Command to see changes          |
| ----------------- | ------------------------------- |
| Tracked, unstaged | `git diff`                      |
| Tracked, staged   | `git diff --cached`             |
| Untracked files   | `git status` or `git add` first |




💡 Interview Tip:

git diff is used before committing or to debug changes

Combine with --name-only or commit hashes for fast inspection


🔹 1️⃣ What is git diff?

git diff shows changes between commits, branches,
or the working directory and the index.

It’s used to see what has changed before committing 
or compare versions.

Shows the actual lines added (+) or removed (-) in files.


🔹 2️⃣ Basic Usage

a) Show unstaged changes (working directory vs index):
git diff


Shows what has been modified but not yet staged for commit.

Example output:

diff --git a/file1.js b/file1.js
index e69de29..b6fc4c5 100644
--- a/file1.js
+++ b/file1.js
@@ -0,0 +1,3 @@
+console.log("Hello World");
+console.log("Git Diff Example");

b) Show staged changes (index vs last commit):
git diff --cached


--cached shows changes you’ve staged using git add.

Equivalent to: git diff --staged

c) Compare two commits:
git diff <commit1> <commit2>


Example:

git diff abc123 def456


Shows line-by-line differences between these two commits.

d) Compare branches:
git diff main feature-branch


Shows all changes between two branches.

e) Compare specific file:
git diff HEAD file1.js


Shows changes in file1.js compared to last commit.

🔹 3️⃣ Useful Options
| Option                  | Purpose                      | Example                  |
| ----------------------- | ---------------------------- | ------------------------ |
| `--cached` / `--staged` | Show staged changes          | `git diff --cached`      |
| `--name-only`           | Show only file names changed | `git diff --name-only`   |
| `--name-status`         | Show file + change type      | `git diff --name-status` |
| `--color-words`         | Highlight changes in words   | `git diff --color-words` |
| `<commit1> <commit2>`   | Compare two commits          | `git diff abc123 def456` |



🔹 4️⃣ Difference Between git diff and git show


| Command           | Purpose                                                      |
| ----------------- | ------------------------------------------------------------ |
| `git diff`        | Show **uncommitted changes** or compare **commits/branches** |
| `git show <hash>` | Show **one specific commit** + diff                          |
