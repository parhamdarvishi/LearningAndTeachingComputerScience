---
title: What is Docker
chapter: 1
section: Foundations
tags:
  - docker
  - foundations
  - namespaces
  - cgroups
created: 2026-11-15
---

> [!abstract] Chapter 01 — Foundations
> Docker is an **open platform for developing, shipping and running applications**: it separates the application from the infrastructure, and it is built — at the kernel level — on two Linux features: **namespaces** and **cgroups**.

# 01 — What is Docker

> [!quote] From the source — definition
> **What is Docker?** Docker is an open platform for **developing, shipping, and running** applications. Docker enables you to separate your applications from your infrastructure so you can deliver software quickly.

> [!quote] From the source — the Persian passage, translated
> *“Docker is generally built on two capabilities: `namespace` and `cgroup`. The `namespace` part helps us with management (isolation), and the `cgroup` part helps us with resources.”*

## 🟦 1. Two kernel features behind Docker

Docker is not a hypervisor and it does not create virtual machines. It is a **user-land tool** that asks the Linux kernel for two things:

| Kernel feature | Question it answers | What Docker uses it for |
| -------------- | ------------------- | ----------------------- |
| **`namespaces`** | *What can this process **see**?* | isolation of PID, network, mount, UTS, IPC, user and cgroup views — the container gets its own “private” view of the OS |
| **`cgroups`** (control groups) | *How much can this process **use**?* | limits and accounting of CPU, memory, block I/O and PIDs — the container cannot starve the host |

```text
        ┌──────────────────────────── host kernel ────────────────────────────┐
        │                                                                    │
        │   namespaces  ──►  isolation      ("I only see my own processes,   │
        │                     (visibility)    network, filesystem, hostname")│
        │                                                                    │
        │   cgroups     ──►  resource       ("I can use at most 0.5 CPU      │
        │                     control         and 256 MB of RAM")            │
        └────────────────────────────┬───────────────────────────────────────┘
                                     │
                    Docker Engine (dockerd) + containerd + runc
                                     │
                     container = process (or a few) + config
```

> [!info] Why this matters
> Because a container is just a **process with a restricted view and a resource budget**, it starts in **milliseconds** and has almost no overhead — there is no guest OS to boot, unlike a virtual machine. See [[06 - Virtual Machines vs Containers]].

> [!tip] One-sentence mental model
> A container is **not** a tiny machine; it is a **normal Linux process** that has been lied to about how much of the machine exists.

## 🟦 2. What “separate your applications from your infrastructure” means

```text
   without Docker                          with Docker
   ─────────────────                       ────────────
   app  ─┐                                 app  ─┐
   libs ─┤  depends on the host:           libs ─┤  shipped inside the image
   OS   ─┘  its distro, its patches,        OS   ─┘  (a minimal, pinned base)
            its installed runtimes                │
                                                  ▼
                                        any host that runs Docker
```

The build produces **one artifact** — the image — and everything the application needs is inside it. The host only has to provide the **kernel** and a **container runtime**.

## 🟦 3. Build Once, Run Anywhere

> [!quote] From the source
> **Build Once, Run Anywhere**

| Word | Meaning in practice |
| ---- | ------------------- |
| **Build once** | `docker build` runs on the developer machine or in CI; the result is an immutable **image** with a digest |
| **Run anywhere** | the *same* image runs on a laptop, a test server, a Raspberry Pi or a Kubernetes node — only the **platform variant** of the base image differs (see [[10 - Docker Terminology and Taxonomy]]) |

> [!warning] “Anywhere” still means “a Linux kernel”
> On Windows and macOS, Docker Desktop runs containers inside a **lightweight Linux VM**; the image itself is still a Linux image. Windows containers exist, but they need a Windows kernel and the *Windows container* mode.

> [!success] Recap
> Docker = **namespaces** (isolation) + **cgroups** (resource control) + **images** (packaging) + **a runtime** (start/stop). Everything else in this folder is a detail of one of those four.

---

**Next:** [[02 - What is a Container]]

#docker/foundations
