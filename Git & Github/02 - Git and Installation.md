---
title: Install Git and Prepare the Environment
chapter: 2
section: Getting Started
tags: [git, github, learning-notes]
language: en
---

# Install Git and Prepare the Environment

> [!abstract] Chapter 02 · Getting Started
> Install Git, verify the installation, and configure the identity recorded in your Commits.


Before recording our first change, Git must be installed on Windows. Download Git for Windows from the [official Git website](https://git-scm.com/install/windows). We will use **Git Bash**, which provides Git commands and a familiar shell environment.

Open Git Bash after installation and run:

```bash
git --version
```

If a version number appears, Git is available.

## Configure your Commit identity

Git records the author's name and email in each Commit. Set them once:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

To inspect the settings:

```bash
git config --global --list
```

`--global` applies these settings to your Windows user and all repositories owned by that user. Run the command without `--global` inside a repository if you need repository-specific values.

## Open Git Bash in a project folder

You can open File Explorer, navigate to the project folder, right-click an empty area, and choose **Open Git Bash here**. Or navigate with `cd`:

```bash
cd /d/Projects/MyApp
pwd
```

`pwd` prints the current directory.

**Remember:** Git is installed, but we have not created a repository yet. In the next note, we will turn a normal folder into a Git repository.

> [!tip] Key takeaway
> Git uses the configured name and email as Commit metadata; they are not your GitHub login credentials.

> [!warning] Watch out
> Check the configured identity before creating Commits, especially when using more than one Git account.

---


> [!success] Chapter recap
> Install Git, verify the installation, and configure the identity recorded in your Commits.

[[01 - Why Version Control|Prev]] · [[00 - Index|Index]] · [[03 - Your First Repository|Next]]
