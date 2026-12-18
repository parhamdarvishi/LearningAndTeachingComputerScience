---
title: Runtime در برابر Compile Time
lang: fa
dir: rtl
chapter: 38
section: تست، Delegateها و SOLID
tags:
  - csharp
  - runtime
  - compiler
created: 2026-11-14
---

> [!abstract] فصل ۳۸ — تست، Delegateها و SOLID
> دو لحظه در عمر یک برنامه: **زمان compile** و **زمان اجرا** — و هر کدام چه چیزی را می‌تواند (و نمی‌تواند) بگیرد.

# ۳۸ — Runtime در برابر Compile Time

> [!quote] تعریف
> **زمان compile** دوره‌ای است که کد برنامه‌نویسی (مثل C#، Java، C، Python) **به کد ماشین (کد دودویی) تبدیل می‌شود**. **زمان اجرا** دوره‌ای است که یک برنامه **در حال اجراست**، و عموماً **پس از زمان compile** رخ می‌دهد.

```text
   Source code (.cs)
        │
        ▼
   ┌──────────┐        IL / CIL        ┌──────────────┐      machine code     ┌───────────┐
   │ Compiler │ ─────────────────────► │  Assembly    │ ────────────────────► │   CPU     │
   └──────────┘   (.exe / .dll)         │ (JIT)        │                       └───────────┘
        └────────── compile time ──────►└──────────── runtime ───────────────►
```

## هر لحظه چه چیزی را می‌تواند بگیرد؟

| | **زمان compile** | **زمان اجرا** |
| --- | ---------------- | ----------- |
| چه وقت | در حین build | در حین اجرا |
| خطاهای پیداشده | syntax، ناسازگاری نوع، اعضای غایب، overload resolution | `NullReferenceException`، `IndexOutOfRange`، تقسیم بر صفر، فایل پیدا نشد، خطاهای provider |
| مثال | `string s = 5;` | `list[10]` روی لیستی ۳ آیتمی |
| هزینهٔ رفع | کم | زیاد |
| تست‌های درگیر | — | unit / integration / system |

> [!warning] پرهزینه‌ترین باگ‌ها باگ‌های زمان اجرا هستند
> هر چیزی که به **داده** بستگی دارد — یک `null` که انتظارش را نداشتی، فایلی که نیست، پایگاه داده‌ای که پایین است — توسط کامپایلر گرفته نمی‌شود. دقیقاً همین چیزی است که [[36 - Types of Testing]] و null-safety (`?.`، `??`، `TryGet…`) برای آن هستند.

> [!info] C# هر دو دنیا را در بر می‌گیرد
> - **Static bound** (`virtual`، `override` → dispatch در زمان اجرا! اما overloadها → زمان compile) — ببینید [[11 - Inheritance and Polymorphism]].
> - **Genericها** عمدتاً زمان compile هستند (با instantiationهای زمان اجرا).
> - **Reflection** راهی کاملاً زمان‌اجرایی برای استفاده از نوع‌هاست.

> [!tip] خطاها را به چپ هل بده
> هر بررسی که کامپایلر می‌تواند برایت انجام دهد، بررسی‌ای است که هرگز ساعت ۲ نصف‌شب debug نخواهی کرد. **نوع‌های قوی** را بر `object`، کلیدهای `string` و `dynamic` ترجیح بده؛ `record` را بر دادهٔ به‌هم‌چسبیده با رشته ترجیح بده.

---

**قبلی:** [[37 - Delegates, Func and Action]] · **بعدی:** [[39 - SOLID Principles]]

#csharp/runtime
