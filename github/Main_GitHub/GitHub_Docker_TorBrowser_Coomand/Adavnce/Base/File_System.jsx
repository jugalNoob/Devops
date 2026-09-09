✅ Correct Command

If you want to rename the folder or file → you need git mv
If you want to remove files → you need git rm

You said: "update folder name" → So you want rename, not remove.

🔥 To Rename a Folder or File in Git

Use:

git mv oldname newname

⭐ Example 1: Rename a file
git mv simple/code.js js.js


Meaning:

simple/code.js → old name

js.js → new name

⭐ Example 2: Rename a folder
git mv simple newSimple

⭐ Example 3: Move file to another folder + rename
git mv simple/code.js src/newCode.js





📁 GIT FILE SYSTEM COMMANDS
✅ 1. git ls-tree <branch> — List files in a Git branch

Your command:

git ls-tree scr


Correct usage:

git ls-tree -r <branchName>


Example:

git ls-tree -r main


This shows:

✔ All files in that branch
✔ Folder structure
✔ File modes + object hashes

-r = recursive (lists all subfolders)

✅ 2. git rm pageYOffset.py — Remove file from Git

Your command is correct:

git rm pageYOffset.py


This does:

✔ Deletes file from working directory
✔ Stages deletion for next commit

Then commit:

git commit -m "Remove pageYOffset.py"

✅ 3. git rm py.py jsx.py — Remove multiple files

git rm simple/jugal.txt


Your line:
Git rem py.py jsx.py //updateing fikle

Correct version:

git rm py.py jsx.py


✔ Removes multiple files in a single command

Also commit:

git commit -m "Removed py.py and jsx.py"

⭐ Extra Useful Git File System Commands
✔ Delete a file only from Git but keep locally

(very important in interviews)

git rm --cached file.txt


This removes the file from Git but keeps it on your disk.
Used for .env, node_modules, etc.

✔ Rename a file
git mv oldName.js newName.js


Git automatically stages rename.

✔ Show file history
git log -- file.txt

✔ Checkout file from another branch
git checkout main -- index.js

✔ Restore file before commit (Git 2.23+)
git restore filename

⭐ Ready-to-copy cheat sheet
git ls-tree -r branchName     # list files in branch
git rm file                   # remove file
git rm file1 file2            # remove multiple files
git rm --cached file          # remove from git, keep local
git mv old new                # rename file
git restore file              # undo changes
git log -- file               # show history of a file
git checkout branch -- file   # bring file from branch


If you want, I can also provide:

🔥 Git File System ASCII Diagram
🔥 Git File Operation Flow (remove → stage → commit → push)
🔥 Real-time examples for interviews