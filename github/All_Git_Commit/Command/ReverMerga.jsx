🔁 1️⃣ Revert a merge commit
Why merge revert is special?

A merge commit has two parents, so Git needs to know:

Which parent is the “mainline”?

📌 Syntax
git revert -m 1 <merge_commit_hash>

-m 1 means:

Keep parent 1

Undo changes introduced by the merged branch

📊 Example
History
A---B---C------M   (main)
         \    /
          D--E    (feature)


M = merge commit

parent 1 → main

parent 2 → feature

Revert merge:
git revert -m 1 M


✔ Keeps main
✔ Removes feature changes
✔ Creates new commit

🧠 Which -m number?

| Option | Meaning             |
| ------ | ------------------- |
| `-m 1` | Keep main branch    |
| `-m 2` | Keep feature branch |




👉 99% of the time:

git revert -m 1

🎯 Interview line

“Merge commits have multiple parents, so we use -m to specify which parent to keep while reverting.”

🔁 2️⃣ Revert a range of commits
When?

Multiple bad commits pushed to main

Need to undo them safely

📌 Syntax (most important)
git revert OLDEST_HASH..NEWEST_HASH


⚠️ Oldest commit is NOT included
Newest is included

📊 Example
History
A---B---C---D---E   (main)


Revert C, D, E:

git revert B..E


✔ Creates 3 new revert commits
✔ History preserved

🧠 If you want a single revert commit
git revert B..E --no-commit
git commit -m "Revert C to E"

⚠️ Common Mistake

❌ This won’t revert C:

git revert C..E


✔ Correct:

git revert B..E

🆚 Revert vs Reset (Quick Compare)


| Feature          | revert | reset |
| ---------------- | ------ | ----- |
| Safe for main    | ✅      | ❌     |
| History kept     | ✅      | ❌     |
| New commit       | ✅      | ❌     |
| Needs force push | ❌      | ✅     |
