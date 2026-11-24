---
title: GraphQL Versions
chapter: 3
section: Foundations
tags:
  - graphql
  - versioning
  - api-evolution
created: 2026-11-15
---

> [!abstract] Chapter 03 — Foundations
> GraphQL is a **specification**, not a product. Each release moves through
> **draft → release candidate → stable**, and stability is measured **per feature**, not per version.

# 03 — GraphQL Versions

## The release cycle in the source

The source image shows a timeline of specification releases with their **maturity stage** — from *for testing / for use in development* to *for use in production*:

```text
2019-04   API 2019-04   Stable          Unsupported
2019-07   API 2019-07   Release candidate   Stable
2019-10   API 2019-10   Release candidate   Stable
2020-01   2020-01       Release candidate   Stable
2020-04   API 2020-04   Release candidate   Stable · Unstable · In development

          ├──── draft ────┼──── release candidate ────┼──── stable ────┤
          for testing      for use in development      for use in production
                                                       (previous stable = not usable)
```

## What the stages mean

| Stage | Meaning | Safe for production? |
| ----- | ------- | -------------------- |
| **Draft** | an idea being written; can change at any time | ❌ no |
| **Release candidate** | feature-complete, only clarifications expected | ⚠️ development only |
| **Stable** | final; changes need a new proposal | ✅ yes |
| **Unsupported** | an older stable that has been superseded | ❌ no |

> [!info] "Versions" of GraphQL are not versions of your API
> `API 2020-04` is a version of the **specification document** (`graphql-spec`). Your **own** API has **one** schema that **evolves** — GraphQL deliberately has **no URL/version bumping** like `api/v1`, `api/v2`.

## How a GraphQL API evolves instead of versioning

| REST approach | GraphQL approach |
| ------------- | ---------------- |
| bump the URL → `api/v2/...` | **deprecate** the field: `oldField @deprecated(reason: "use newField")` |
| keep v1 alive forever | remove the field only after clients stopped asking for it |
| clients must migrate | clients that never requested the field are unaffected |

```graphql
type User {
  name: String!
  fullName: String!  @deprecated(reason: "Use `name` instead.")
}
```

> [!tip] The additive-only rule
> Adding a **field**, an **optional argument**, or a **new type** is safe. Removing a field, or changing a type from nullable to **non-null**, is a **breaking change**.

> [!warning] Deprecation is advice, not enforcement
> `@deprecated` only appears in **introspection** and in tooling warnings. Nothing on the server rejects a query that still asks for a deprecated field — so you must watch your metrics before deleting it.

> [!danger] Never reuse a name
> If `User.name` was `String!` and you later want an **object** there, do not change the type in place — add `User.nameInfo` and deprecate `name`. Reusing a name with a different type breaks every client silently.

---

**Prev:** [[02 - REST vs GraphQL]] · **Index:** [[00 - Index]] · **Next:** [[04 - Anatomy of a GraphQL Server]]

#graphql/versioning