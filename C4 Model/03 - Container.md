---
title: Container
chapter: 3
section: Containers
tags:
  - c4-model
  - container
  - deployment
created: 2026-11-15
---

> [!abstract] Chapter 3 — Containers
> In the C4 model a **container** represents **an application or a data store** — something that **must be running** for the overall software system to work. It is **not** a Docker container.

# 3 — Container

> [!danger] Not Docker!
> "Container" here has **nothing to do with Docker**. A Docker container is one possible way to *package and run* a C4 container. The C4 container is the **run time unit** — a process, an app, a database, a store.

## The definition

> [!quote] Verbatim
> In the C4 model, **a container represents an application or a data store**. A container is **something that needs to be running** in order for the overall software system to work.

## What makes something a container

| Test | Question to ask | If yes |
| ---- | --------------- | ------ |
| **Runtime** | Does it need to be **running** for the system to work? | It is a candidate container |
| **Deployable / runnable** | Can it be **deployed, restarted or scaled on its own**? | It is a container |
| **Boundary** | Does the system have **data or logic living inside it**? | It is a container |
| **Ownership** | Do you **own / configure** it, even if hosted? | It is a container (see [[05 - Container - Questions and Answers]]) |

## Containers in a typical web system

```text
                          ┌──────────────────────────────┐
     [Person]  ──────────►│  Web Application  [Container] │
                          └──────────────┬───────────────┘
                                         │ JDBC / TCP
                          ┌──────────────▼───────────────┐
                          │  Database         [Container] │
                          └──────────────────────────────┘
```

> [!info] Why "container" and not "process" / "app" / "server"
> Terms like **"process"**, **"application"**, **"app"**, **"server"**, **"deployable unit"** all have associated implications, so the name **"container"** was chosen **as a generic way to describe** something in which components live.
>
> While many teams successfully use the C4 model as is, **feel free to change the terminology** if needed.

> [!tip] The test that settles arguments
> "Would I **restart** it, **scale** it, or **monitor** it separately?" If yes → it is a C4 container. If it only exists at compile time (a JAR, a DLL, a NuGet package) → it is **not**.

> [!example] Containers in a .NET shop
> A **Blazor / ASP.NET Core API** (one container), a **background worker / hosted service** (a second container), a **SQL Server database** (a third), a **Redis cache** (a fourth), an **Azure Blob Storage account** (a fifth), and the **SPA** served to the browser (a sixth).

> [!info] Next
> The catalogue of container kinds → [[04 - Container Types]].

---

**Prev:** [[02 - Abstraction]] · **Index:** [[00 - Index]] · **Next:** [[04 - Container Types]]

#c4-model/container
