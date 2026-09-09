⚠️ Important

git stash drop cannot restore code

Only git stash pop or git stash apply restores code

If you already dropped it, the stash is gone forever (unless you have a backup commit).

🔹 Summary

Want to see code changes again? Use git stash pop before dropping.

Dropped stash = lost changes.

Workflow:

git stash          # save changes
git stash list     # check stashes
git stash pop      # restore changes and delete stash
# OR
git stash apply    # restore changes without deleting stash
git stash drop     # only delete when you no longer need it