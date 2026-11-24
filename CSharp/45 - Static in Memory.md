---
title: Static in Memory
chapter: 45
section: Runtime, Memory and Interviews
tags:
  - csharp
  - static
  - memory
created: 2026-11-14
---

> [!abstract] Chapter 45 — Runtime, Memory and Interviews
> Why static classes are needed, **where** static members live, and the **performance** argument for them.

# 45 — Static in Memory

Translated from the Persian source:

> [!info] Why do we need a static class?
> A static class is **stateless**: by definition it is not meant to have behaviour of its own. As noted, a static class is **autonomous and independent** — it has **no dependency** on other objects. Therefore the **best place to define helper methods** that are used by other members is a static class.

> [!quote] The performance rationale
> In an application, **helper methods are called repeatedly** and must be **quickly available**. Removing at least one step — **creating an instance of the class** — improves **efficiency** here.

## Where static data lives

```text
  ┌────────────────────────── Application Domain ──────────────────────────┐
  │                                                                        │
  │  ┌── High-Frequency Heap ──┐   ┌─────────── Loader Heap ───────────┐  │
  │  │  Gen 0 objects          │   │  type metadata (System.Type)      │  │
  │  │  Gen 1 / Gen 2 objects  │   │  method tables (JIT code, vtables)│  │
  │  └─────────────────────────┘   │  STATIC FIELDS (per closed type)  │  │
  │                                └───────────────────────────────────┘  │
  └────────────────────────────────────────────────────────────────────────┘
```

| Storage | Holds | Lifetime |
| ------- | ----- | -------- |
| **Stack** | locals, parameters | the method call |
| **Managed heap (Gen 0/1/2)** | `new` objects (reference types) | until collected |
| **Loader heap** | type metadata, method tables, **static fields** | until the load context is unloaded |
| **AppDomain / AssemblyLoadContext** | statics of types loaded in it | as long as the context lives |

> [!warning] Static fields and the garbage collector
> - A **static field is a GC root**: whatever it references is **never collected** while the type is loaded — a classic **memory-leak** shape (`static List<T>` caches, static event subscriptions).
> - Static **state is shared by every thread** — writes need synchronisation ([[40 - Lock, Covariance and Contravariance#Lock|lock]]).
> - Statics are **per assembly load context**; in ASP.NET Core / plugins, reloading a context gives fresh statics — which is why caching in statics can behave unexpectedly.

> [!tip] Static class vs instance class
> | Need | Use |
> | ---- | --- |
> | pure functions / helpers / constants | **static class** |
> | any state per object | normal class |
> | testability with mocking | normal class + interface |
>
> Static classes are the fastest to call, but the **hardest to mock**. In modern C# the usual compromise is a tiny static wrapper over an injectable service.

> [!info] Related
> [[16 - Static]] · [[18 - Static Constructors]] · [[23 - Partial, Sealed and Static Classes]]

---

**Prev:** [[44 - Interview Questions]] · **Next:** [[46 - Style Snippet]]

#csharp/static
