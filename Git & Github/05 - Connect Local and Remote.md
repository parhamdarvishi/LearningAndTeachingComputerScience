---
title: Connect Local and Remote Repositories
chapter: 5
section: Remote Workflow
tags: [git, github, learning-notes]
language: en
---

# Connect Local and Remote Repositories

> [!abstract] Chapter 05 · Remote Workflow
> Connect a local repository to GitHub and understand Clone, Fetch, Pull, and Push.


There are two common ways to start a project. The right next step depends on which one you chose.

## Path A: You created the repository on GitHub first

If the GitHub repository already exists and contains a README, the easiest approach is to clone it:

```bash
git clone https://github.com/USERNAME/HelloFile.git
cd HelloFile
```

`clone` downloads the files and history and normally configures a remote named `origin`. You can now edit, stage, commit, and push.

## Path B: You created the local repository first

Suppose you already ran `git init` and made your first local Commit. Create a new, empty repository on GitHub. Leave README, `.gitignore`, and License unchecked during this step.

Inside your local project folder, run:

```bash
git remote add origin https://github.com/USERNAME/HelloFile.git
git remote -v
git branch -M main
git push -u origin main
```

- `remote add` saves the remote URL under the name `origin`.
- `remote -v` displays the fetch and push URLs.
- `branch -M main` renames the current Branch to `main`.
- `push -u` uploads local Commits and sets the upstream tracking relationship.

After that, a simple `git push` is usually enough.

## Do not confuse Fetch, Pull, and Push

Imagine a teammate has added a Commit on GitHub:

- `git fetch` downloads remote information and Commits but does not merge them into your current Branch.
- `git pull` fetches and integrates remote changes (normally Fetch followed by Merge).
- `git push` sends your local Commits to the remote repository.

```bash
git fetch origin
git pull
git push
```

## What if both sides already have Commits?

If you created a README on GitHub and also made an independent local Commit, the two sides may have separate histories. A normal Push can be rejected. For beginners, the cleanest approach is to choose one of the two paths above from the start. Combining unrelated histories requires care; do not run `--allow-unrelated-histories` without understanding the result.

**Next:** now that the project exists locally and remotely, we can work on separate Branches without overwriting each other's work.

> [!tip] Key takeaway
> Fetch downloads remote history without integrating it into the current Branch; Pull fetches and integrates changes.

> [!warning] Watch out
> Avoid combining unrelated local and remote histories with `--allow-unrelated-histories` unless you understand the consequences.

---


> [!success] Chapter recap
> Connect a local repository to GitHub and understand Clone, Fetch, Pull, and Push.

[[04 - Create a GitHub Account and Repository|Prev]] · [[00 - Index|Index]] · [[06 - Branches and Merge|Next]]
