---
title: Docker چیست
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - docker
  - foundations
  - namespaces
  - cgroups
created: 2026-11-15
---

> [!abstract] فصل ۰۱ — مبانی
> Docker یک **پلتفرم باز برای توسعه، توزیع و اجرای اپلیکیشن‌ها** است: اپلیکیشن را از زیرساخت جدا می‌کند و — در سطح kernel — بر دو قابلیت Linux ساخته شده است: **namespaces** و **cgroups**.

# ۰۱ — Docker چیست

> [!quote] از منبع — تعریف
> **Docker چیست؟** Docker یک پلتفرم باز برای **توسعه، توزیع و اجرای** اپلیکیشن‌ها است. Docker به شما اجازه می‌دهد اپلیکیشن‌هایتان را از زیرساخت جدا کنید تا بتوانید نرم‌افزار را سریع تحویل دهید.

> [!quote] از منبع — متن فارسی، ترجمه‌شده
> *«Docker به‌طور کلی روی دو قابلیت ساخته شده است: `namespace` و `cgroup`. بخش `namespace` به ما در مدیریت (isolation) کمک می‌کند، و بخش `cgroup` به ما در منابع کمک می‌کند.»*

## 🟦 ۱. دو قابلیت kernel پشت Docker

Docker یک hypervisor نیست و virtual machine نمی‌سازد. این یک **ابزار user-land** است که دو چیز از Linux kernel می‌خواهد:

| قابلیت kernel | سؤالی که پاسخ می‌دهد | Docker از آن چه استفاده‌ای می‌کند |
| -------------- | ------------------- | ----------------------- |
| **`namespaces`** | *این process چه چیزهایی را می‌تواند **ببیند**؟* | isolation نمای PID، network، mount، UTS، IPC، user و cgroup — container نمای «خصوصی» خودش را از OS می‌گیرد |
| **`cgroups`** (control groups) | *این process چقدر می‌تواند **استفاده کند**؟* | محدودسازی و حسابداری CPU، حافظه، block I/O و PIDها — container نمی‌تواند host را گرسنه بگذارد |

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

> [!info] چرا این مهم است
> چون container فقط یک **process با نمای محدود و بودجهٔ منابع** است، در حد **milliseconds** راه می‌افتند و تقریباً هیچ overhead ندارد — برخلاف virtual machine، هیچ guest OSای برای boot کردن وجود ندارد. ببینید [[06 - Virtual Machines vs Containers]].

> [!tip] مدل ذهنی یک‌جمله‌ای
> container یک ماشین کوچک **نیست**؛ یک **process معمولی Linux** است که به آن دروغ گفته شده که چقدر از ماشین وجود دارد.

## 🟦 ۲. «اپلیکیشن‌هایت را از زیرساخت جدا کن» یعنی چه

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

build **یک artifact** تولید می‌کند — image — و هر چیزی که اپلیکیشن نیاز دارد داخل آن است. host فقط باید **kernel** و یک **container runtime** فراهم کند.

## 🟦 ۳. Build Once, Run Anywhere

> [!quote] از منبع
> **Build Once, Run Anywhere**

| واژه | معنا در عمل |
| ---- | ------------------- |
| **Build once** | `docker build` روی ماشین توسعه‌دهنده یا در CI اجرا می‌شود؛ نتیجه یک **image** تغییرناپذیر با یک digest است |
| **Run anywhere** | همان image روی laptop، سرور تست، Raspberry Pi یا یک node از Kubernetes اجرا می‌شود — فقط **variant پلتفرم** از image پایه فرق می‌کند (ببینید [[10 - Docker Terminology and Taxonomy]]) |

> [!warning] «هر جا» همچنان یعنی «یک Linux kernel»
> روی Windows و macOS، Docker Desktop کانتینرها را داخل یک **Linux VM سبک** اجرا می‌کند؛ خود image همچنان یک Linux image است. Windows containerها وجود دارند، اما به Windows kernel و حالت *Windows container* نیاز دارند.

> [!success] خلاصه
> Docker = **namespaces** (isolation) + **cgroups** (کنترل منابع) + **images** (بسته‌بندی) + **یک runtime** (start/stop). هر چیز دیگری در این پوشه جزئیاتی از یکی از این چهار مورد است.

---

**بعدی:** [[02 - What is a Container]]

#docker/foundations
