---
title: Virtual Machines vs Containers
chapter: 6
section: Virtual Machines vs Containers
tags:
  - docker
  - virtualization
  - containers
  - hypervisor
created: 2026-11-15
---

> [!abstract] Chapter 06 — Virtual Machines vs Containers
> A virtual machine virtualises **hardware** and boots a **full guest OS**. A container virtualises the **operating system** and shares the host kernel. Same goal — isolation — two very different layers.

# 06 — Virtual Machines vs Containers

> [!quote] From the source — the two stacks (picture, re-traced)
> **Virtual Machine:** App 1 / App 2 → Bins/Libs, Bins/Libs → **Hypervisor** → **Host OS** → Hardware.
> **Containers:** App 1 / App 2 → Bins/Libs, Bins/Libs → **Container Engine** → **Host OS** → Hardware.

## 🟧 1. The two stacks, side by side

```text
        VIRTUAL MACHINES                          CONTAINERS
  ┌───────────┐ ┌───────────┐              ┌───────────┐ ┌───────────┐
  │   App 1   │ │   App 2   │              │   App 1   │ │   App 2   │
  ├───────────┤ ├───────────┤              ├───────────┤ ├───────────┤
  │ Bins/Libs │ │ Bins/Libs │              │ Bins/Libs │ │ Bins/Libs │
  ├───────────┤ ├───────────┤              └─────┬─────┘ └─────┬─────┘
  │  Guest OS │ │  Guest OS │   ← full OS        │             │
  ├───────────┴─┴───────────┤                    ▼             ▼
  │        Hypervisor       │              ┌───────────────────────┐
  ├─────────────────────────┤              │   Container Engine    │
  │         Host OS         │              ├───────────────────────┤
  ├─────────────────────────┤              │        Host OS        │
  │        Hardware         │              ├───────────────────────┤
  └─────────────────────────┘              │       Hardware        │
                                           └───────────────────────┘
  each VM: GBs, boots in minutes           each container: MBs, starts in ms
```

| | **Virtual machine** | **Container** |
| --- | --- | --- |
| What is virtualised | CPU, RAM, disk, NIC — **hardware** | the **OS** (namespaces + cgroups) |
| Guest OS | one per VM | none — the **host kernel** is shared |
| Size | gigabytes | megabytes (plus the base image) |
| Start-up | tens of seconds to minutes | milliseconds |
| Isolation strength | **strong** — a hardware boundary | good, but a **kernel** boundary |
| Density per host | a handful | dozens to hundreds |
| Typical unit | `qcow2` / `vhdx` disk image | `image:tag` |
| Best for | different kernels, untrusted tenants, legacy OS | one app per unit, microservices, CI |

## 🟧 2. Why “share the kernel” is the whole difference

> [!info] The mechanism
> A hypervisor emulates a machine so that a **whole OS** can boot on top of it. A container engine does not emulate anything: it starts a normal process and gives it a **restricted view** (`namespaces`) and a **resource budget** (`cgroups`) — see [[01 - What is Docker]].

> [!danger] The isolation trade-off
> A kernel bug or a bad `--privileged` flag can be a container escape. VMs are the safer boundary when the tenants are **not trusted**. Stronger container boundaries (Kata Containers, gVisor, Firecracker micro-VMs) exist exactly to close this gap — note that they put a real VM back *behind* the container interface.

> [!warning] “Containers are lighter VMs” is the wrong mental model
> Containers **do not** run an OS. An `ubuntu:24.04` container is the Ubuntu **user-land** on the *host's* kernel. You cannot change the kernel inside it, and `uname -r` shows the host's version.

## 🟧 3. They are complementary, not competitors

```text
   your laptop / cloud node
   └── hypervisor
        └── VM  (the Docker host)
             └── Docker Engine
                  ├── container: api
                  ├── container: postgres
                  └── container: redis
```

> [!success] Rule of thumb
> **Use containers for packaging and density, use VMs for boundaries and different kernels.** In practice, containers run *inside* VMs — which is exactly what Docker Desktop (macOS / Windows) and every cloud Kubernetes node do.

---

**Prev:** [[05 - Docker Use Cases]] · **Next:** [[07 - Docker Components and CLI]]

#docker/virtualization
