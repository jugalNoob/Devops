| Goal          | Command                               |
| ------------- | ------------------------------------- |
| List stashes  | `git stash list`                      |
| See files     | `git stash show stash@{0}`            |
| See code      | `git stash show -p stash@{0}`         |
| One file only | `git stash show -p stash@{0} -- file` |


🚀 What is Git Stash? (Simple + Advanced Explanation)
✔ Simple Explanation

Git stash temporarily saves your uncommitted changes so you can switch branches without losing your work.

✔ Example:

You are working on feature/login, files are half done.
Your manager says:

“Switch to main and fix a bug!”

But you cannot commit incomplete code.

So you run:

git stash


Your changes are saved aside and your working directory becomes clean.



🔥 Why Stash Is Used? (Great for Interview)

| Reason                              | Meaning                           |
| ----------------------------------- | --------------------------------- |
| Switch branches safely              | No need to commit unfinished code |
| Keep temporary/experimental changes | Without dirty commits             |
| Store multiple change sets          | Each stash = separate slot        |
| Apply later on any branch           | Fully portable changes            |


🎯 Core Idea:

Stash = Temporary backup of working directory + staged changes

🧠 What Stash Stores?

Modified files

Staged files

Untracked files (optional)

Ignored files (optional)

⭐ ALL IMPORTANT git stash COMMANDS (ADVANCED + CLEAN)
✅ 1. Save changes to stash
git stash


✔ Default stash
✔ Saves tracked files
✔ Working directory becomes clean

✅ 2. Save stash with a message
git stash save "login feature WIP"


OR modern:

git stash push -m "login feature WIP"


✔ Helps identify stashes later

✅ 3. Stash including untracked files
git stash -u


-u = include untracked files

✅ 4. Stash including ignored files
git stash -a


-a = all files (ignored + untracked)

✅ 5. Show stash list
git stash list


Output example:

stash@{0}: WIP on feature/login
stash@{1}: bugfix changes

✅ 6. Apply stash (keep it after applying)
git stash apply stash@{0}


✔ Applies stash
✔ Does NOT delete from stash list

✅ 7. Apply last stash
git stash apply

✅ 8. Drop/delete a stash
git stash drop stash@{0}

✅ 9. Pop stash (apply + delete)
git stash pop


✔ Most commonly used

✅ 10. Create a branch from stash
git stash branch myNewBranch stash@{0}


✔ Makes a new branch with the stashed code applied
✔ Very useful in real projects

✅ 11. Show stash file differences
git stash show


Full diff:

git stash show -p

✅ 12. Clear entire stash
git stash clear


⚠ Deletes ALL stash entries