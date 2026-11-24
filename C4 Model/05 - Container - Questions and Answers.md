---
title: Container — Questions and Answers
chapter: 5
section: Containers
tags:
  - c4-model
  - container
  - faq
  - nuance
created: 2026-11-15
---

> [!abstract] Chapter 5 — Containers
> The three recurring questions about the container abstraction: **is a web application one container or two?**, **is a JAR / assembly / DLL a container?**, and **should hosted data services (S3, RDS, Azure SQL) be modelled as systems or containers?**

# 5 — Container — Questions and Answers

## Q1 — Web applications: one container or two?

> [!question] Is a web application one container or two?
> **That's two containers.**

> [!info] Why two
> The **server-side** part (the API / the server-rendered app) and the **client-side** part (the single-page application running in the browser) are **different processes**, **deployed separately**, and **run on different machines**. Under the "would I restart / scale it separately?" test in [[03 - Container]], the answer is yes for both — so they are two containers.

> [!example] In a container diagram
> ```text
> [Person] ──► SP Application [Container: Blazor WASM]
>                    │ makes API calls
>                    ▼
>              API Application [Container: ASP.NET Core]
> ```

## Q2 — Is a JAR, assembly, DLL or module a container?

> [!question] Is a Java JAR, C# assembly, DLL, module, etc a container?
> **Typically not.**

> [!quote] The distinction
> A container is a **runtime construct**, like an application; whereas **Java JAR files, C# assemblies, DLLs, modules** are used to **organise the code within those applications**.

| Artifact | Runtime construct? | Level in C4 |
| -------- | ------------------ | ----------- |
| An **application / API process** | ✅ yes | **Container** |
| A **database** | ✅ yes | **Container** |
| A **JAR / DLL / assembly / NuGet package** | ❌ no — it is *loaded* | **Code** (or packaging concern) |
| A **module** (F#, Haskell, Java module) | ❌ no — logical grouping | **Component** or **Code** |

> [!warning] How many artifacts per container is orthogonal
> How components are packaged — **one component vs many components per JAR file, DLL, shared library, etc** — is an **orthogonal concern**. You can change it without changing the architecture. Do not let packaging choices leak into the diagram.

## Q3 — Should data storage services be a system or a container?

> [!question] Should services like Amazon S3, Amazon RDS, Azure SQL Database or a CDN be shown as software systems or containers?
> **Treat them as containers** — because they are an integral part of your software architecture, even though they are hosted elsewhere.

> [!quote] The reasoning
> A frequently asked question is whether services like **Amazon S3**, **Amazon RDS**, **Azure SQL Database**, content delivery networks, etc should be shown as software systems or containers. After all, these are **external services that most of us don't own or run ourselves**.
>
> If you're building a software system that is using **Amazon S3** for storing data, it's true that you **don't run S3 yourself**, but you **do have ownership and responsibility for the buckets you are using**. Similarly with **Amazon RDS**, you have (more or less) **complete control over any database schemas that you create**. For this reason, **treat them as containers** because they are an **integral part of your software architecture**, although they are hosted elsewhere.

## The ownership rule

> [!important] Own the configuration → it is a container
> The dividing line is **responsibility**, not **who owns the hardware**:
>
> | Situation | Model it as |
> | --------- | ----------- |
> | You define the buckets, schemas, indexes, retention, access policies | **Container** of your system |
> | A third party owns the whole service and you only call its API | **Software system (external)**, a person/system in the context diagram |

```text
 Your system                                Third party
 ─────────────────────────────────────      ──────────────────────────────
 [Blob Storage]  [SQL Database]   ── API ──► [E-mail System]   [Mainframe
   you own the      you own the               they own the      Banking System]
   buckets          schema                    mailboxes         they own the data
   ⇒ Container      ⇒ Container                ⇒ External system
```

> [!tip] Why it matters
> Containers are **inside the boundary of your architecture** and therefore eligible for *latency, backup, cost, ownership and security* discussions. Anything you merely consume belongs **outside**, and gets a single box in the **system context** diagram.

> [!info] Next
> The level below a container → [[06 - Component]].

---

**Prev:** [[04 - Container Types]] · **Index:** [[00 - Index]] · **Next:** [[06 - Component]]

#c4-model/container-faq
