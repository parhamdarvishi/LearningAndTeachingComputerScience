---
title: Virtual Machineها در برابر Containerها
lang: fa
dir: rtl
chapter: 6
section: Virtual Machines در برابر Containers
tags:
  - docker
  - virtualization
  - containers
  - hypervisor
created: 2026-11-15
---

> [!abstract] فصل ۰۶ — Virtual Machines در برابر Containers
> یک virtual machine **سخت‌افزار** را virtualise می‌کند و یک **guest OS کامل** را boot می‌کند. یک container **operating system** را virtualise می‌کند و kernel مربوط به host را به اشتراک می‌گذارد. هدف یکی است — isolation — اما دو لایهٔ بسیار متفاوت.

# ۰۶ — Virtual Machines در برابر Containers

> [!quote] از منبع — دو stack (تصویر، بازترسیم‌شده)
> **Virtual Machine:** App 1 / App 2 → Bins/Libs، Bins/Libs → **Hypervisor** → **Host OS** → Hardware.
> **Containers:** App 1 / App 2 → Bins/Libs، Bins/Libs → **Container Engine** → **Host OS** → Hardware.

## 🟧 ۱. دو stack، کنار هم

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
| چه چیزی virtualise می‌شود | CPU، RAM، دیسک، NIC — **سخت‌افزار** | **OS** (namespaces + cgroups) |
| Guest OS | یکی به ازای هر VM | هیچ — **kernel مربوط به host** مشترک است |
| اندازه | گیگابایت‌ها | مگابایت‌ها (به‌علاوهٔ image پایه) |
| راه‌اندازی | ده‌ها ثانیه تا دقیقه | milliseconds |
| قدرت isolation | **قوی** — یک مرز سخت‌افزاری | خوب، اما یک مرز **kernel** |
| چگالی به ازای host | چندتا | ده‌ها تا صدها |
| واحد معمول | دیسک image `qcow2` / `vhdx` | `image:tag` |
| بهترین کاربرد | kernelهای متفاوت، tenantهای غیرقابل‌اعتماد، OSهای legacy | یک اپلیکیشن به ازای هر واحد، microserviceها، CI |

## 🟧 ۲. چرا «اشتراک kernel» تمام تفاوت است

> [!info] سازوکار
> یک hypervisor یک ماشین را شبیه‌سازی می‌کند تا یک **OS کامل** بتواند روی آن boot شود. یک container engine چیزی را شبیه‌سازی نمی‌کند: یک process معمولی را راه می‌اندازد و به آن یک **نمای محدود** (`namespaces`) و یک **بودجهٔ منابع** (`cgroups`) می‌دهد — ببینید [[01 - What is Docker]].

> [!danger] معاملهٔ isolation
> یک باگ kernel یا یک flag بد `--privileged` می‌تواند به container escape منجر شود. VMها وقتی tenantها **قابل‌اعتماد نیستند** مرز امن‌تری هستند. مرزهای قوی‌تر container (Kata Containers، gVisor، micro-VMهای Firecracker) دقیقاً برای بستن این شکاف وجود دارند — دقت کنید که آن‌ها یک VM واقعی را *پشت* رابط container برمی‌گردانند.

> [!warning] «Containerها VMهای سبک‌ترند» مدل ذهنی اشتباهی است
> containerها OS اجرا **نمی‌کنند**. یک container `ubuntu:24.04` همان **user-land** مربوط به Ubuntu روی kernel **host** است. نمی‌توانید kernel را داخل آن تغییر دهید، و `uname -r` نسخهٔ host را نشان می‌دهد.

## 🟧 ۳. این‌ها مکمل‌اند، نه رقیب

```text
   your laptop / cloud node
   └── hypervisor
        └── VM  (the Docker host)
             └── Docker Engine
                  ├── container: api
                  ├── container: postgres
                  └── container: redis
```

> [!success] قاعده‌ی سرانگشتی
> **برای بسته‌بندی و چگالی از container استفاده کنید، برای مرزها و kernelهای متفاوت از VM استفاده کنید.** در عمل، containerها *داخل* VMها اجرا می‌شوند — دقیقاً همان کاری که Docker Desktop (روی macOS / Windows) و هر node از Kubernetes ابری انجام می‌دهند.

---

**قبلی:** [[05 - Docker Use Cases]] · **بعدی:** [[07 - Docker Components and CLI]]

#docker/virtualization
