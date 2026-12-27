---
title: Why Version Control?
chapter: 1
section: Foundations
tags: [git, github, learning-notes]
language: en
---

# Why Version Control?

> [!abstract] Chapter 01 · Foundations
> Understand why version history matters and how Git records changes across local, centralized, and distributed workflows.


Imagine you are building an ASP.NET Core application. Today you change the appointment service, tomorrow you add a feature, and the next day you discover that yesterday's change broke an existing flow. If you only keep the current files, finding the last working version can be difficult.

That is why we use a **Version Control System (VCS)**: a tool that records file changes over time, lets us compare versions, and helps multiple developers work on the same project.

## Three common VCS models

- **Local:** version history is stored on one computer.
- **Centralized:** a central server stores the history and developers connect to it. SVN is a well-known example.
- **Distributed:** each developer has a local repository with history and can perform many operations offline. Git and Mercurial are examples.

```mermaid
flowchart TD
 C[Version Control] --> L[Local]
 C --> S[Centralized: SVN]
 C --> D[Distributed: Git]
```

## So, what is Git?

Git is a free, open-source **Distributed Version Control System**. Linus Torvalds created it in 2005 to support Linux kernel development. Git records project history as Commits and lets us create separate development paths called Branches.

Keep this distinction clear:

- **Git** is the version-control tool. It can work entirely on your computer.
- **GitHub** is a hosting and collaboration service built around Git repositories.

You do not need a GitHub account to use Git.

## Three ways to use Git

You can run commands in a terminal, use Git integration inside an IDE such as Visual Studio, or use a graphical client such as GitKraken or Sourcetree. In this guide, we learn the Git Bash workflow first and then look at the Visual Studio equivalents.

**Next:** install Git and prepare the environment.


> [!tip] Key takeaway
> Think of Git as a history of project changes, not simply a backup folder.

> [!warning] Watch out
> Before staging everything with `git add .`, inspect `git status` so build output or unrelated files are not included.


> [!success] Chapter recap
> Understand why version history matters and how Git records changes across local, centralized, and distributed workflows.

---

[[00 - Index|Index]] · [[02 - Git and Installation|Next]]
