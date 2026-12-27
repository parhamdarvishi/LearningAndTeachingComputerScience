---
title: Your First Local Repository
chapter: 3
section: Local Workflow
tags: [git, github, learning-notes]
language: en
---

# Your First Local Repository

> [!abstract] Chapter 03 · Local Workflow
> Create a Local Repository and follow the Working Directory → Staging Area → Commit workflow.


Let's practise with a small example. Imagine you have a folder named `helloFile` containing `hi.txt`. We want Git to manage changes in this folder.

Open Git Bash and enter the folder:

```bash
cd /d/helloFile
```

Now run:

```bash
git init
```

Git creates a hidden `.git` directory. The folder is now a **Local Repository**, so Git can inspect changes inside it. The files are not automatically committed, though.

## The three areas you need to understand

When you edit a file, the change is in the **Working Directory**. `git add` selects the change for the next Commit and puts it in the **Staging Area**. Finally, `git commit` records the staged change in the Local Repository history.

```mermaid
flowchart LR
 W[Working Directory] -->|git add| S[Staging Area]
 S -->|git commit| R[Local Repository]
```

Try the full sequence:

```bash
git status
git add hi.txt
git status
git commit -m "docs: add greeting file"
git log --oneline
```

- `status` tells you which files changed and their current state.
- `add` stages selected changes.
- `commit` creates a point in the project history.
- `log` displays recorded Commits.

To stage all changes in the current folder, use `git add .`. First check `git status` so you do not include files you did not intend to commit.

## Inspect changes

```bash
git diff
git diff --staged
```

The first command shows unstaged changes; the second shows changes ready for the next Commit.

## Files Git should ignore

In .NET projects, folders such as `bin/`, `obj/`, and `.vs/` are usually build output or local IDE data. They normally do not belong in version control. A `.gitignore` file tells Git which untracked files to ignore. We will see how to choose a template while creating a GitHub repository.

**Next:** our repository is local. Let's create a remote home for it on GitHub.

> [!tip] Key takeaway
> A file is not part of a Commit until its changes have been staged and committed.

> [!warning] Watch out
> Review `git diff --staged` before committing to confirm exactly what will enter the project history.

---


> [!success] Chapter recap
> Create a Local Repository and follow the Working Directory → Staging Area → Commit workflow.

[[02 - Git and Installation|Prev]] · [[00 - Index|Index]] · [[04 - Create a GitHub Account and Repository|Next]]
