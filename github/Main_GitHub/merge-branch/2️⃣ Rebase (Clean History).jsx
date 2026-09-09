2️⃣ Rebase (Clean History)

Rebase moves commits to another base branch.

Example:

Before:

main
A---B---C

feature
      D---E


Command:

git switch feature
git rebase main


After:

main
A---B---C

feature
          D'---E'


Now merge:

git switch main
git merge feature


Result (clean history):

A---B---C---D'---E'

✔ Pros

Clean linear history

Preferred in many companies

❌ Cons

Rewrites history