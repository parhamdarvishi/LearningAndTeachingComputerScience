---
title: Git in Visual Studio and GUI Clients
chapter: 9
section: Daily Tools
tags: [git, github, learning-notes]
language: en
---

# Git in Visual Studio and GUI Clients

> [!abstract] Chapter 09 · Daily Tools
> Use Visual Studio and Git GUI clients for common operations while keeping the underlying Git concepts clear.


We have learned the commands in Git Bash. If your C# project is open in Visual Studio, you can also perform many everyday Git tasks without leaving the IDE.

## Useful Visual Studio windows

- **Git Changes:** inspect changes, Stage files, and Commit.
- **Git Repository:** view Branches, history, and Remotes.
- **Git > Manage Branches:** create and manage Branches.
- **Git > Clone Repository:** clone a remote repository.

Menu names and locations can vary slightly by Visual Studio version.

## Common command equivalents

| Git Bash | Visual Studio |
|---|---|
| `git status` | Git Changes |
| `git add file` | Stage |
| `git restore --staged file` | Unstage |
| `git commit` | Commit Staged |
| `git switch -c name` | New Branch |
| `git pull` | Pull |
| `git push` | Push |
| `git log` | Git Repository / History |

To Commit, inspect the changes in Git Changes, Stage the intended files, write a clear message, and Commit. If a Remote is configured, Push when you are ready to share the Commit.

## What are GitKraken and Sourcetree?

They are **Git GUI clients**: graphical applications for viewing Branches and Commits and running Git operations. GitKraken and Sourcetree are not Git itself, and you do not need them to use Git.

- [GitKraken](https://www.gitkraken.com/)
- [Sourcetree](https://www.sourcetreeapp.com/)

In this learning path, Git Bash is the primary tool and Visual Studio is the companion environment. Once you understand the commands, any GUI client becomes easier to use.

**Remember:** a graphical conflict editor does not decide which business logic is correct. You still need to understand and test the final code.

> [!tip] Key takeaway
> A GUI is an interface to Git operations; it does not replace understanding Branches, staging, or Merge Conflicts.

> [!warning] Watch out
> Do not accept a conflict resolution mechanically. Review the resulting code and run the relevant tests.

---


> [!success] Chapter recap
> Use Visual Studio and Git GUI clients for common operations while keeping the underlying Git concepts clear.

[[08 - Commit Messages and Tags|Prev]] · [[00 - Index|Index]] · [[10 - Everyday Git Commands|Next]]
