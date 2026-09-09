⚙️ 1. git config — Configure Git settings

This command is used to set your name, email, editor, 
and other Git settings.

Example (view config):

git config --list


View global config:

git config --global --list

⚙️ 2. git config -–global user.name "xyz"

Your command:

git confi -g name 'xyz'


Correct version:

git config --global user.name "xyz"


✔ Sets your global Git username
✔ Used for commit author identity

⚙️ 3. git config --global user.email "you@gmail.com"

Your command:

git confi -g email 'you"gamil.com'


Correct version:

git config --global user.email "you@gmail.com"


✔ Sets your global Git email
✔ Must match your GitHub/GitLab email

⭐ Extra Useful Git Config Commands
✔ Check config file
git config --global --edit

✔ Set default editor
git config --global core.editor "code --wait"


For VS Code.

✔ Set default branch name
git config --global init.defaultBranch main

✔ Set colored output
git config --global color.ui auto

⭐ Ready-to-copy Git Config Cheat Sheet
git config --list                       # view all config
git config --global --list              # view global config
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
git config --global core.editor "code --wait"
git config --global init.defaultBranch main
git config --global color.ui auto