---
title: Create a GitHub Account and Repository
chapter: 4
section: GitHub
tags: [git, github, learning-notes]
language: en
---

# Create a GitHub Account and Repository

> [!abstract] Chapter 04 · GitHub
> Create a GitHub account and remote repository, and choose visibility and initial repository files deliberately.


So far, Git has been working on your computer. To share a project with teammates or access it from another machine, we need a remote repository. **GitHub** is one service that hosts Git repositories.

## Create your GitHub account

1. Open the [GitHub sign-up page](https://github.com/signup).
2. Enter your email, password, and username.
3. Complete the email verification step.
4. Use a strong, unique password. For account security, enable two-factor authentication (2FA).

Your personal GitHub account is your identity on the service. Repositories can belong to your personal account or to an organization.

## Create a repository on the website

After signing in:

1. Select the `+` menu in the upper-right corner and choose **New repository**, or open [github.com/new](https://github.com/new).
2. Under **Owner**, choose your personal account or an organization.
3. Enter a name, such as `HelloFile`.
4. Optionally add a short Description.
5. Under **Choose visibility**, select:
   - **Public:** anyone can view the repository and its public contents.
   - **Private:** only you and people you grant access to can view it.
6. Review the initial-file options, then select **Create repository**.

## What are README, .gitignore, and License?

**Add a README file** creates `README.md`, a document that introduces the project. GitHub displays it on the repository's main page.

**Add .gitignore** lets you choose a template of ignore rules. For a Visual Studio/.NET project, choose an appropriate VisualStudio or .NET-related template and review the rules. `.gitignore` tells Git which files should normally remain untracked, such as build output and local IDE files.

**Choose a license** specifies the terms under which others may use, modify, and distribute your code. If you do not choose a license, do not assume others automatically have permission to reuse your work.

## Public or Private?

Both are useful for practice. Public is often suitable for a portfolio or open-source contribution; Private is appropriate for code you are not allowed to publish. **Never commit passwords, tokens, connection strings, or other secrets—even to a private repository.**

## One important choice about when to initialize files

If you already created a local repository with `git init` and committed files, create an empty GitHub repository: leave README, `.gitignore`, and License unchecked for now. This avoids starting two separate histories. We will connect the two sides in the next note.

Reference: [GitHub Docs — Creating a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)

> [!tip] Key takeaway
> A Private repository is not a safe place for secrets; never commit credentials, tokens, or connection strings.

> [!warning] Watch out
> If a local repository already has its own Commit history, create the GitHub repository empty before connecting them.

---


> [!success] Chapter recap
> Create a GitHub account and remote repository, and choose visibility and initial repository files deliberately.

[[03 - Your First Repository|Prev]] · [[00 - Index|Index]] · [[05 - Connect Local and Remote|Next]]
