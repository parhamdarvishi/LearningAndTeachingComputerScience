---
title: Build a GraphQL Server Type
chapter: 11
section: .NET and Hot Chocolate
tags:
  - graphql
  - hotchocolate
  - code-first
  - schema-first
  - annotation-based
created: 2026-11-15
---

> [!abstract] Chapter 11 — .NET and Hot Chocolate
> Three ways to describe a schema in Hot Chocolate: **annotation-based**,
> **code-first** and **schema-first**. Under the hood, all three become **code-first**.

# 11 — Build a GraphQL Server Type

## The three approaches from the source

### ① Annotation-based

> In both **annotation-based** and **code-first** approaches, we only write **resolvers**. The **schema is generated automatically** behind the scenes.

The **type systems of C# and GraphQL** make this possible: C# types are **mapped to GraphQL schema types**, so we don't need to learn or remember the specifics of SDL syntax.

```csharp
public class Query
{
    public string Hello() => "world";
}
```

### ② Code-first

> The **code-first** approach requires writing **explicit code** to define and wire up everything needed for a GraphQL schema — the **field name**, **field type**, **arguments**, **descriptions**, and more.

```csharp
public class QueryType : ObjectType<Query>
{
    protected override void Configure(IObjectTypeDescriptor<Query> descriptor)
    {
        descriptor.Field(t => t.Hello())
                  .Name("hello")
                  .Description("Says hello to the world.");
    }
}
```

### ③ Schema-first

> In the **schema-first** approach, we write the GraphQL schema in **SDL** (schema definition language). Then we need to write **resolver functions** to populate each field in the schema.

```graphql
type Query {
  hello: String!
}
```

```csharp
public class Query
{
    public string Hello() => "world";   // matched to `hello` by name
}
```

## Which is which?

| Approach | You write | Schema comes from | Best when |
| -------- | --------- | ----------------- | --------- |
| **Annotation-based** | plain C# classes | inferred from **types + attributes** | you want the least ceremony |
| **Code-first** | C# **descriptor** classes | explicit, hand-wired | you need full control (names, descriptions, nullability) |
| **Schema-first** | **SDL** + resolvers | a `.graphql` file | the contract is owned by another team |

## The note from the source

> [!quote] From the source
> Hot Chocolate comes with its own **attributes** we can use for GraphQL development. These attributes are like a **shortcut** to the code we would need to write if using the **code-first** approach. **You can mix and match approaches in the same project.** Under the hood, both **schema-first** and **annotation-based** approaches will be **translated into code-first** by Hot Chocolate.

```text
   annotation-based  ─┐
                      ├──►  code-first (descriptors)  ──►  schema
   schema-first      ─┘                                    (SDL, generated)
```

> [!info] So "code-first" is really the internal representation
> This is why **mixing works**: whether you start from an attribute or from an SDL file, Hot Chocolate ends up building the **same** descriptor tree. There is no mismatch to fear.

> [!tip] Practical guidance
> Start **annotation-based** (fastest); reach for **code-first** the moment a field name or description differs from your C# member; use **schema-first** only when an external contract forces it.

> [!warning] Don't mix *styles* randomly inside one type
> Mixing **approaches** is fine; mixing them **inside a single type** makes the resulting schema hard to predict. Pick one style per type.

> [!note] Next
> Actually getting data out of the server: [[12 - Sample Get Data]].

---

**Prev:** [[10 - Packages and Project Setup]] · **Index:** [[00 - Index]] · **Next:** [[12 - Sample Get Data]]

#graphql/hotchocolate