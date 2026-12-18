---
title: مشکلات Transaction Script
lang: fa
dir: rtl
chapter: 31
section: Implementing Business Logic
tags:
  - ddd
  - transaction-script
  - transactions
  - outbox
created: 2026-11-14
---

> [!abstract] فصل ۳۱ — Implementing Business Logic
> پرسش‌هایی که یک transaction script مجبورت می‌کند پاسخ دهی: **آیا به تراکنش نیاز داریم، آیا توزیع‌شده است، و آیا اصلاً در این پیچیدگی الگوی درستی است**؟

# ۳۱ — مشکلات Transaction Script

## پرسش‌های تراکنشی

> [!important] سه پرسش پیش از نوشتن procedure
> - آیا واقعاً **به تراکنش نیاز داریم** — و اگر بله، **باید درست پیاده شود**؟
> - آیا **تراکنش توزیع‌شده است**، یا نه؟
> - آیا مطمئنیم این الگو هنوز با پیچیدگی جور است؟

## پرسش ۱ — آیا به تراکنش نیاز داریم؟

| وضعیت | تراکنش لازم است؟ |
| --------- | ------------------- |
| یک به‌روزرسانی تک‌سطر | لزوماً نه |
| چند سطر که باید با هم عوض شوند (order + lines) | **بله** |
| داده‌ای که در دو سامانه نوشته می‌شود | **بله — و توزیع‌شده است** |
| گزارش‌گیری فقط‌خواندنی | نه |

> [!warning] «همین‌طور بپیچش در یک تراکنش»
> یک تراکنش یک **مرز consistency** است، نه یک تزئین فنی. اگر procedure به دو aggregate، دو جدول یا دو سرویس دست می‌زند، تراکنش به یک تصمیم طراحی تبدیل شده — و احتمالاً تصمیم **غلط** (ببینید [[41 - Golden Rules]]).

## پرسش ۲ — آیا تراکنش توزیع‌شده است؟

```text
   ┌──────────────┐   write   ┌──────────────┐
   │  Service A   │ ────────► │   Database   │
   └──────────────┘           └──────────────┘
          │  publish
          ▼
   ┌──────────────┐
   │  Service B   │   ◄── if this step fails, the first write is already committed
   └──────────────┘
```

> [!danger] شکست کلاسیک
> نوشتن در دیتابیس → commit → انتشار event → **broker از کار افتاده**. state عوض شده و هیچ‌کس نمی‌داند. یا برعکس: اول انتشار، بعد commit شکست می‌خورد، و consumerها به چیزی واکنش نشان می‌دهند که هرگز رخ نداده.

### پاسخ: Outbox Pattern

> [!important] این‌جا بدبین باشید
> در این حالت باید **بدبین** بود و از الگوهایی مثل **Outbox Pattern** استفاده کرد.

| گام | چه اتفاقی می‌افتد |
| ---- | ------------ |
| 1 | در **همان تراکنش**، تغییر کسب‌وکاری **و** یک سطر `outbox` را بنویسید |
| 2 | یک process پس‌زمینه outbox را می‌خواند و پیام را منتشر می‌کند |
| 3 | سطر outbox به‌عنوان ارسال‌شده علامت می‌خورد |
| 4 | consumerها باید **idempotent** باشند (تحویل at-least-once) |

```csharp
await using var tx = await _db.Database.BeginTransactionAsync();

_db.Orders.Add(order);
_db.Outbox.Add(OutboxMessage.From(new OrderPlaced(order.Id)));

await _db.SaveChangesAsync();   // both, atomically
await tx.CommitAsync();         // a publisher sends it afterwards
```

## پرسش ۳ — آیا الگو هنوز درست است؟

> [!warning] سقف پیچیدگی
> - **اگر پیچیدگی دارید، این الگو چندان مناسب نیست.**
> - Transaction scriptها compose نمی‌شوند. وقتی قواعد باید **در سراسر** use caseها برقرار بمانند، هر procedure دوباره پیاده‌شان می‌کند، و model ضمنی می‌لغزد.

| نشانه | اقدام |
| ------- | ------ |
| همان invariant در چند procedure | یک Domain Model استخراج کنید ([[33 - Domain Model]]) |
| procedure از ~۱۰۰ خط بیشتر می‌شود | به ازای هر use case تقسیم کنید *یا* دوباره model کنید |
| افراد کسب‌وکار نمی‌توانند کد را دنبال کنند | model گم است |
| تراکنش توزیع‌شده در procedure | Outbox + eventual consistency، یا بازطراحی مرز |

> [!tip] Transaction Script + Outbox ترکیب معتبری است
> برای استفاده از Outbox Pattern به یک domain model غنی نیاز ندارید. یک procedure ساده + transactional outbox یک architecture کاملاً محترم برای یک Supporting subdomain است.

---

**قبلی:** [[30 - Transaction Script]] · **فهرست:** [[00 - Index]] · **بعدی:** [[32 - Active Record]]
