---
title: What is a Container
chapter: 2
section: Foundations
tags:
  - docker
  - foundations
  - containers
created: 2026-11-15
---

> [!abstract] Chapter 02 — Foundations
> A container is an **on-demand unit** built to deploy a specific application — and the whole point of it is to **guarantee** that whatever is built once can be run by anyone, whatever their OS and whatever dependencies they do or do not have.

# 02 — What is a Container

> [!quote] From the source — definition
> An on-demand unit that may be developed to deploy a specific application or environment is called a **“Docker Container.”** To fully satisfy the criteria from an operating system perspective, it might be an Ubuntu container, CentOS container, etc.

## 🟩 1. The problem the container solves

> [!quote] From the source
> In other words, I want to find a way to guarantee that, once my application is built, **anyone can use it — regardless of the OS they are using, the version of the dependency they have, or even if they have it or not.**

| “It works on my machine” cause | How a container removes it |
| ------------------------------ | -------------------------- |
| different **OS version** | the base image pins the OS user-land (`ubuntu:24.04`, `alpine:3.20`, …) |
| different **dependency version** | dependencies are copied into the image at build time, fixed by a digest |
| dependency **not installed at all** | nothing is installed on the host; the image carries everything |
| different **environment variables / config** | `ENV` in the Dockerfile plus compose/env files make it explicit |
| “someone **patched** the shared server” | the host is shared only for the kernel; the rest is the image |

```text
   dev machine                 CI runner                 production
   ┌──────────┐               ┌──────────┐              ┌──────────┐
   │  image   │  ── same ──►  │  image   │  ── same ─►  │  image   │
   │  :1.4.2  │   digest      │  :1.4.2  │   digest     │  :1.4.2  │
   └──────────┘               └──────────┘              └──────────┘
```

> [!info] “On-demand”
> The container is created **when it is needed** and thrown away afterwards. You do not provision it weeks in advance and you do not repair it: you **replace** it with a fresh one from the image. That is why “pets vs cattle” is a common way to describe containers.

## 🟩 2. Container vs image vs process

| Concept | What it is | Lifetime |
| ------- | ---------- | -------- |
| **Image** | a read-only, layered package (filesystem + config) | long — stored in a registry |
| **Container** | a *running instance* of an image plus a writable layer | short — seconds to months |
| **Process** | what is actually executing inside the container | as long as the entrypoint runs |

> [!tip] The rule that keeps it simple
> **If the main process exits, the container exits.** A container is not a “server that stays up”; it is a wrapper around one foreground process. That is why `nginx` runs in the foreground and why a database container is one process.

> [!warning] “Ubuntu container” does not mean “a full Ubuntu machine”
> An `ubuntu` container is the Ubuntu **user-land** (packages, `/etc`, libraries) on top of the **host's** kernel. You cannot load a different kernel module in it, and it is not a virtual machine — see [[06 - Virtual Machines vs Containers]].

> [!success] Recap
> A container = **an isolated process** + **an image's filesystem** + **a writable layer**. It exists to make the build reproducible and portable: *build once, run anywhere* ([[01 - What is Docker]]).

---

**Prev:** [[01 - What is Docker]] · **Next:** [[03 - Brief History of Container Technology]]

#docker/containers
