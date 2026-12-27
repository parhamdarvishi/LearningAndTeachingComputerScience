---
title: Git Flow and Team Collaboration
chapter: 7
section: Team Workflow
tags: [git, github, learning-notes]
language: en
---

# Git Flow and Team Collaboration

> [!abstract] Chapter 07 · Team Workflow
> Understand Git Flow Branch types and how Pull Requests support review and integration on GitHub.


When several developers work on one product, the team needs an agreement about where each kind of change starts and where it is integrated. **Git Flow** is one well-known branching model. It is a team workflow, not a separate Git command.

## The main Branches

- `main`: the history of released, production-ready versions.
- `develop`: the integration Branch for the next development cycle.

One important distinction: a Branch is not a runtime environment. `main` and `develop` are code-history branches; Production and Development are deployment environments. A pipeline may deploy a Branch to an environment, but the terms are not interchangeable.

## Three supporting Branch types

**Feature:** created from `develop` for a new capability, then merged back after completion.

```bash
git switch develop
git switch -c feature/doctor-search
# implement and test
git add .
git commit -m "feat(doctor): add doctor search"
git switch develop
git merge feature/doctor-search
```

**Release:** created from `develop` when the planned features are ready. It is used for final testing, release fixes, and preparation. After approval, merge it into `main` and back into `develop`.

```bash
git switch develop
git switch -c release/2.0.0
# test and fix release issues

git switch main
git merge release/2.0.0
git tag -a v2.0.0 -m "Release 2.0.0"

git switch develop
git merge release/2.0.0
```

**Hotfix:** if a production release on `main` has an urgent issue, create the fix from `main`. After testing, merge it into both `main` and `develop`.

```bash
git switch main
git switch -c hotfix/payment-timeout
# fix and test
git add .
git commit -m "fix(payment): handle timeout"

git switch main
git merge hotfix/payment-timeout
git tag -a v2.0.1 -m "Hotfix 2.0.1"

git switch develop
git merge hotfix/payment-timeout
```


### **Git Flow Workflow**

Let's imagine that we are developing a software application and want to release its first version, then gradually add new features to it.

**1. Starting with the Master Branch**

Initially, the completed and production-ready code is stored in the `Master` branch. In the diagram, the first released version is marked as `V.1`.

This label is called a **Tag**. Tags help us identify specific releases so that we can easily refer to a particular version of the project later.

**2. Creating the Develop Branch**

After preparing the first release, we create a branch called `Develop` from the current state of `Master`.

From this point on, all new development work takes place in the `Develop` branch. This means we don't need to make every small change directly on the main production branch.

**3. Creating Feature Branches**

Now, imagine that we want to add two new features to our project: `Feature 1` and `Feature 2`.

For each feature, we create a separate branch from `Develop`. For example, if we want to add a new table, we create a branch named `Feature/AddTable` and implement all the related changes there.

During development, we may create several commits on the Feature branch. Once the feature is complete and ready, we merge that branch back into `Develop`.

The same process applies to other features. Each feature is developed independently and merged into `Develop` once it is finished.

As a result, the `Develop` branch gradually contains all the new features of the project.

**4. Creating a Release Branch and Preparing a New Version**

When all the features planned for the next version are completed, and we decide that the project is ready for release, we create a branch called `Release` from `Develop`.

In the diagram, this stage is marked as `Release V.2`.

From this point on, the focus is on preparing the second version for release. Tasks such as final testing, bug fixing, and necessary adjustments are performed in this branch.

Once the release is ready, we merge the Release branch into `Master` and create a Tag named `V.2` to identify the second released version.

We also need to merge the changes made in the Release branch back into `Develop`, so that the development branch stays up to date with the fixes and changes introduced during release preparation.

**5. Creating a Hotfix Branch to Fix Issues in a Released Version**

Now, imagine that after releasing version 2, we discover a critical bug in the production version.

In this situation, we shouldn't wait until the next release to fix it.

Instead, we create a branch called `Hotfix` directly from `Master`, because the issue affects a version that has already been released and is currently being used by users.

We fix the bug in the Hotfix branch. Once we are confident that the issue has been resolved, we merge the changes into both `Master` and `Develop`.

Finally, we create a new Tag to identify the patched version, for example, `V.2.1`.

This way, the released version is fixed, and the development branch also receives the same changes, preventing the bug from reappearing in future releases.
## Git Flow at a glance

```mermaid
gitGraph
    commit id: "Initial"
    branch develop
    checkout develop
    commit id: "Integrate features"
    branch feature/doctor-search
    checkout feature/doctor-search
    commit id: "Doctor search"
    checkout develop
    merge feature/doctor-search
    branch release/2.0.0
    checkout release/2.0.0
    commit id: "Release fixes"
    checkout main
    merge release/2.0.0 tag: "v2.0.0"
    checkout develop
    merge release/2.0.0
    checkout main
    branch hotfix/payment-error
    checkout hotfix/payment-error
    commit id: "Fix payment"
    checkout main
    merge hotfix/payment-error tag: "v2.0.1"
    checkout develop
    merge hotfix/payment-error
```


## Where does a Pull Request fit?

After pushing a feature Branch to GitHub, open a **Pull Request (PR)**. A PR proposes merging changes from a source Branch into a destination Branch. Teammates can review the code, comment, run automated checks, and approve the merge.

A PR is not the same as `git pull`: Pull is a Git command that fetches and integrates remote changes; a Pull Request is a GitHub collaboration and review feature.

## Is Git Flow always necessary?

No. Git Flow can suit teams with planned releases. Teams that deploy continuously may prefer a simpler workflow such as GitHub Flow. The important thing is to agree on a clear workflow and use it consistently.

> [!tip] Key takeaway
> A Pull Request is a collaboration and review feature; it is not the same thing as the `git pull` command.

> [!warning] Watch out
> Agree on a workflow with the team. Git Flow is useful in some release models, but it is not mandatory for every project.

---


> [!success] Chapter recap
> Understand Git Flow Branch types and how Pull Requests support review and integration on GitHub.

[[06 - Branches and Merge|Prev]] · [[00 - Index|Index]] · [[08 - Commit Messages and Tags|Next]]
