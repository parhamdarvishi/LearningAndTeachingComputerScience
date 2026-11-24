---
title: Brief History of Container Technology
chapter: 3
section: Container History
tags:
  - docker
  - history
  - namespaces
  - cgroups
created: 2026-11-15
---

> [!abstract] Chapter 03 — Container History
> Containers are older than Docker. The timeline runs from **`chroot`** (Unix), through **FreeBSD Jails** and **Solaris Zones**, to kernel **namespaces** and **cgroups** — the two pieces Docker finally wrapped in a friendly CLI in **2013**.

# 03 — Brief History of Container Technology

> [!quote] From the source — the timeline (picture, re-traced)
> The source slide is a timeline of isolation technology; the text of the picture is garbled after OCR, so the events are reconstructed below.

## 🟩 Timeline

| Year | Event | What it introduced |
| :--: | ----- | ------------------ |
| 1979 | **Unix `chroot`** | *change root* — confine a process to a subdirectory of the filesystem |
| 2000 | **FreeBSD Jails** | expand `chroot` to isolate **files + processes + network + users** |
| 2001 | **Linux VServer** | kernel-level virtualisation: partitioning of CPU time, memory and networking |
| 2004 | **Solaris Zones** | snapshots of a whole user-land as zones inside one Solaris kernel |
| 2004 | **Linux namespaces** | per-process isolation of PID, mount, IPC, network, … (the base of containers) |
| 2006 | **`cgroups` / process containers** (Google) | accounting and **limiting** of resources: CPU, memory, I/O |
| 2008 | **Red Hat adds namespaces + cgroups** | `LXC` — the first usable “container” toolbox built on the *two* features |
| 2008 | **IBM creates LXC** | userspace tools merged for cgroups and namespaces |
| 2013 | **Docker** | *simple user tools and images* on top of LXC → the modern container |

```text
 1979      2000        2001        2004            2006          2008           2013
chroot ──► Jails ───► VServer ──► Solaris Zones ─► cgroups ───► LXC ───────► Docker
  │          │           │            │                │            │             │
filesystem  files +    resource     whole          resource     namespaces   + images
isolation   process    partitions   user-land      limits       + limits     + CLI
            isolation               snapshots                                + registry
```

> [!info] The pattern
> Every step added **one more thing that could be isolated**. `chroot` isolated files, jails isolated processes, zones isolated a whole user-land, and `cgroups` added *quotas*. Docker did not invent isolation — it invented the **distribution model**: `Dockerfile` → **image** → **registry**.

> [!note] Names and dates
> The dates above are the widely cited ones. Different vendors (Google, Red Hat, IBM, Canonical) shipped overlapping pieces in the same years, which is why the original slide shows several items in the same column.

> [!tip] Why the history matters today
> The **2008 combination** (namespaces + cgroups) is still exactly what runs when you type `docker run` — see [[01 - What is Docker]]. Everything Docker added on top is *packaging and UX*, not new kernel isolation.

---

**Prev:** [[02 - What is a Container]] · **Next:** [[04 - Scale Up and Scale Out]]

#docker/history
