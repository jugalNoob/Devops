git grep is a Git command used to search
 for text patterns in your Git repository—essentially a “Git-aware version” of the Linux grep command.

It’s much faster and smarter than regular grep because it only searches tracked files in your repository and can work across commits, branches, or the entire history.

Meaning

git → your Git repository

grep → search for a pattern

Together → search code efficiently in the repo.

Basic Usage

Search for a string in the current branch:

git grep "functionName"


Output shows file name + line containing the match.

Search in a specific file:

git grep "functionName" src/app.js


Search in a specific branch:

git grep "functionName" main


Search in a previous commit:

git grep "functionName" a1b2c3d4


Search with regular expressions:

git grep -E "function|const"

Example

Suppose your repo has:

src/app.js       → contains function initApp()
src/utils.js     → contains function initUtils()


Command:

git grep "init"


Output:

src/app.js:5:function initApp() {
src/utils.js:2:function initUtils() {


✅ Shows exact file and line where the text appears.

Why Use git grep?

Faster than regular grep because it ignores untracked files.

Can search across branches and commits.

Useful in large projects to find where a function, variable, or class is used.