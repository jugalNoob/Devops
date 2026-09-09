1️⃣ Merge (Most Common)

Merge combines two branches.

Example:

main
  A---B---C
           \
feature     D---E


Command:

git switch main

git merge feature


Result:

main
A---B---C-------F
         \     /
feature    D---E


F = merge commit

✔ Pros

Safe

Keeps full history

❌ Cons

History becomes messy with many merge commits