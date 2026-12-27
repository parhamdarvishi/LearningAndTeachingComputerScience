---
title: Everyday Git Commands
chapter: 10
section: Reference
tags: [git, github, learning-notes]
language: en
---

# Everyday Git Commands

> [!abstract] Chapter 10 · Reference
> Keep frequently used Git commands and a typical feature Branch workflow in one quick-reference page.


Use this page as a quick reference. If a command is unfamiliar, return to the note that explains it.

## Setup

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git init
git clone <url>
```

## Inspect, Stage, and Commit

```bash
git status
git status --short
git add <file>
git add .
git restore --staged <file>
git diff
git diff --staged
git commit -m "feat: add feature"
git log --oneline --graph --all
```

## Branching and integration

```bash
git branch
git branch -a
git switch -c <branch>
git switch <branch>
git merge <branch>
git merge --abort
git rebase <branch>
git branch -d <branch>
```

## Remote repositories

```bash
git remote -v
git remote add origin <url>
git fetch origin
git pull
git push -u origin <branch>
```

## Undo and Stash

```bash
git restore <file>
git revert <commit>
git stash
git stash list
git stash pop
```

`git restore <file>` discards local file changes; use it carefully. `git revert` creates a new Commit that reverses an earlier one and is usually safer for shared history. `git reset --hard` can discard local work; do not run it until you understand its effects.

## Tags and diagnostics

```bash
git tag
git tag -a v1.0.0 -m "Release 1.0.0"
git push origin v1.0.0
git show <commit>
git branch -vv
pwd
ls -la
```

## A typical feature workflow

```bash
git switch main
git pull
git switch -c feature/my-feature

# edit files
git status
git add .
git diff --staged
git commit -m "feat: add my feature"
git push -u origin feature/my-feature
```

After pushing, open a Pull Request on GitHub so the change can be reviewed and merged into its destination Branch.

> [!tip] Key takeaway
> Use this page as a command lookup; return to the relevant chapter when you need the reasoning behind a command.

> [!warning] Watch out
> `git reset --hard` can discard local work. Confirm the repository state and intended effect before running it.

---


> [!success] Chapter recap
> Keep frequently used Git commands and a typical feature Branch workflow in one quick-reference page.

[[09 - Visual Studio and Git GUI|Prev]] · [[00 - Index|Index]] · **Next:** —
