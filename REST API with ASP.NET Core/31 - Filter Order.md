---
title: Filter Order
chapter: 31
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - filters
created: 2026-11-14
---

> [!abstract] Chapter 31 — Controllers
> Filters are nested onions. This note shows the **exact order** and the rules for overriding it.

# 31 — Filter Order

## The onion

```text
┌──────────────────────────── OUTER ────────────────────────────┐
│ Authorization  (before)                                        │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Resource  (before)                                       │ │
│  │  ┌────────────────────────────────────────────────────┐  │ │
│  │  │ Action  (before)                                   │  │ │
│  │  │        ═════►  ACTION METHOD  ◄═════               │  │ │
│  │  │ Action  (after)                                    │  │ │
│  │  └────────────────────────────────────────────────────┘  │ │
│  │ Resource  (after)                                        │ │
│  └──────────────────────────────────────────────────────────┘ │
│ Authorization  (after, rarely used)                           │
└───────────────────────────────────────────────────────────────┘
```

## Order across scopes

| Scope | Where defined | Precedence |
| ----- | ------------- | ---------- |
| **Global** | `options.Filters.Add<T>()` | Outermost — wraps everything |
| **Controller** | Attribute / `[ServiceFilter]` on the class | Middle |
| **Action** | Attribute on the method | Innermost |

> [!info] Order within the same scope
> Use `Order` to control sequencing between filters when scope is equal:
> ```csharp
> [ServiceFilter(typeof(AuditFilter), Order = 1)]
> [ServiceFilter(typeof(TimingFilter), Order = 2)]
> public IActionResult Get() { ... }
> ```
> The **lowest** `Order` value executes **first** on the way in and **last** on the way out.

> [!tip] Order = 0 is the default
> Filters without an explicit `Order` share a relative order that is **undefined** — never rely on declaration order alone for something that must be deterministic.

---

**Prev:** [[30 - Filters]] · **Next:** [[32 - Filter vs Middleware]]

#rest-api/filters
