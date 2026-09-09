🔥 Real GitHub Interview Scenarios (With Pro Answers)
🔹 Scenario 1: Broken main Branch

Q:
Someone merged a PR and production is broken. What do you do?

Best Answer:

Identify last stable commit

Revert the bad commit (don’t reset)

Create hotfix branch

Add test

Redeploy

Why revert?
Because history is shared.

👉 Interview line:

“Never rewrite history on production branches.”

🔹 Scenario 2: PR Has 20 Commits

Q:
A PR has many small commits. What do you do before merging?

Answer:

Use Squash Merge

Keep commit history clean

Why?
Each commit doesn’t matter after merge.

🔹 Scenario 3: Merge Conflict in PR

Q:
Two PRs modify the same file. How do you resolve?

Answer:

Pull latest main

Rebase feature branch

Resolve conflict locally

Push updated branch

Interview Tip:
Explain conflict resolution, not commands.

🔹 Scenario 4: Accidentally Pushed Secrets

Q:
API key pushed to GitHub. What now?

Correct Answer:

Revoke key immediately

Remove from code

Add .gitignore

Rotate credentials

(Optional) rewrite history if required

🚨 Important:
Deleting commit is not enough — Git keeps history.

🔹 Scenario 5: Force Push by Teammate

Q:
Someone force-pushed to main. What do you do?

Answer:

Stop team activity

Find last good commit

Restore branch

Enable branch protection

Remove force-push permission

Interview line:

“Main branch must be protected.”

🔹 Scenario 6: Feature Not Ready but Urgent Release

Q:
Feature branch incomplete, but release is urgent.

Answer Options:

Disable feature using feature flag

Revert feature commit

Cherry-pick only required commits

Best Practice:
Feature flags > reverting

🔹 Scenario 7: PR Passes Review but Fails CI

Q:
Code is approved but CI fails. Merge or not?

Correct Answer:
❌ Do NOT merge
✔ Fix pipeline first

Reason:
CI ensures quality gate.

🔹 Scenario 8: Large Binary Files in Repo

Q:
Repo size is huge due to binaries. Solution?

Answer:

Use Git LFS

Or move binaries to cloud storage

Interview line:

“Git is for code, not assets.”

🔹 Scenario 9: Hotfix vs Feature Deployment

Q:
Production bug but features are in progress.

Answer:

Create hotfix from main

Fix bug

Merge back to main & develop

Why?
Avoid mixing unstable features.

🔹 Scenario 10: Multiple Developers Editing Same File

Q:
Conflicts happen often. How do you reduce?

Answer:

Smaller PRs

Clear ownership

Modular code

Frequent pulls

🔹 Scenario 11: Reviewer Requests Changes

Q:
PR review requests changes. What do you do?

Answer:

Update same branch

Push new commits

Reply to comments

❌ Do NOT open new PR

🔹 Scenario 12: You Need Only One Commit from PR

Q:
How do you merge only one commit?

Answer:

Use cherry-pick

git cherry-pick <commit-hash>

🔹 Scenario 13: PR From Forked Repo

Q:
How do you review safely?

Answer:

Run CI in sandbox

Avoid secrets

Review code carefully

🔹 Scenario 14: CI Works Locally but Fails on GitHub

Q:
What do you check?

Answer:

Node version mismatch

Env variables missing

OS differences

Cache issues

🔹 Scenario 15 (⭐ Favorite Interview Question)

Q:
How do you ensure code quality on GitHub?

Answer:

Branch protection

Mandatory reviews

CI checks

Linting

Small PRs

🔥 One-Line Pro Interview Answers

“Revert, don’t reset shared branches”

“CI is a quality gate”

“Feature flags over rollback”

“Protect main branch”

“Small PRs reduce conflicts”

If you want next:


:::::::::::::::::::: Nextlevel 
:::::::::::::::::::::::::::::::::::::::::::::


🔥 HARD Git Internals – Real Interview Scenarios
🔹 Scenario 1: How Git Stores Data Internally?

Q:
Does Git store diffs or full files?

