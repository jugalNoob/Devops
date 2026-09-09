git clean is a Git command used to remove untracked files and directories from your working directory.

Think of it as a clean-up tool: it gets rid of files that Git isn’t tracking (like build artifacts, temporary files, or logs), so your repo looks “pristine.”

Meaning

Untracked files → files that are in your working directory but not added to Git (git add)

Untracked directories → folders that aren’t tracked

git clean removes them safely (or forcefully, depending on the flags)

Basic Usage

Show what would be removed (dry run):

git clean -n


or

git clean --dry-run


Git lists all untracked files that would be deleted, without actually deleting anything.

Remove untracked files:

git clean -f


-f or --force is required to actually delete files.

Remove untracked directories:

git clean -fd


-d includes directories in addition to files.

Interactive mode (choose files to delete):

git clean -i


Remove ignored files too (like .log, .env):

git clean -fx


-x ignores .gitignore rules and deletes everything untracked, even ignored files.

Example

Suppose your repo has:

src/app.js        → tracked
src/temp.js       → untracked
build/            → untracked directory


Dry run:

git clean -n


Output:

Would remove src/temp.js
Would remove build/


Delete them:

git clean -fd


Result:

src/temp.js and build/ directory are removed.

Key Points

Always do a dry run first to avoid deleting important files.

Doesn’t affect tracked files.

Useful when you want a fresh start, like after a build or test.