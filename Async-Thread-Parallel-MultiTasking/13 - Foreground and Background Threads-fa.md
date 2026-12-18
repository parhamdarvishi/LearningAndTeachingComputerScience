---
title: Threadهای Foreground و Background
lang: fa
dir: rtl
chapter: 13
section: Threadها
tags:
  - async
  - thread
  - interview
created: 2026-11-15
---

> [!abstract] فصل ۱۳ — Threadها
> اولین سؤال مصاحبه: threadهای **foreground** application را زنده نگه می‌دارند؛ threadهای **background** با آن می‌میرند. در .NET این کلید همان property **`IsBackground`** است.

# ۱۳ — Threadهای Foreground و Background

## سؤال

> [!quote] از منبع
> **تفاوت بین thread foreground و background در .NET چیست؟**
>
> threadهای foreground application را تا پایان اجرا زنده نگه می‌دارند، در حالی که threadهای background وقتی همهٔ threadهای foreground تمام شوند خاتمه می‌یابند. در .NET، property `IsBackground` کنترل می‌کند که یک thread foreground باشد یا background.

## کنار هم

| | **Foreground** | **Background** |
| --- | -------------- | -------------- |
| process را زنده نگه می‌دارد | **بله** — CLR منتظرش می‌ماند | **نه** — به‌طور ناگهانی کشته می‌شود |
| پیش‌فرض `new Thread(...)` | **بله** | — |
| پیش‌فرض threadهای thread pool | — | **بله** |
| خاموشی تمیز | thread می‌تواند کارش را تمام کند | **نه** — بدون `finally`، بدون توقف ملایم |
| کاربرد معمول | کار اصلی، workerی که باید کامل شود | logging، monitoring، heartbeat، کمک‌کننده‌های غیرحیاتی |

```text
  Foreground: Main + Worker(FG)                Background: Main + Worker(BG)
  ─────────────────────────────►               ──────────────────────►
  Main ████████░░░░░░░░░░                       Main ████████░░░░░░░
  FG   ░░░░░░░░████████████                     BG   ░░░░░░░░███████◄── killed
                                                    (process ends as soon as
                                                     Main returns — BG dies)
```

> [!warning] تله
> یک `new Thread(...)` **به‌طور پیش‌فرض foreground است**، پس یک thread طولانی‌مدت فراموش‌شده بی‌صدا process را تا ابد زنده نگه می‌دارد. threadهای غیرحیاتی را background علامت بزنید:

```csharp
var worker = new Thread(DoWork)
{
    IsBackground = true,   // will not keep the process alive
    Name = "heartbeat"
};
worker.Start();
```

> [!info] `Task` در برابر `Thread`
> threadهایی که **thread pool** می‌سازد — و در نتیجه `Task.Run` و `Task`های ساخته‌شده توسط متدهای async — threadهای **background** هستند. به همین دلیل یک `Task` *fire-and-forget* در یک console app می‌تواند به‌سادگی ناپدید شود: هیچ چیزی process را برای آن زنده نگه نمی‌دارد. همیشه `await` کنید taskهایتان را.

> [!tip] سؤال‌های مرتبط در این بخش
> بعدی: [[14 - Starting and Stopping Threads]] · سپس [[15 - Thread Priorities]] · سپس [[16 - Thread-Local Variables]].

---

**قبلی:** [[12 - Process Control Block and Thread Anatomy]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Starting and Stopping Threads]]

#async/threads
