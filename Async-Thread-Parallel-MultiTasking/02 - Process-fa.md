---
title: Process
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - async
  - process
  - operating-system
created: 2026-11-15
---

> [!abstract] فصل ۰۲ — مبانی
> یک **process** همان چیزی است که سیستم‌عامل وقتی یک application را اجرا می‌کنید می‌سازد. آن را یک <mark>container</mark> در نظر بگیرید که هر <mark>resource</mark>ی را که application استفاده و در حین اجرا نگه می‌دارد، در خود دارد.

# ۰۲ — Process

## تعریف

> [!quote] از منبع
> وقتی یک application را اجرا می‌کنید، مثلاً یک IDE یا editor، سیستم‌عامل برای آن application **یک process راه می‌اندازد**. می‌توانید یک process را **مثل یک container** در نظر بگیرید که همهٔ **resource**هایی را که یک application در حین اجرا استفاده و نگه می‌دارد در خود دارد.

## ایده در یک تصویر

```text
           ┌──────────────────────── Process ────────────────────────┐
           │                                                         │
           │   ┌──────────────┐   ┌──────────────┐   ┌────────────┐   │
   you ──► │   │   Code       │   │    Data      │   │  Handles   │   │
  launch   │   └──────────────┘   └──────────────┘   └────────────┘   │
   it      │    instructions      globals/heap      files, sockets    │
           │                                                         │
           │   ┌──────────────────────────────────────────────────┐   │
           │   │  Threads — at least one (the main thread)        │   │
           │   └──────────────────────────────────────────────────┘   │
           └─────────────────────────────────────────────────────────┘
```

| ویژگی | معنا |
| -------- | ------- |
| **Container** | process مالک resourceهاست؛ کد *داخل* آن اجرا می‌شود |
| **Isolation** | دو process نمی‌توانند مستقیم به حافظهٔ هم دست برسند — به IPC نیاز دارند |
| **حداقل یک thread** | هر process با یک main thread شروع می‌شود |
| **Identity** | یک process id (PID)، مالک، یک security token و یک اولویت |

> [!info] چرا یادداشت‌ها از اینجا شروع می‌شود
> Concurrency *دربارهٔ* threadهاست، اما threadها **هرگز به‌تنهایی وجود ندارند** — آن‌ها داخل یک process زندگی می‌کنند. به همین دلیل یادداشت بعد زنجیرهٔ **process → memory → thread → OS scheduler** را طی می‌کند، و یادداشت پس از آن نشان می‌دهد Go چطور goroutineهای منطقی بسیاری را روی همان ساختار جمع می‌کند: [[03 - Step by Step Understanding of a Process]].

> [!tip] بازتاب عملی تعریف
> در `Task Manager` / `ps` / `top` هر application در حال اجرا یک process است؛ در `dotnet-counters` یا `dotnet-dump` به یک process متصل می‌شوید. مدل ذهنیِ *container of resources* همان چیزی است که این ابزارها را قابل پیش‌بینی می‌کند.

---

**قبلی:** [[01 - Concurrency]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Step by Step Understanding of a Process]]

#async/foundations
