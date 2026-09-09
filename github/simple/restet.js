I want to change COMMIT/HISTORY
        ↓
     reset

I want to change FILE
        ↓
     restore

     2 . 


So if you want to change only the latest commit, use:

git reset --soft HEAD~1

If you want to combine/change the latest 2 commits, use:

git reset --soft HEAD~2

If you want to combine/change the latest 3 commits, use:

git reset --soft HEAD~3

Your first commit was not changed. It remains:

e0b697a first

You simply took the changes from resetmode + neew and created a new commit called firstchnage.



// git reset --soft HEAD~# 

b75601a reset   ← HEAD (commit 3)
b155c44 thired  ← commit 2
e0b697a first   ← commit 1


HEAD       = reset
HEAD~1     = thired
HEAD~2     = first



Simple rule

If you want to change:

last/current commit → HEAD~1
last 2 commits → HEAD~2
last 3 commits → HEAD~3



HEAD~0 = neew
HEAD~1 = resetmode
HEAD~2 = first