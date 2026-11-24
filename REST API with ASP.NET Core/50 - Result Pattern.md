---
title: Result Pattern
chapter: 50
section: API Design
tags:
  - rest-api
  - aspnet-core
  - result-pattern
created: 2026-11-14
---

> [!abstract] Chapter 50 — API Design
> The **Result pattern** in detail: what it is, why it exists, and which packages implement it.

# 50 — Result Pattern

## Definition

> The **Result pattern** is a functional programming approach to error handling, offering a more **explicit and composable** solution. Instead of exceptions, it uses a type that encapsulates **success or failure**, accompanied by **detailed error information**.

> Think of it as a lightweight object that **describes the result of an operation**, with details about what went wrong — so that instead of throwing an exception, we **return an object**.

## Shape of a result

```csharp
public readonly record struct Result<T>(bool IsSuccess, T? Value, Error? Error)
{
    public static Result<T> Ok(T value) => new(true, value, null);
    public static Result<T> Fail(Error error) => new(false, default, error);
}

public sealed record Error(string Code, string Description, ErrorType Type);

public enum ErrorType { Validation, NotFound, Conflict, Unauthorized, Failure }
```

## Using it in a controller

```csharp
[HttpPost]
public IActionResult Create(CreateOrderCommand command)
{
    var result = _orderService.Create(command);

    return result.IsSuccess
        ? CreatedAtAction(nameof(GetById), new { id = result.Value }, result.Value)
        : result.Error!.Type switch
        {
            ErrorType.Validation => ValidationProblem(result.Error.Description),
            ErrorType.NotFound   => NotFound(result.Error.Description),
            ErrorType.Conflict   => Conflict(result.Error.Description),
            _                    => Problem(result.Error.Description)
        };
}
```

## Benefits

| Benefit | Explanation |
| ------- | ----------- |
| **Explicit** | The possibility of failure is visible in the method signature |
| **Composable** | `Map`, `Bind`, `Match` compose steps without `try/catch` |
| **Cheap** | No stack unwinding — important for high-traffic validation paths |
| **Testable** | Assert on returned values instead of catching exceptions |
| **No hidden control flow** | No surprise jumps from deep inside a call stack |

## Some packages for this pattern

| Package | Style |
| ------- | ----- |
| **Results** | Minimal, educational |
| **Josef Ottosson's tutorial and sample implementation** | Teaching reference |
| **Ardalis.Result** | Feature-rich, `Result<T>` + error lists |
| **ErrorOr** | Discriminated union (`ErrorOr<T>`) |
| **FluentResults** | Chainable, multiple errors per result |

```csharp
// ErrorOr example
ErrorOr<Product> product = await _repository.GetAsync(id);
return product.Match(
    value => Ok(value),
    errors => Problem(errors));
```

> [!warning] Result everywhere becomes noise
> Do not wrap *every* method, including repositories and infrastructure. Apply the pattern at the **application/domain boundary**, where business rules decide success or failure.

> [!info] See also
> - [[49 - Exceptions vs Result Pattern]] — the throw-versus-return debate
> - [[52 - Problem Details]] — how the error is finally serialized

---

**Prev:** [[49 - Exceptions vs Result Pattern]] · **Next:** [[52 - Problem Details]]

#rest-api/result-pattern
