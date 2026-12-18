---
title: تاریخچه‌ی کوتاه Container Technology
lang: fa
dir: rtl
chapter: 3
section: تاریخ Container
tags:
  - docker
  - history
  - namespaces
  - cgroups
created: 2026-11-15
---

> [!abstract] فصل ۰۳ — تاریخ Container
> containerها از Docker قدیمی‌ترند. خط زمانی از **`chroot`** (Unix) شروع می‌شود، از **FreeBSD Jails** و **Solaris Zones** می‌گذرد، به **namespaces** و **cgroups** در kernel می‌رسد — همان دو قطعه‌ای که Docker سرانجام در **2013** آن‌ها را در یک CLI دوستانه بسته‌بندی کرد.

# ۰۳ — تاریخچه‌ی کوتاه Container Technology

> [!quote] از منبع — خط زمانی (تصویر، بازترسیم‌شده)
> اسلاید منبع یک خط زمانی از فناوری isolation است؛ متن تصویر پس از OCR به‌هم‌ریخته است، پس رویدادها در زیر بازسازی شده‌اند.

## 🟩 خط زمانی

| سال | رویداد | چه چیزی را معرفی کرد |
| :--: | ----- | ------------------ |
| 1979 | **Unix `chroot`** | *change root* — محدود کردن یک process به یک زیرپوشه از filesystem |
| 2000 | **FreeBSD Jails** | گسترش `chroot` برای isolation **فایل‌ها + processها + network + userها** |
| 2001 | **Linux VServer** | virtualisation در سطح kernel: پارتیشن‌بندی CPU time، حافظه و شبکه |
| 2004 | **Solaris Zones** | snapshotهایی از یک user-land کامل به‌شکل zone داخل یک Solaris kernel |
| 2004 | **Linux namespaces** | isolation به ازای هر process برای PID، mount، IPC، network، … (پایهٔ containerها) |
| 2006 | **`cgroups` / process containers** (Google) | حسابداری و **محدودسازی** منابع: CPU، حافظه، I/O |
| 2008 | **Red Hat namespaces + cgroups را اضافه کرد** | `LXC` — اولین جعبه‌ابزار قابل‌استفادهٔ «container» که بر آن *دو* قابلیت ساخته شد |
| 2008 | **IBM، LXC را ساخت** | ابزارهای userspace برای cgroups و namespaces ادغام شدند |
| 2013 | **Docker** | *ابزارهای سادهٔ کاربر و imageها* روی LXC → container مدرن |

```text
 1979      2000        2001        2004            2006          2008           2013
chroot ──► Jails ───► VServer ──► Solaris Zones ─► cgroups ───► LXC ───────► Docker
  │          │           │            │                │            │             │
filesystem  files +    resource     whole          resource     namespaces   + images
isolation   process    partitions   user-land      limits       + limits     + CLI
            isolation               snapshots                                + registry
```

> [!info] الگو
> هر گام **یک چیز دیگر که می‌شد ایزوله کرد** را اضافه می‌کرد. `chroot` فایل‌ها را ایزوله کرد، jails processها را، zones یک user-land کامل را، و `cgroups` *سهمیه‌ها* را اضافه کرد. Docker isolation را اختراع نکرد — **مدل توزیع** را اختراع کرد: `Dockerfile` → **image** → **registry**.

> [!note] نام‌ها و تاریخ‌ها
> تاریخ‌های بالا همان‌هایی هستند که معمولاً نقل می‌شوند. فروشندگان مختلف (Google، Red Hat، IBM، Canonical) در همان سال‌ها قطعاتی هم‌پوشان عرضه کردند، به همین دلیل اسلاید اصلی چند مورد را در یک ستون نشان می‌دهد.

> [!tip] چرا این تاریخ امروز مهم است
> **ترکیب 2008** (namespaces + cgroups) همچنان دقیقاً همان چیزی است که وقتی `docker run` را تایپ می‌کنید اجرا می‌شود — ببینید [[01 - What is Docker]]. هر چیزی که Docker بالای آن اضافه کرد *بسته‌بندی و UX* است، نه isolation جدید در kernel.

---

**قبلی:** [[02 - What is a Container]] · **بعدی:** [[04 - Scale Up and Scale Out]]

#docker/history
