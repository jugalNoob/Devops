3️⃣ Cherry-Pick

Cherry-pick copies a specific commit from another branch.

Example:

main
A---B---C

feature
      D---E


If you want only commit E, run:

git cherry-pick <commit-hash>


Result:

main
A---B---C---E'

✔ Pros

Copy only one commit

Useful for hotfixes

❌ Cons

Can duplicate commits