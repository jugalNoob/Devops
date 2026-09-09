4️⃣ Fast Forward Merge

If there are no new commits in main, Git simply moves the pointer.

Before:

main
A---B

feature
     C---D


Command:

git merge feature


After:

A---B---C---D
           ↑
         main


No merge commit created.

5️⃣ Squash Merge

Combines all commits into one commit.

git merge --squash feature


Before:

feature
D---E---F


After:

main
A---B---C---X


X = one combined commit.

🔹 Comparison