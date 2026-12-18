---
title: Bounded Context (تعریف)
lang: fa
dir: rtl
chapter: 17
section: Bounded Context
tags:
  - ddd
  - bounded-context
  - definition
created: 2026-11-14
---

> [!abstract] فصل ۱۷ — Bounded Context
> یک Bounded Context یک **مرز** است که درون آن یک domain model تعریف و معتبر است — و به واژه‌ها، قواعد و مفاهیم **معنای دقیق فقط درون آن context** می‌دهد.

# ۱۷ — Bounded Context (تعریف)

## تعریف

> [!quote] Bounded Context
> یک **Bounded Context** یک *مرز* است که درون آن یک **domain model مشخص تعریف و معتبر است**. به یک model **دامنهٔ روشن** می‌دهد و تضمین می‌کند که **واژه‌ها، قواعد و مفاهیم فقط درون آن context معنای دقیق دارند**.

سه واژه تمام وزن را حمل می‌کنند:

| واژه | معنا | پیامد عملی |
| ---- | ------- | --------------------- |
| **Boundary** | یک درون و یک بیرون هست | بیرون، model معتبر نیست — آن را نشت ندهید |
| **Applicable** | model *اینجا* درست است | یک context دیگر می‌تواند model متفاوتی از همان چیز داشته باشد |
| **Precise meaning** | یک واژه، یک مفهوم، درون مرز | ابهام درون یک BC یک bug است |

## آناتومی یک مرز

```text
        ┌───────────── Bounded Context ─────────────┐
        │                                           │
        │  Ubiquitous Language  (one vocabulary)    │
        │  Domain Model         (one model)         │
        │  Team                 (one owner)         │
        │  Data                 (owned, not shared) │
        │                                           │
        └───────────────┬───────────────────────────┘
                        │  integration contract
                        ▼
                 other Bounded Contexts
                 → [[21 - Integration of Bounded Contexts]]
```

## قواعد عملی

> [!important] درون یک Bounded Context
> - **یک model.** همهٔ واژه‌های UL دقیقاً یک معنا دارند.
> - **یک صاحب.** model توسط افراد بیرون از context تغییر نمی‌کند.
> - **بدون دیتابیس مشترک** با context دیگر — integration از طریق یک **قرارداد** انجام می‌شود، نه از طریق جدول.
> - **architecture خودش.** یک BC می‌تواند یک model غنی DDD، یک transaction script، یا یک محصول خریدنی باشد — انتخاب به ازای هر context است ([[29 - Implementing Business Logic]]).

> [!warning] «نشت» چه شکلی است
> یک aggregate `Order` که یک entity `WarehouseProduct` از context دیگر را نگه می‌دارد. حالا دو model به هم جوش خورده‌اند، و هر تغییر در هر طرف دیگری را می‌شکند. راه‌حل: فقط **شناسه** را نگه دارید ([[41 - Golden Rules]])، و در مرز ترجمه کنید ([[25 - Anti-Corruption Layer]]).

## canvas برای یک context واحد

**Bounded Context Canvas** از ddd-crew یک خلاصهٔ یک‌صفحه‌ای است که هر context را مجبور می‌کند دربارهٔ این‌ها صریح باشد:

| بخش | پرسش |
| ------- | -------- |
| Name | این context را چه می‌نامیم؟ |
| Purpose | چرا وجود دارد؟ |
| Ubiquitous Language | کدام واژه‌ها **مال ما** هستند؟ |
| Business rules | کدام invariantها را محافظت می‌کنیم؟ |
| Inbound communication | چه کسی ما را صدا می‌زند، با چه پیامی؟ |
| Outbound communication | چه کسی را صدا می‌زنیم، و با چه چیزی؟ |
| Business decisions | **اینجا** چه چیزی می‌تواند تصمیم‌گیری شود؟ |
| Assumptions & metrics | چه چیزی به ما می‌گوید این context غلط است؟ |

> [!tip] canvas مصنوع review است
> review کردن یک canvas با domain expertها سی دقیقه طول می‌کشد و بیشتر از یک ماه code review خطاهای مرزی را می‌گیرد.

---

**قبلی:** [[16 - Bounded Context (Part 1)]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - Bounded Context Criteria]]
