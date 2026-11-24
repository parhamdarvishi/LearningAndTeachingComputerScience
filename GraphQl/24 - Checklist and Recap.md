---
title: Checklist and Recap
chapter: 24
section: Recap
tags:
  - graphql
  - recap
  - checklist
created: 2026-11-15
---

> [!abstract] Chapter 24 — Recap
> The whole folder on one page: the **mental model**, the **decisions**, and the
> **checklist** to run before shipping.

# 24 — Checklist and Recap

## The mental model in four lines

1. **Schema** = the contract — types and fields, no data.
2. **Operation** = `query` (read), `mutation` (write), `subscription` (live).
3. **Selection set** = *exactly* the fields the client wants.
4. **Resolver** = the code that produces each value.

## The chapter map

| # | Note | Core idea |
| :-: | ---- | --------- |
| 01 | [[01 - What is GraphQL]] | a query language **and** a runtime |
| 02 | [[02 - REST vs GraphQL]] | one endpoint, one call, client-defined shape |
| 03 | [[03 - GraphQL Versions]] | per-feature stability; deprecate, don't version |
| 04 | [[04 - Anatomy of a GraphQL Server]] | schema + entry point |
| 05 | [[05 - Schema Definition Language]] | SDL is the shared contract language |
| 06 | [[06 - Data Types]] | `!` in GraphQL vs `?` in C# |
| 07 | [[07 - Lists and Non-Null Types]] | four list contracts |
| 08 | [[08 - Anatomy of a GraphQL Operation]] | selection set → response shape |
| 09 | [[09 - Dotnet GraphQL Frameworks]] | Hot Chocolate vs GraphQL.NET |
| 10 | [[10 - Packages and Project Setup]] | three packages + two lines |
| 11 | [[11 - Build a GraphQL Server Type]] | annotation / code-first / schema-first |
| 12 | [[12 - Sample Get Data]] | first query, first response |
| 13 | [[13 - Aliases]] | same field, different arguments |
| 14 | [[14 - Fragmentation]] | reusable selection sets |
| 15 | [[15 - Variables]] | typed, injection-safe inputs |
| 16 | [[16 - Mutation]] | writes, serial top-level fields |
| 17 | [[17 - Filter and Sort]] | `where:` / `order:` pushed to SQL |
| 18 | [[18 - Query in GraphQL]] | filter + sort + page + project |
| 19 | [[19 - Concatenate and Group By]] | needs an explicit field |
| 20 | [[20 - Types in GraphQL]] | the type catalogue + `Query` |
| 21 | [[21 - Voyager]] | the schema as a graph |
| 22 | [[22 - Better Documentation]] | descriptions are documentation |
| 23 | [[23 - Accessing a Specific Field]] | authorization per field |

## The design decisions that matter

| Decision | Safe default |
| -------- | ------------ |
| **Frameworks** | Hot Chocolate |
| **Schema style** | annotation-based, code-first for naming/shape |
| **Field naming** | `camelCase` (automatic) |
| **Nullability** | `!` only when guaranteed forever |
| **Lists** | `[User!]!` when rows are never null |
| **Inputs** | **variables**, never string interpolation |
| **Data access** | return **`IQueryable`**, not `IEnumerable` |
| **Pagination** | `[UsePaging]` + max page size |
| **Authorization** | per field, deny by default |

## Pre-production checklist

> [!todo] Before you ship
> - [ ] **Paging** on every list field (`[UsePaging]`, `maxPageSize`)
> - [ ] **Max depth** and **max complexity** configured
> - [ ] **Timeout** and `CancellationToken` flowing into resolvers
> - [ ] **Authorization** on every mutation and every sensitive field
> - [ ] **Introspection disabled** (or restricted) in production
> - [ ] **Banana Cake Pop / Voyager** only in development
> - [ ] **Persisted queries** (or an allow-list) instead of free-form queries
> - [ ] **Descriptions** on every public field
> - [ ] **`errors`** handling on the client — never trust `200 OK`
> - [ ] **N+1** removed (DataLoader / `[UseProjection]`)

## The three sentences to remember

> [!success] If you forget everything else
> 1. **The schema is the contract** — design the graph, not the endpoints.
> 2. **The client sends the shape; the server sends the data.**
> 3. **One endpoint means authorization lives in the resolvers** — not in the URL.

---

**Prev:** [[23 - Accessing a Specific Field]] · **Index:** [[00 - Index]] · **Next:** [[25 - Style Snippet]]

#graphql/recap