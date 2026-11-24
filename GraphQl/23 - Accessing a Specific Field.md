---
title: Accessing a Specific Field
chapter: 23
section: Query Type and Types
tags:
  - graphql
  - authorization
  - security
  - field-level
created: 2026-11-15
---

> [!abstract] Chapter 23 — Query Type and Types
> In REST the **URL** is the security boundary. In GraphQL there is **one URL** — so
> authorization has to move **down to the field**.

# 23 — Accessing a Specific Field

## The problem

```text
REST                                    GraphQL
────                                    ───────
GET /users/1      → role check           POST /graphql   → one URL, one verb
GET /users/1/payroll → role check                         ↑
                                          every field is reachable from here
```

Because a single `POST /graphql` can reach **any** field, "protect the endpoint" is meaningless. You must decide **per field, per resolver**.

## The five techniques from the source

### ① Field-Level Authorization

Check the caller **inside the resolver**, for the specific field:

```csharp
public class User
{
    public string Family { get; set; } = default!;

    [Authorize(Roles = "Admin")]
    public decimal Salary { get; set; }     // only admins can select `salary`
}
```

### ② Using Middleware for Conditional Field Access

Intercept the field resolver **before** it runs and decide on context (user, tenant, headers):

```csharp
public class FieldAccessMiddleware
{
    private readonly FieldDelegate _next;

    public FieldAccessMiddleware(FieldDelegate next) => _next = next;

    public async Task InvokeAsync(IMiddlewareContext context)
    {
        var user = context.Service<IHttpContextAccessor>().HttpContext?.User;

        if (context.Selection.Field.Name.Value == "salary" &&
            user?.IsInRole("Admin") != true)
        {
            throw new GraphQLException(
                ErrorBuilder.New()
                    .SetMessage("Not authorized.")
                    .SetCode("AUTH_NOT_AUTHORIZED")
                    .Build());
        }

        await _next(context);
    }
}
```

```csharp
builder.Services
    .AddGraphQLServer()
    .UseField<FieldAccessMiddleware>();
```

### ③ Custom Resolvers Based on User Roles

The resolver itself returns `null` or a throwable error depending on the role:

```csharp
public decimal? GetSalary([GlobalState] ClaimsPrincipal user)
    => user.IsInRole("Admin") ? _salary : null;
```

### ④ Schema-First Approach: Field Masking

In a **schema-first** design, do not publish the sensitive field at all — mask it out of the schema:

> [!quote] From the source (translated from Persian)
> Do not bring it up in the schema at all — define it **generally** in the schema.

i.e. **remove** the field from the SDL for that audience; if it must exist, expose a **redacted** version instead of the raw value.

### ⑤ Keep it out of the schema entirely

The safest field is the one that does not exist. If no client needs `salary`, do not model it — an absent field can never leak.

## Comparison

| Technique | Runs where | Granularity | Risk |
| --------- | ---------- | ----------- | ---- |
| **`[Authorize]` on the field** | attribute | per field | easy to forget on a new field |
| **Field middleware** | pipeline | per field name / type | central, but string-matched |
| **Custom resolver** | resolver | per field, per role | duplicated logic |
| **Field masking (schema-first)** | schema | per audience | needs two schemas |
| **Omit the field** | schema | — | zero risk |

> [!danger] "Hidden in the UI" is not authorization
> A client can send **any** query. If the field is in the schema, `{ users { salary } }` works — regardless of what your front-end renders. Never rely on the UI to hide a field.

> [!warning] Validation errors leak the schema
> GraphQL answers an invalid query with *"Cannot query field `salary` on type `User`"* — which **confirms** whether a field exists. With introspection and error messages both enabled, an attacker can map your private fields without ever being authorized.

> [!tip] Deny by default
> Add a **global field authorization** policy that denies unless explicitly allowed, then opt fields in. Opt-in systems are always safer than opt-out — a forgotten field fails **closed**, not open.

> [!info] Same rule as [[16 - Mutation]]
> Mutations need exactly the same treatment: a write field is a public method until you put a policy on it.

> [!note] Next
> A checklist of everything before going to production: [[24 - Checklist and Recap]].

---

**Prev:** [[22 - Better Documentation]] · **Index:** [[00 - Index]] · **Next:** [[24 - Checklist and Recap]]

#graphql/security