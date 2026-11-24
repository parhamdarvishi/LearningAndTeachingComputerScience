---
title: Domain Services
chapter: 43
section: Events and Services
tags:
  - ddd
  - domain-service
  - aggregates
created: 2026-11-14
---

> [!abstract] Chapter 43 — Events and Services
> When logic **cannot live inside one aggregate**, it moves to a **Domain Service** — stateless, in the domain layer, expressed in the ubiquitous language.

# 43 — Domain Services

## Definition

> [!quote] Domain Service
> Domain services are objects that implement **business logic in the domain layer**, utilising **multiple entities and value objects**. They are primarily used for **calculation logic that requires multiple aggregates** … or for **complex logic within a single aggregate**.

The rest of the definition, unpacked:

> **Aggregates** can be lightly described as **units of objects that maintain consistency while updating data** — conceptual bundles of related entities and value objects. Entities belonging to one aggregate generally **do not belong** to other aggregates.
>
> It is the **responsibility of application services** to pass domain services to aggregates.

## When a Domain Service is justified

| Situation | Home for the logic |
| --------- | ------------------ |
| A rule about **one** aggregate | The aggregate itself |
| A calculation over **several** aggregates | **Domain Service** |
| Orchestration: load, call, save, publish | **Application Service** (not a domain service) |
| I/O, HTTP, database | Never in the domain |

> [!warning] Domain Service vs Application Service
> A **Domain Service** contains **business rules** and is synchronous and pure. An **Application Service** contains **use-case orchestration** (transactions, repositories, events). Mixing them produces "services" that know both the business and the database — which is the anemic model with extra steps ([[33 - Domain Model]]).

## Example

```csharp
// Domain layer — pure business policy, no I/O
public sealed class DiscountPolicy
{
    public Money Calculate(IReadOnlyCollection<Order> customerOrders, Customer customer)
    {
        if (customer.IsVip && customerOrders.Count >= 5)
            return Money.Percent(10, customerOrders.First().Currency);

        return Money.Zero(customerOrders.First().Currency);
    }
}
```

```csharp
// Application layer — orchestration only
public async Task<Money> GetDiscountAsync(CustomerId id)
{
    var customer = await _customers.GetAsync(id);
    var orders   = await _orders.GetForCustomerAsync(id);

    return _discountPolicy.Calculate(orders, customer);   // delegate the rule
}
```

## Characteristics

| Characteristic | Why |
| -------------- | --- |
| **Stateless** | All state comes from the arguments |
| **Named in the UL** | `PricingPolicy`, not `OrderHelper` |
| **No I/O** | Testable without a database or a clock |
| **Domain layer** | It is business logic, not infrastructure |
| **Coarse, not a dumping ground** | One policy per concept |

> [!example] When the rule is really complex
> When changing the state of an object has **many requirements together with many rules**, we can call that **complexity**. That is exactly when a dedicated service or a richer aggregate model becomes worth its cost — see [[44 - Complexity]].

> [!tip] The alternative to a service
> Before creating a Domain Service, ask whether the logic belongs to a **Value Object** (a calculation over values) or to the **aggregate root** (a rule over its children). A service is the answer only when **neither** can own the rule.

---

**Prev:** [[42 - Domain Events]] · **Index:** [[00 - Index]] · **Next:** [[44 - Complexity]]
