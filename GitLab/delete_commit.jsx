You want to delete a Git commit. How you do it depends on whether the commit is local only or already pushed to a remote.

✅ 1. Delete the most recent commit (local only)
git reset --hard HEAD~1


HEAD~1 → one commit back

--hard → discards changes in working directory and index

This removes the last commit completely

✅ 2. Delete multiple recent commits
git reset --hard HEAD~3


Deletes the last 3 commits

Everything in those commits is gone locally

✅ 3. Delete a specific commit in the middle (interactive rebase)

Start interactive rebase:

git rebase -i <commit-hash>^


Example: to delete commit 1276271:

git rebase -i 1276271^


An editor opens with a list of commits:

pick 1276271 mynewnode
pick ff6a2e2 lop
pick 2c1d1e1 nwnode
...


Change pick to drop (or d) for the commit you want to remove:

drop 1276271 mynewnode
pick ff6a2e2 lop
pick 2c1d1e1 nwnode


Save and close the editor → Git deletes that commit.

✅ 4. Push changes after deleting commits

If commits were already pushed, you need force push:

git push origin main --force


⚠️ Warning: Force push can overwrite history for others. Only do this if you’re sure.

🔹 Summary