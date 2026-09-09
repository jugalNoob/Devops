3️⃣ See full file history (VERY USEFUL)

git log -p simple/app.html


or

git log --follow -p simple/app.html


✔ Shows:

Add

Revert

Re-apply
all in sequence

🔹 Git Log Cheat Sheet
1️⃣ git log --stat

Purpose: Shows commits with files changed, insertions, and deletions.

git log --stat


Example Output:

commit abc123
Author: Jugal Sharma <jugal@example.com>
Date:   Tue Dec 23 2025

    Add login feature

 file1.js | 10 +++++-----
 file2.txt |  3 ++-
 2 files changed, 8 insertions(+), 5 deletions(-)

2️⃣ git log --oneline

Purpose: Shows each commit in a single line (short hash + commit message)

git log --oneline


Example Output:

abc123 Add login feature
def456 Fix bug in signup
ghi789 Initial commit


✅ Great for quick history overview.

3️⃣ git log --graph

Purpose: Shows commit history as a visual graph, helpful for branches and merges.

git log --graph --oneline --all


Example Output:

* abc123 Add login feature
* def456 Fix bug in signup
| * ghi789 New feature branch
|/
* jkl012 Initial commit


* → commit

| → branch lines

4️⃣ git log -p or --patch

Purpose: Shows full diff of changes for each commit.

git log -p


Output Example:

commit abc123
Author: Jugal Sharma
Date: ...

+ console.log("Hello World");
- console.log("Hi World");


Shows exact lines added/removed.

5️⃣ git log --author="name"

Purpose: Filter commits by author.

git log --author="Jugal Sharma"


Only shows commits made by Jugal Sharma.

6️⃣ git log --since / --until

Purpose: Filter commits by date.

git log --since="2025-12-01" --until="2025-12-20"


Shows commits between two dates

Other examples:

git log --since="2 weeks ago"
git log --since="yesterday"

7️⃣ git log --pretty=format:"..."

Purpose: Customize output format.

git log --pretty=format:"%h - %an, %ar : %s"


Example Output:

abc123 - Jugal Sharma, 2 hours ago : Add login feature
def456 - Jugal Sharma, 1 day ago : Fix bug in signup


%h → short hash

%an → author name

%ar → relative date

%s → commit message

8️⃣ Combine Options
git log --graph --oneline --decorate --all


--decorate → show branch/tag names

--all → show all branches

9️⃣ Summary Table


| Option                              | Purpose                              |
| ----------------------------------- | ------------------------------------ |
| `--stat`                            | Files changed + insertions/deletions |
| `--oneline`                         | One line per commit                  |
| `--graph`                           | Graphical branch view                |
| `-p` / `--patch`                    | Full diff for each commit            |
| `--author="name"`                   | Filter by author                     |
| `--since="date"` / `--until="date"` | Filter by date                       |
| `--pretty=format:"..."`             | Customize commit output              |
| `--decorate`                        | Show branch and tag names            |
| `--all`                             | Show all branches                   



:::::::::::::::::::::::::::::::::::::::::::::::

🔹 1️⃣ git log --stat

Purpose:

Gives a summary of file changes per commit

Shows which files were modified, and how many lines were added or deleted

Does not show actual content changes

Example:

git log --stat


Output:

commit abc123
Author: Jugal Sharma
Date:   Tue Dec 23 2025

    Add login feature

 file1.js | 10 +++++-----
 file2.txt |  3 ++-
 2 files changed, 8 insertions(+), 5 deletions(-)


✅ Use --stat when you want a quick overview of changes per commit.

🔹 2️⃣ git log -p or --patch

Purpose:

Shows full diffs of each commit

Displays exact lines added (+) and removed (-)

Useful for code review or debugging

Example:

git log -p


Output:

commit abc123
Author: Jugal Sharma
Date:   Tue Dec 23 2025

+ console.log("Login feature added");
- console.log("Old login code");


✅ Use -p when you want full content changes, not just summary.

🔹 3️⃣ Side-by-Side Comparison



| Feature                             | `--stat`       | `-p` / `--patch`            |
| ----------------------------------- | -------------- | --------------------------- |
| Shows commit history                | ✅              | ✅                           |
| Shows files changed                 | ✅              | ✅                           |
| Shows number of lines added/removed | ✅              | ✅ (with detail)             |
| Shows exact code changes            | ❌              | ✅                           |
| Use case                            | Quick overview | Detailed review / debugging |


Q what is --Decorate Important  Vs Git Log?

🔹 1️⃣ git log vs git log --decorate
Regular git log
git log


Shows commit history

Includes:

Commit hash

Author

Date

Commit message

No branch or tag names shown



🔹 2️⃣ Combine with Other Options

Decorate + Graph + Oneline → visualize branches and commits in one line:

git log --oneline --graph --decorate


Example Output:

* abc123 (HEAD -> main, origin/main) Add login feature
* def456 Fix signup bug
* ghi789 Initial commit


* → commits

Lines and indentation → branch/merge structure

4️⃣ Interview Tip

--decorate is mostly visual, helps identify which commit points to which branch or tag

Very useful when working with multiple branches, merges, or releases