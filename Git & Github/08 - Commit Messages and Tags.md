---
title: Commit Messages and Tags
chapter: 8
section: Good History
tags: [git, github, learning-notes]
language: en
---

# Commit Messages and Tags

> [!abstract] Chapter 08 · Good History
> Write meaningful Commit messages, use Tags for important points, and understand Semantic Versioning.


When you revisit a project months later, a good Commit message should tell you what changed. Messages such as `update` or `changes` are too vague. A shared convention makes the history easier for the whole team to read.

## Conventional Commits

A common format is:

```text
<type>[optional scope]: <description>
```

Examples:

```text
feat(appointment): add doctor availability search
fix(payment): handle timeout response
docs(git): explain branch workflow
refactor(identity): extract token service
test(appointment): cover booking overlap
```

`type` describes the kind of change; the optional `scope` identifies the affected area; `description` summarizes the change clearly.

## Common types

| Type | Purpose |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation |
| `refactor` | Refactoring without changing expected behavior |
| `test` | Tests |
| `build` | Build system or dependencies |
| `ci` | CI configuration |
| `style` | Formatting without logic changes |
| `perf` | Performance improvement |
| `chore` | Maintenance |

## Multi-line messages and breaking changes

For a larger change, add a body after the subject:

```text
feat(api): add appointment cancellation

Allow patients to cancel eligible appointments.
Return the updated reservation status.
```

If the change is not backward-compatible, document it in the footer:

```text
BREAKING CHANGE: The response field `status` was renamed to `appointmentStatus`.
```

## What is a Tag?

A Tag gives a name to an important Commit, often a release:

```bash
git tag -a v2.0.0 -m "Release 2.0.0"
git push origin v2.0.0
```

List Tags with:

```bash
git tag
```

## Semantic Versioning

A version such as `2.3.1` has three parts:

- `MAJOR` = 2: a breaking change
- `MINOR` = 3: a backward-compatible feature
- `PATCH` = 1: a backward-compatible bug fix

Conventional Commits can help release tools determine version changes, but the convention does not increment a version by itself.

Reference: [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)

**Next:** we can run the same everyday operations from Visual Studio as well as Git Bash.

> [!tip] Key takeaway
> Conventional Commits describe the nature and scope of a change; they do not automatically release or version the application.

> [!warning] Watch out
> Use a MAJOR version change for incompatible public API changes, and document breaking changes clearly.

---


> [!success] Chapter recap
> Write meaningful Commit messages, use Tags for important points, and understand Semantic Versioning.

[[07 - Git Flow and Pull Requests|Prev]] · [[00 - Index|Index]] · [[09 - Visual Studio and Git GUI|Next]]
