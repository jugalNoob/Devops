✅ Git mistakes & recovery questions
Yes! git show works primarily with a commit hash, because it’s
 designed to display the details of a specific commit. Let 
 me explain clearly.


🔹 1️⃣ git show Overview

Purpose: Show full details of a specific commit

Includes:

Commit hash

Author

Date

Commit message

Code changes (diff)

🔹 2️⃣ Basic Usage
git show <commit-hash>


Example:

git show abc123


Output:

commit abc123
Author: Jugal Sharma <jugal@example.com>
Date:   Tue Dec 23 2025

    Add login feature

diff --git a/file1.js b/file1.js
index e69de29..b6fc4c5 100644
--- a/file1.js
+++ b/file1.js
@@ -0,0 +1,10 @@
+function login(user, pass) {
+    if(user === 'admin') {
+        console.log('Login successful');
+    } else {
+        console.log('Login failed');
+    }
+}


Shows exact changes made in that commit

diff section shows lines added (+) or removed (-)

🔹 3️⃣ Useful Options with git show


| Option                  | Purpose                                                    | Example                                       |
| ----------------------- | ---------------------------------------------------------- | --------------------------------------------- |
| `--name-only`           | Show **only the files changed**                            | `git show --name-only abc123`                 |
| `--name-status`         | Show **files + type of change (added, modified, deleted)** | `git show --name-status abc123`               |
| `--stat`                | Show **summary of changes per file**                       | `git show --stat abc123`                      |
| `-p` / `--patch`        | Show **full diff** (default behavior)                      | `git show -p abc123`                          |
| `--pretty=format:"..."` | Customize commit info                                      | `git show --pretty=format:"%h %an %s" abc123` |



🔹 4️⃣ Show the Latest Commit
git show


Without a commit hash, Git shows the most recent commit on the current branch

🔹 5️⃣ Example: Combine Options
git show --stat --pretty=format:"%h %an %ar %s"


Shows commit hash, author, relative date, message

Includes file change summary

🔹 6️⃣ Quick Comparison

| Command                  | Shows                                   |
| ------------------------ | --------------------------------------- |
| `git log`                | History of commits                      |
| `git log -p`             | History + diff of all commits           |
| `git show <hash>`        | **Details + diff of a single commit**   |
| `git show --stat <hash>` | Summary of files changed for one commit |

