---
title: proc - meminfo and cpuinfo
chapter: 4
section: Orientation
tags:
  - linux
  - proc
  - memory
  - cpu
created: 2026-11-27
---

> [!abstract] Chapter 04 — Orientation
> `/proc` is not a directory on disk — it is the **kernel's own window into itself**. `/proc/meminfo` is the authoritative memory inventory, `/proc/cpuinfo` tells you how many CPUs and caches the kernel sees. This chapter reads both files field by field, shows the **one-liners** you actually need (`free -h`, `lscpu`, `awk`), and explains the number that decides whether a server is in trouble: **`MemAvailable`**, not `MemFree`.

# 04 — `/proc/meminfo` and `/proc/cpuinfo`

## 1. What `/proc` is

```text
$ ls /proc | head -8
1
1344
1349
137
139
1435
...
```

| Entry | Meaning |
| ----- | ------- |
| `/proc/<pid>/` | one directory **per running process** (`/proc/1/cmdline`, `/proc/self/`) |
| `/proc/meminfo`, `/proc/cpuinfo` | memory and CPU inventory |
| `/proc/loadavg`, `/proc/uptime` | the same numbers behind `uptime` |
| `/proc/sys/…` | **writable** kernel tunables (`/proc/sys/kernel/hostname`, `vm.swappiness`) |
| `/proc/mounts`, `/proc/filesystems` | what is mounted, what the kernel supports |

Every file is generated **on read**, so `cat /proc/meminfo` twice gives two different snapshots — and costs almost nothing (no disk I/O). For machines, prefer `sysinfo(2)`, `lscpu --json` or `/sys/class/…`; for a human, `/proc` is the ground truth.

```bash
tr '\0' ' ' < /proc/1/cmdline; echo     # /sbin/init   → PID 1's command line
wc -l /proc/meminfo                     # 50           → ~50 fields
```

> [!info] Linux vs other Unixes
> On Linux `/proc` is a pseudo-filesystem (`proc`). You cannot treat it like disk, and you must never write inside `/proc/sys` by hand in a hurry — a wrong echo can take the machine down. That is what `sysctl` and `man 5 proc` are for.

## 2. `/proc/meminfo` — field by field

```text
$ head -3 /proc/meminfo
MemTotal:        7938512 kB
MemFree:         6715184 kB
MemAvailable:    7266508 kB

$ grep -E '^(Buffers|Cached|SwapTotal|SwapFree)' /proc/meminfo
Buffers:           19944 kB
Cached:           728084 kB
SwapTotal:       2097148 kB
SwapFree:        2097148 kB
```

| Field | Meaning | How to use it |
| ----- | ------- | ------------- |
| `MemTotal` | total usable RAM (what the kernel reserved is already subtracted) | capacity of the box |
| `MemFree` | RAM not used **at all** | **almost useless** — Linux uses free RAM as cache |
| `MemAvailable` | an *estimate* of RAM available to a new process **without swapping** | ⭐ **the number to alert on** |
| `Buffers` | block-device metadata cache | small on modern kernels |
| `Cached` | page cache (file contents) | reusable — do not panic |
| `SwapTotal` / `SwapFree` | swap file/partition | `SwapFree` falling = memory pressure |
| `Dirty` | bytes waiting to be written to disk | a large value = a write burst |
| `Slab` / `SReclaimable` | kernel object caches | `SReclaimable` can be reclaimed |
| `HugePages_*` | pre-allocated huge pages | databases, JVMs |

> [!warning] "Linux ate all my RAM"
> `MemFree` small + `Cached` large is **normal and good**: the kernel caches files and returns that RAM the moment a process needs it. Judge memory by `MemAvailable` (or by `used` in `free -h`), never by `MemFree`.
> The real red flags are: `MemAvailable` under a few percent, `SwapFree` falling fast, or `oom-kill` / `Killed process` lines in `dmesg`.

```bash
free -h
#                total        used        free      shared  buff/cache   available
# Mem:           7.6Gi       656Mi       6.4Gi       2.7Mi       772Mi       6.9Gi
# Swap:          2.0Gi          0B       2.0Gi

# the same MemTotal in MiB, straight from /proc
awk '/MemTotal/ {printf "MemTotal = %.1f MiB\n", $2/1024}' /proc/meminfo
# MemTotal = 7752.5 MiB
```

