---
title: Branches and Merge
chapter: 6
section: Branching
tags: [git, github, learning-notes]
language: en
---

# Branches and Merge

> [!abstract] Chapter 06 · Branching
> Use Branches to isolate work, Merge completed changes, and resolve Merge Conflicts safely.


Imagine you are building an appointment-booking application. You want to add doctor search, but you do not want unfinished code to change the main line of development. Git solves this with a **Branch**.

A Branch is an independent path through the Commit history. You can build a feature on it without putting unfinished work directly into the main Branch.

## Create and switch Branches

```bash
git branch
git switch -c feature/doctor-search
```

The second command creates the Branch and switches to it. Make your changes and commit them:

```bash
git add .
git commit -m "feat(doctor): add doctor search"
```

List Branches with `git branch`; return to the main Branch with:

```bash
git switch main
```

## What does Merge do?

When the feature is ready, we want to bring its changes into `main`. First switch to the destination Branch, then merge the source Branch:

```bash
git switch main
git merge feature/doctor-search
```

Remember: `git merge` brings the Branch you name into the **currently checked-out Branch**.

## What if Git cannot combine the changes?

Suppose two developers changed the same lines in incompatible ways. Git cannot safely guess which logic is correct. This is a **Merge Conflict**.

```bash
git status
```

Open the conflicted file. You may see markers like these:

```text
<<<<<<< HEAD
Current branch version
=======
Incoming branch version
>>>>>>> feature/doctor-search
```

Choose or combine the correct code, then remove the markers. Stage the resolved file and complete the merge:

```bash
git add path/to/file
git commit
```

To cancel the merge before completing it:

```bash
git merge --abort
```

Visual Studio also provides a merge-conflict editor that can show Current, Incoming, and the final result side by side. Do not choose a side mechanically; understand the code and test the result.

## Merge or Rebase?

`merge` combines two development paths. `rebase` replays one Branch's Commits on top of a new base and can create a more linear history. Rebase rewrites history, so do not rebase a shared Branch that teammates rely on without coordinating first.

**Next:** teams need more than Branch commands. They need an agreed workflow for integrating and releasing changes.

> [!tip] Key takeaway
> A Merge brings the named Branch into the Branch that is currently checked out.

> [!warning] Watch out
> Rebase rewrites Commit history. Coordinate before rebasing a shared Branch that teammates depend on.

---


> [!success] Chapter recap
> Use Branches to isolate work, Merge completed changes, and resolve Merge Conflicts safely.

[[05 - Connect Local and Remote|Prev]] · [[00 - Index|Index]] · [[07 - Git Flow and Pull Requests|Next]]
