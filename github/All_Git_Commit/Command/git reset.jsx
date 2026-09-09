| Command   | Commit C | Staging   | Your files |
| --------- | -------- | --------- | ---------- |
| `--soft`  | removed  | ✅ kept    | ✅ kept     |
| `--mixed` | removed  | ❌ removed | ✅ kept     |
| `--hard`  | removed  | ❌ removed | ❌ removed  |


Remember this
--soft
"Remove commit, keep everything staged"


--mixed
"Remove commit, keep code but unstaged"


--hard
"Remove commit AND remove code changes"

For your current learning, master 
--soft and --mixed first. Understand 
--hard carefully before using it.


1. git reset --soft

Moves the commit back, but keeps your changes staged.

Example:

git log --oneline

You have:

A -- B -- C   ← HEAD

You realize commit C was a mistake.

git reset --soft HEAD~1

Now:

A -- B   ← HEAD

But the changes from C are still staged.

So:

git status

will show changes ready to commit.

Why use it?

When you want to undo the last commit but keep everything ready to commit again.

For example, you accidentally wrote:

git commit -m "test"

But you actually want:

git commit -m "Add user authentication"

Use:

git reset --soft HEAD~1
git commit -m "Add user authentication"
2. git reset --mixed

This is the default reset.

git reset HEAD~1

is the same as:

git reset --mixed HEAD~1

It:

removes the commit
removes changes from staging
keeps your actual code changes

Example:

A -- B -- C
         ↑
       HEAD

Run:

git reset --mixed HEAD~1

Now:

A -- B
     ↑
    HEAD

Your code from C is still in your files, but it is unstaged.

So:

git diff

will show those changes.

Why use it?

When you want to:

Undo a commit, but review/change the files before committing again.

3. git reset --hard

This is the dangerous one ⚠️.

It removes the commit and your local changes.

git reset --hard HEAD~1

Example:

A -- B -- C
         ↑
        HEAD

After:

git reset --hard HEAD~1

you get:

A -- B
     ↑
    HEAD

And the changes from C are removed from your working files too.

Why use it?

When you are 100% sure you don't want the changes.

For example:

# I made lots of bad changes
git reset --hard HEAD

This removes unstaged/staged changes and returns your files to the current commit.

⚠️ Be careful with:

git reset --hard

because you can lose work.

Easy comparison

Suppose you have:

A -- B -- C
         ↑
        HEAD

You run:

git reset HEAD~1