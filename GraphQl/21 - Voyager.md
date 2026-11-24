---
title: Voyager
chapter: 21
section: Documentation and Tooling
tags:
  - graphql
  - voyager
  - introspection
  - tooling
created: 2026-11-15
---

> [!abstract] Chapter 21 — Documentation and Tooling
> **Voyager** introspects a running GraphQL endpoint and **draws the schema as a graph** —
> types are nodes, relationships are edges.

# 21 — Voyager

## What it does (from the source)

- **Introspects** your running GraphQL endpoint (using GraphQL's built-in **introspection** feature).
- **Visualizes** the schema as a graph where:
  - ● **Types are nodes.**
  - ● **Relationships between types are edges.**
- Lets you **click through** types, fields, and relationships to understand how everything connects.
- Is **read-only** — you can't run queries there like in **GraphiQL** or **Banana Cake Pop**, but you can explore the structure.

## Anatomy

```text
          ┌─────────┐   soldBy: Shop!    ┌─────────┐
          │  Fruit  │ ─────────────────► │  Shop   │
          └─────────┘                    └─────────┘
               ▲                              │
               │ nutrients: [Nutrient!]!     │ sells: [Fruit!]!
               │                              ▼
          ┌──────────┐                  ┌───────────┐
          │ Nutrient │                  │  Address  │
          └──────────┘                  └───────────┘
             ▲ node = a TYPE          ▲ edge = a FIELD whose type is another OBJECT
```

| Visual | Schema concept |
| ------ | -------------- |
| **node** | a type (object, interface, union, enum) |
| **edge** | a field returning a **non-scalar** type |
| **node size / colour** | number of incoming references |
| **click** | inspect that type's fields live |

## When we use Voyager?

> [!quote] From the source
> - Understanding **complex GraphQL schemas** (especially when you inherit an existing one).
> - Onboarding **new developers** who need to see the "big picture" of your data model.
> - Debugging **type relationships**.
> - Documenting your API for **non-dev stakeholders**.

## Setting it up

```csharp
// Program.cs — the GraphQL.Server.Ui.Voyager package
app.UseGraphQLVoyager("/graphql-voyager", new VoyagerOptions
{
    GraphQLEndPoint = "/graphql"
});
```

```text
http://localhost:5000/graphql-voyager   ← the schema graph
```

> [!info] Voyager is a **client** of introspection
> It sends the standard `__schema` introspection query and renders the answer. Nothing is installed into your schema — which also means it shows **exactly** what any client can see.

> [!warning] Read-only by design
> You cannot execute a query in Voyager. Use it to **understand**, then switch to Banana Cake Pop to **run**. That split is deliberate: the visualiser never touches your data.

> [!danger] Voyager exposes your entire schema
> Introspection is an **unauthenticated** query by default. In production, either **disable introspection** (`builder.Services.AddGraphQLServer().DisableIntrospection()`) or restrict the UI routes to development — otherwise your full data model is public.

> [!tip] Voyager first, questions later
> When you inherit a 200-type schema, a 30-second look at the Voyager graph answers more than an hour of reading SDL. It is the fastest **onboarding** tool in the GraphQL ecosystem.

> [!note] Next
> Turning that exploration into permanent, shareable docs: [[22 - Better Documentation]].

---

**Prev:** [[20 - Types in GraphQL]] · **Index:** [[00 - Index]] · **Next:** [[22 - Better Documentation]]

#graphql/tooling