Correct Answer:
Git stores snapshots, not diffs.

Internals:

Each commit points to a tree

Tree points to blobs

Blobs store file content

Identical files reuse same blob

👉 Interview line:

“Git is a content-addressable filesystem.”

🔹 Scenario 2: What Exactly Is a Commit Object?

Q:
What’s inside a commit?

Answer:

Tree hash (snapshot)

Parent commit hash

Author + committer

Message

Simple:
Commit = metadata + pointer to snapshot

🔹 Scenario 3: Why Are Commits Immutable?

Q:
Why can’t we edit a commit?

Answer:
Commit hash is generated from:

Content

Parent hash

Changing anything → new hash → new commit

🔹 Scenario 4: What Happens During git add?

Q:
What does git add really do?

Answer:

Creates blob objects

Stores them in object database

Updates index (staging area)

Simple:
git add prepares snapshot pieces

🔹 Scenario 5: Difference Between Index and Working Tree

| Working Tree      | Index            |
| ----------------- | ---------------- |
| Actual files      | Planned snapshot |
| Editable          | Read-only        |
| Untracked allowed | Only staged      |



👉 Interviewers love this one.

🔹 Scenario 6: What Happens During git commit?

Answer:

Reads index

Creates tree

Creates commit object

Moves branch pointer

Important:
Branch = pointer, not container

🔹 Scenario 7: How Branches Actually Work?

Q:
What is a branch internally?

Answer:
Just a pointer to a commit.

main → commitA → commitB → commitC

🔹 Scenario 8: What Is HEAD Really?

Answer:
HEAD is a pointer to a pointer.

HEAD → branch → commit

Detached HEAD → HEAD → commit

🔹 Scenario 9: Rebase Internals

Q:
What does rebase do internally?

Answer:

Copies commits

Replays them on new base

Generates new hashes

Key:
Old commits still exist (until GC)

🔹 Scenario 10: Merge Internals

Q:
How does Git merge?

Answer:

Uses 3-way merge

Base + Branch A + Branch B

Creates merge commit

🔹 Scenario 11: Fast-Forward vs Non-FF Merge

| Fast-forward    | Non-FF         |
| --------------- | -------------- |
| Moves pointer   | Creates commit |
| Linear          | Branch history |
| No merge commit | Merge commit   |



🔹 Scenario 12: Why Force Push Is Dangerous?

Answer:

Moves branch pointer backward

Orphans commits

Breaks teammate history

Internals:
Remote branch pointer is rewritten

🔹 Scenario 13: Recover Lost Commits

Q:
Someone deleted commits. Can you recover?

Answer:
Yes, using:

git reflog


Why it works:
Git keeps reference logs locally

🔹 Scenario 14: What Is Garbage Collection?

Q:
Does Git delete old commits?

Answer:
Yes, but only when:

Commits are unreachable

GC runs

Default:
~30–90 days safe window

🔹 Scenario 15: Shallow Clone Internals

Q:
What is shallow clone?

Answer:
Clone with limited history.

git clone --depth=1


Tradeoff:
Faster clone ❌ No full history

🔹 Scenario 16: How Git Detects File Renames?

Answer:
Git does content similarity detection, not filename tracking.

👉 Important trick question.

🔹 Scenario 17: Pack Files

Q:
Why does Git use packfiles?

Answer:

Compress objects

Save space

Improve performance

🔹 Scenario 18: Why SHA-1 / SHA-256?

Answer:
Ensures:

Integrity

Uniqueness

Tamper detection

🔹 Scenario 19: Can Two Different Files Have Same Hash?

Answer:
Theoretically yes
Practically impossible

🔹 Scenario 20 (⭐ Killer Question)

Q:
If branches are just pointers, how does Git show history?

Answer:
By walking commit graphs using parent references.

🔥 One-Line Staff-Level Answers

“Branches are movable pointers”

“Rebase copies commits”

“Git is a snapshot-based DAG”

“HEAD is a pointer to a pointer”

“Lost commits are recoverable via reflog”

If you want next: