---
title: الگوریتم‌های Scheduling
lang: fa
dir: rtl
chapter: 11
section: Threadها
tags:
  - async
  - scheduler
  - algorithms
  - operating-system
created: 2026-11-15
---

> [!abstract] فصل ۱۱ — Threadها
> سه الگوریتم کلاسیک scheduling که منبع فهرست می‌کند: **FIFO**، **SJF** و **Round Robin** — و هر کدام چه چیزی را بهینه می‌کنند.

# ۱۱ — الگوریتم‌های Scheduling

## فهرست منبع

> [!quote] از منبع
> - الگوریتم‌های scheduling **FIFO**
> - الگوریتم‌های scheduling **SJF**
> - الگوریتم‌های scheduling **Round Robin**

## هر کدام چه کاری می‌کند

| الگوریتم | ترتیب انتخاب | نقطهٔ قوت | نقطهٔ ضعف |
| --------- | ------------ | -------- | -------- |
| **FIFO** (First-In, First-Out) | هر که زودتر رسید اول اجرا می‌شود، تا پایان | به‌شدت ساده، بدون starvation تا نوبت | یک کار طولانی همهٔ کارهای پشتش را block می‌کند (**convoy effect**) |
| **SJF** (Shortest Job First) | کوتاه‌ترین کار اول اجرا می‌شود | کمترین **میانگین زمان انتظار** | باید طول را از قبل بداند؛ کارهای طولانی می‌توانند **starve** شوند |
| **Round Robin** | هر کار یک **time slice** ثابت می‌گیرد، بعد به انتهای صف می‌رود | **منصفانه**، **زمان پاسخ** خوب | overhead جابه‌جایی context؛ اندازهٔ slice بد به throughput ضربه می‌زند |

```text
  Jobs:  A(10)  B(2)  C(3)         — arrival order A, B, C

  FIFO         A────────── B── C───        average wait = (0 + 10 + 12)/3 ≈ 7.3
  SJF          B── C─── A──────────        average wait = (0 + 2 + 5)/3  ≈ 2.3
  Round Robin  A── B─ C── A── C─ A───…     every job starts early
   (slice = 2)
```

> [!info] در عمل کجا با آن‌ها روبه‌رو می‌شوید
> - **FIFO** مدل ذهنی یک run queue است.
> - **SJF** بهینهٔ نظری‌ای است که schedulerهای واقعی با **priorities** و تاریخچه تقریبش می‌زنند (موضوع [[15 - Thread Priorities]]).
> - **Round Robin** نزدیک‌ترین مدل به نحوهٔ pre-empt کردن threadها توسط OS است — همان time slicing که در [[04 - OS Scheduler]] ترسیم شد.

> [!tip] درس concurrency
> هیچ الگوریتمی «بهترین» نیست: FIFO سادگی را بهینه می‌کند، SJF میانگین را، Round Robin پاسخ‌گویی را. همان trade-off در .NET هم ظاهر می‌شود — یک **thread pool** عمداً کار را در صف می‌گذارد (شبیه FIFO) به‌جای اینکه برای هر مورد یک thread بسازد، و `TaskScheduler` تصمیم می‌گیرد continuation کِی اجرا شود.

---

**قبلی:** [[10 - What is a Thread]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Process Control Block and Thread Anatomy]]

#async/threads
