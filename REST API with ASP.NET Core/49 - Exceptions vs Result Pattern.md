---
title: Exceptions vs Result Pattern
chapter: 49
section: API Design
tags:
  - rest-api
  - aspnet-core
  - error-handling
  - result-pattern
created: 2026-11-14
---

> [!abstract] Chapter 49 — API Design
> Should you **throw an exception** or **return an error object**? This chapter lays out both sides.

# 49 — Exceptions vs Result Pattern

## The context

> Using exceptions for flow control is an approach to implement the **fail-fast principle**.
> Exceptions should be exceptional — they **shouldn't be used for control flow**.

In C#, offering an "Exception" model for handling errors raises a question regarding the development of our applications: should we

- **return an Error object**, or
- **throw an Exception**?

…in other words: **throw vs return**.

## Returning exceptions — advantages

| Advantage | Explanation |
| --------- | ----------- |
| Native approach for handling errors | Built into the language and runtime |
| Clean and descriptive | The happy path stays linear |
| Easy to use | No wrapper types to learn |
| Native debugging supported | Break on throw, full stack traces |

```csharp
public Product GetById(int id)
{
    var product = _repository.Find(id);
    if (product is null)
        throw new NotFoundException($"Product {id} was not found.");
    return product;
}
```

## Result Pattern

> The **Result pattern** is a **functional programming approach** to error handling, offering a more **explicit and composable** solution. Instead of exceptions, it uses a type that **encapsulates success or failure**, accompanied by detailed error information.

> Think of it as a lightweight object that describes the **result of an operation**, with details about what went wrong. So instead of throwing an exception, we **return an object**.

```csharp
public Result<Product, ProductError> GetById(int id)
{
    var product = _repository.Find(id);
    return product is null
        ? Result.Fail(ProductError.NotFound(id))
        : Result.Ok(product);
}

// caller
var result = _service.GetById(42);
return result.Match(
    product => Ok(product),
    error   => error.ToProblem()
);
```

## Packages for this pattern

| Package | Notes |
| ------- | ----- |
| **Results** | Minimal homegrown-style result type |
| **Josef Ottosson's tutorial & sample implementation** | Learning reference |
| **Ardalis.Result** | Popular, ASP.NET Core friendly |
| **ErrorOr** | Lightweight, discriminated-union style |
| **FluentResults** | Rich chaining and error aggregation |

## Comparison

| Concern | Throw Exception | Result Pattern |
| ------- | --------------- | -------------- |
| Explicitness in the signature | ❌ Hidden | ✅ In the return type |
| Happy-path readability | ✅ Very clean | ⚠️ Extra unwrapping |
| Performance | ❌ Expensive when frequent | ✅ Cheap allocation |
| Composability (LINQ/chain) | ❌ Poor | ✅ Excellent |
| Debugger experience | ✅ Excellent | ⚠️ Manual inspection |
| Team familiarity | ✅ Universal | ⚠️ Needs convention |

## Exceptions in the domain layer

> You can use **both** ways:
> - **Error / Exception**
> - **Result Pattern**

> [!tip] Pragmatic rule
> Use **exceptions** for *exceptional* situations (infrastructure failures, bugs, unreachable state) and the **Result pattern** for **expected** business outcomes (not found, validation, insufficient stock). For the pattern itself, see [[50 - Result Pattern]].

---

**Prev:** [[48 - Factory Based Middleware]] · **Next:** [[50 - Result Pattern]]

#rest-api/error-handling
