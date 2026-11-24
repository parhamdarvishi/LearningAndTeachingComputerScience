---
title: Filters
chapter: 30
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - filters
created: 2026-11-14
---

> [!abstract] Chapter 30 — Controllers
> Filter stages that wrap action execution, and **when each one runs**.

# 30 — Filters

## Definition

> Filters in .NET offer a great way to **hook into the MVC action invocation pipeline**.

## The five filter types

| # | Filter | Runs | Typical use |
| :-: | ------ | ---- | ----------- |
| 1 | **Authorization filters** | They run **first** to determine whether a user is authorized for the current request | Policies, roles, `[Authorize]` |
| 2 | **Resource filters** | They run **right after the authorization filters** and are very useful for **caching and performance** | Response caching, short-circuiting |
| 3 | **Action filters** | They run **right before and after** the action method execution | Logging, timing, validation |
| 4 | **Exception filters** | They are used to handle exceptions **before the response body is populated** | Mapping domain exceptions to `IResult` |
| 5 | **Result filters** | They run **before and after the execution of the action method's result** | Serialization tweaks |

## Execution order

```text
Request
  │
  ├─ Authorization filters  ─────────────► (short-circuit?)
  ├─ Resource filters       ─────────────► (cache hit? stop here)
  ├─ Model binding + validation
  ├─ Action filters   (before)
  │     └─ ACTION METHOD EXECUTES
  ├─ Action filters   (after)
  ├─ Exception filters      ◄── on throw
  ├─ Result filters   (before)
  │     └─ Result executes
  ├─ Result filters   (after)
  └─ Resource filters (after)
       │
    Response
```

> [!warning] Exception filters are narrow
> They catch exceptions from action methods and action filters, but **not** from resource filters, model binding, or middleware. For global error handling use middleware — see [[44 - Error Handling]].

---

**Prev:** [[29 - Attributes]] · **Next:** [[31 - Filter Order]]

#rest-api/filters
