Meaning


git bisect literally means "divide in two" (like bisecting a line) — Git repeatedly splits the range of commits in half to quickly locate the bad commit.


You provide Git with:


A “good” commit (where the code worked correctly)


A “bad” commit (where the bug is present)




Git automatically checks out commits in the middle, and you test them to see if the bug exists.


This continues until Git finds the exact commit that introduced the bug.



How It Works (Step by Step)


Start bisecting:


git bisect start



Mark the current (bad) commit:


git bisect bad



Mark a known good commit:


git bisect good <good_commit_hash>



Git checks out a commit in the middle. You test it:


If it has the bug:
git bisect bad



If it doesn’t have the bug:
git bisect good





Repeat testing as Git directs, until it finds the exact commit causing the issue.


Finish bisecting:


git bisect reset

This returns you to your original branch.

Example Scenario


Bug appears in main.


Last known working commit: a1b2c3d


Current commit: f6g7h8i


Run:


git bisect start
git bisect bad
git bisect good a1b2c3d

Git will checkout a commit halfway between the two. You test it, mark good/bad, and Git will narrow it down.
Result: You save time by testing ~log₂(n) commits instead of every single commit.

💡 Pro tip: You can also use git bisect run <script> to automate testing if the bug can be detected by a script. This is super handy for large repos.

If you want, I can also draw a small diagram showing how Git bisect narrows down the commits—it makes it visually very easy to understand.
Do you want me to do that?



Commits timeline (old → new):

[a]---[b]---[c]---[d]---[e]---[f]---[g]
Good ^                       Bad ^

Step 1: You tell Git:
        git bisect start
        git bisect bad (g)
        git bisect good (a)

Step 2: Git picks the middle commit to test (d):

[a]---[b]---[c]---[d]---[e]---[f]---[g]
                     ^
                 Testing (d)

- If d is bad → mark git bisect bad  
- If d is good → mark git bisect good

Step 3: Git picks the midpoint of remaining commits:

[a]---[b]---[c]---[d]---[e]---[f]---[g]
                               ^
                           Testing (f)

Repeat marking good/bad → Git will eventually narrow down to **exact commit** (e.g., `e`) that introduced the bug.
