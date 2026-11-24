---
title: Better Documentation
chapter: 22
section: Documentation and Tooling
tags:
  - graphql
  - documentation
  - tooling
created: 2026-11-15
---

> [!abstract] Chapter 22 — Documentation and Tooling
> A GraphQL schema **is** documentation — if you fill in the **descriptions**.
> These tools turn introspection into something a human can actually read.

# 22 — Better Documentation

## Use schema documentation tools

> [!quote] From the source
> **Use Schema Documentation Tools**
> - **Voyager** → for visualizing type relationships.
> - **GraphQL Docs** (like graphql-docs.com) → generates static docs from introspection.
> - **Banana Cake Pop** (for HotChocolate in .NET) → shows docstrings inline while you explore.
> - **SpectaQL** → turns your schema into a nice HTML site.
> - **Postman** or **Insomnia** → can also read and display GraphQL schema docs.

## The tools compared

| Tool | Output | Best for | Live endpoint needed? |
| ---- | ------ | -------- | --------------------- |
| **Voyager** | interactive **graph** | understanding structure | ✅ yes |
| **GraphQL Docs** | static **website** | publishing API reference | ✅ yes (introspection) |
| **Banana Cake Pop** | **IDE** with inline docs | day-to-day development | ✅ yes |
| **SpectaQL** | polished **HTML site** | external / partner docs | ❌ can read a schema file |
| **Postman / Insomnia** | request **collection** + docs | manual testing | ✅ yes |

## The cheapest documentation: descriptions

> [!tip] Write descriptions in C#
> ```csharp
> /// <summary>A fruit that can be sold in a shop.</summary>
> public class Fruit
> {
>     /// <summary>The display name shown to customers.</summary>
>     public string Name { get; set; } = default!;
> }
> ```
> Hot Chocolate turns XML-doc comments into **schema descriptions** — which then appear in **every** tool above. Write the comment once; five tools render it.

```graphql
"""
A fruit that can be sold in a shop.
"""
type Fruit {
  """
  The display name shown to customers.
  """
  name: String!
}
```

## What good GraphQL docs contain

| Element | Why |
| ------- | --- |
| **Type & field descriptions** | the only thing shown in every tool |
| **Deprecation reasons** | `@deprecated(reason: "use name")` is self-documenting |
| **Example operations** | the fastest way to understand the graph |
| **Access rules** | *which* roles can call *which* fields — see [[23 - Accessing a Specific Field]] |
| **Units & formats** | is `averageWeight` grams or kilograms? `DateTime` in UTC? |

> [!warning] Introspection is not documentation
> A raw `__schema` dump tells you the **shape**, never the **meaning**. `weight: Float` is either 0.4 kg or 400 g — introspection cannot say. That sentence only exists if a human wrote it.

> [!danger] Documentation and introspection expose the same surface
> If you publish schema docs from a **production** endpoint, you are publishing your **entire data model**. Generate docs from a **staging** schema — or from the schema file, with tools like **SpectaQL** that do not need a live server.

> [!info] Documentation as a gate
> A field with no description is a **review comment** waiting to happen. Many teams fail CI on undocumented public fields — it costs one sentence per field and saves hours per onboarding.

> [!note] Next
> What to keep out of the schema in the first place: [[23 - Accessing a Specific Field]].

---

**Prev:** [[21 - Voyager]] · **Index:** [[00 - Index]] · **Next:** [[23 - Accessing a Specific Field]]

#graphql/documentation