| Command | Shows | When |
| ------- | ----- | ---- |
| `free -h` | total / used / free / buff-cache / available | daily use |
| `free -m -s 2` | the same, refreshing every 2 s | watching a leak |
| `awk … /proc/meminfo` | one exact field, scriptable | monitoring scripts |
| `vmstat 1` | memory **and** paging rate | telling "cache" from "pressure" |
| `ps -eo pid,rss,comm --sort=-rss \| head` | the biggest RSS consumers | find the hog |

> [!info] KiB is not kB
> Every value in `/proc/meminfo` is in **KiB** (1024 bytes) even though the suffix says `kB`. Divide by 1024 for MiB, by 1024² for GiB.

## 3. `/proc/cpuinfo` — how many CPUs do I really have

```text
$ grep -m1 -E '^(processor|model name)' /proc/cpuinfo
processor   : 0
model name  : 13th Gen Intel(R) Core(TM) i7-13650HX

$ grep -c '^processor' /proc/cpuinfo      # number of "CPUs" the kernel reports
20
```

| Field (x86) | Meaning |
| ----------- | ------- |
| `processor` | the logical CPU id — **count these lines** to get schedulable CPUs |
| `model name` | the marketing name of the CPU |
| `cpu cores` | physical cores **per socket** |
| `siblings` ÷ `cpu cores` | > 1 means hyper-threading (SMT) is on |
| `cpu MHz` | current (or nominal) clock — **mutable**, not a spec |
| `cache size` | last-level cache |
| `flags` | CPU features: `vmx`/`svm` (virtualization), `avx2`, `aes`, … |

```bash
grep -c '^processor' /proc/cpuinfo        # 20  → 10 cores × 2 threads
lscpu | head -14
# Architecture:        x86_64
# CPU(s):              20
# Thread(s) per core:  2
# Core(s) per socket:  10
# Socket(s):           1
# Model name:          13th Gen Intel(R) Core(TM) i7-13650HX
```

> [!warning] "CPU(s): 20" ≠ 20 real cores
> `nproc`, `grep -c processor` and `lscpu`'s `CPU(s)` all count **logical** CPUs. With SMT/hyper-threading that is 2× the physical cores. For sizing a worker pool, logical CPUs are usually right; for licensing a database you may need physical cores.

> [!danger] In a container or a VM you see only what the kernel was given
> On a VPS the numbers in `/proc` are the size of the **guest**, not the host — and inside a container some tools still show the *host's* CPU count, which is how a container asks for 64 parallel workers on a 2-core slice and then thrashes. In containers check the cgroup limit instead:
> ```bash
> cat /sys/fs/cgroup/cpu.max                 # cgroup v2:  "200000 100000" = 2 CPUs
> cat /sys/fs/cgroup/cpu/cpu.cfs_quota_us    # cgroup v1
> ```

## 4. The recipe

> [!example] A three-line health check for any Linux box
> ```bash
> uptime                 # load average … and how long it has been up
> free -h                # is it memory, or is it cache?
> lscpu | head -6        # how big is this machine really?
> ```
> ```text
> 13:03:35 up 2 days,  4:11,  1 user,  load average: 0.42, 0.55, 0.61
>                total        used        free      shared  buff/cache   available
> Mem:           7.6Gi       656Mi       6.4Gi       2.7Mi       772Mi       6.9Gi
> CPU(s):         20
> ```
> Load average counts **runnable + uninterruptible** tasks, so compare it with `nproc`, not with 1.0: a load of `20` on a 20-CPU box is saturation, the same `20` on a 2-CPU box is a fire.

> [!success] Recap
> `/proc` = kernel interface, generated on read. `meminfo`: alert on **`MemAvailable`**, ignore `MemFree`, remember KiB. `cpuinfo`: count `processor` lines for logical CPUs; on VPS and containers check the cgroup limit too. `free -h` and `lscpu` are just friendly faces on these two files.

---

**Prev:** [[03 - watch and wc]] · **Index:** [[00 - Index]] · **Next:** [[05 - cp, mv, rm - Moving Around Safely]]

#linux/system/proc
