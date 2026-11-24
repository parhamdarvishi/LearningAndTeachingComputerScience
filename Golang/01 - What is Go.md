---
title: What is Go
chapter: 1
section: Introduction to Go
tags:
  - golang
  - go
  - history
  - introduction
created: 2026-11-15
---

> [!abstract] Chapter 01 — Introduction to Go
> **Go** (or **Golang**) is a modern, compiled, statically typed programming language created at **Google** in **2007** and released publicly in **2009**. It was designed for **large-scale software development**, combining **efficiency** with **simplicity** — and it now sits behind a large part of the cloud, DevOps and distributed-systems world.

# 01 — What is Go

## References

> [!quote] Source references
> - [go.dev](https://go.dev/) — the official site
> - [GeeksforGeeks — Go Language](https://www.geeksforgeeks.org/go-language/go/)
> - [Go for DevOps (Packt)](https://github.com/PacktPublishing/Go-for-DevOps)
> - [refactoring.guru](https://refactoring.guru/)
> - [goinaction (Manning source code)](https://github.com/goinaction)
> - [golangbot.com](https://golangbot.com)
> - [roadmap.sh/golang](https://roadmap.sh/golang)

## Definition

> [!quote] From the source
> Go (or **Golang**) is a modern programming language developed by **Google**, designed for building **fast** and **reliable applications**, especially in **cloud**, **DevOps**, and **distributed systems**.

## History

| Year | Milestone |
| :--: | --------- |
| **2007** | Created at **Google** by **Robert Griesemer**, **Rob Pike** and **Ken Thompson** |
| **2009** | Announced publicly |
| **2012** | **Go 1.0** released |
| **2014** | Docker adoption — containers written in Go |
| **2016** | Kubernetes rise — cloud orchestration written in Go |
| **Go 1.11** | **Modules** (`go.mod`) introduced |
| **Go 1.18** | **Generics** introduced |
| **Today** | De-facto standard for cloud-native tooling |

```text
2007 ──── 2009 ──────── 2012 ────────── 2014 ─────── 2016 ────────── 2018 ────── 2022 ────►
born at   public         Go 1.0         Docker       Kubernetes       modules      generics
Google    announcement   released        adoption     dominates        (Go 1.11)    (Go 1.18)
```

> [!info] Designed for large-scale software
> Go was explicitly created to solve the problems Google had with **build times**, **dependency management** and **readability** in very large codebases. Every design decision (no inheritance, no exceptions, one obvious way to format code) is a consequence of that goal.

## The timeline

> [!example] Go timeline — history and growth
> | Year | Event |
> | :--: | ----- |
> | 2009 | Created by Google / public announcement |
> | 2012 | **GO 1.0** — public release |
> | 2014 | **Docker** adoption |
> | 2016 | **Kubernetes** rise |
> | Today | **Cloud-native standard** |

## Who uses Go

> [!example] Big tech companies that rely on Go
> - **Google** — uses Go for services **behind YouTube and Google Cloud**.
> - **Uber** — moved parts of their **real-time ride systems** to Go for speed.
> - **Netflix** — uses it for server-side services that need quick responses.
> - **Dropbox** — rewrote key infrastructure in Go to handle **millions of file syncs per second**, and more.

## Why Go exists — in one picture

```text
   ┌───────────────────────────────┐
   │  Compiled & Fast              │
   │  Statically Typed             │
   │  Readable Syntax              │
   │  Strong open-source ecosystem │
   └───────────────────────────────┘
```

> [!tip] The four promises
> Go promises exactly four things, and it delivers all four: **speed of a compiled language**, **safety of a static type system**, **syntax a beginner can read in a day**, and **a standard library + module ecosystem that needs no framework to be productive**.

---

**Index:** [[00 - Index]] · **Next:** [[02 - Why Learn Go]]

#go/introduction/history
