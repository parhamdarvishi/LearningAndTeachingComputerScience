---
title: Anti-Corruption Layer
lang: fa
dir: rtl
chapter: 25
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - acl
  - core-domain
created: 2026-11-14
---

> [!abstract] فصل ۲۵ — Context Mapping
> وقتی context downstream **Core** است، هم‌شکل‌شدن گزینه نیست: **Anti-Corruption Layer** قرارداد upstream را به model خودتان ترجمه می‌کند، تا جهان بیرون نتواند domain شما را بازشکل کند.

# ۲۵ — Anti-Corruption Layer (ACL)

## چه وقت Conformist کافی نیست

> [!quote] Anti-Corruption Layer
> وقتی bounded context downstream یک **Core Subdomain** است (حیاتی برای کسب‌وکار)، رویکرد **conformist** **کار نمی‌کند**، حتی اگر ترازوی قدرت هنوز به سمت تیم **upstream** خم باشد.

## ACL چه می‌کند

> [!quote] ترجمه
> در این حالت، تیم downstream **از هم‌شکل‌شدن امتناع می‌کند**. نمی‌تواند قرارداد integration را **تحمیل کند** اما **خودش را از آن جدا می‌کند**. می‌تواند قرارداد integrationی را که تیم supplier ساخته به چیزی **معنادار و معتبر برای خودش ترجمه کند**. این لایهٔ انتزاع **bounded context آن‌ها را از دخالت بیرونی محافظت می‌کند** و اجازه می‌دهد domain model آن‌ها **تکامل یابد و وابسته به عوامل بیرونی نباشد**.

```text
  ┌──────────────────────────────┐        ┌──────────────────────────────┐
  │ Bounded Context A            │        │ Bounded Context B            │
  │ (SUPPLIER / UPSTREAM)        │ ──────►│ (CONSUMER / DOWNSTREAM)      │
  └──────────────────────────────┘        └──────────────┬───────────────┘
                                                         │
                              ┌──────────────────────────▼───────────────┐
                              │        Anti-Corruption Layer (ACL)       │
                              │  their DTO  ──►  their model             │
                              │  our model  ◄──  translation + mapping   │
                              └──────────────────────────────────────────┘
```

## سه مسئولیت

| مسئولیت | معنا |
| -------------- | ------- |
| **Translate** | قرارداد supplier را به مفاهیمی که در domain شما معنا دارند تبدیل کنید |
| **Isolate** | هیچ typeای از supplier داخل domain model شما ظاهر نمی‌شود |
| **Protect** | invariantهای شما حتی وقتی supplier تغییر شکل می‌دهد معتبر می‌مانند |

> [!example] ACL معمول در .NET
> ```csharp
> // Infrastructure — the supplier's shape
> public sealed record SupplierPriceDto(string sku, decimal amount, string currency);
>
> // Domain — our shape
> public readonly record struct Money(decimal Amount, string Currency);
>
> // ACL — the translation
> public sealed class PricingGateway : IPriceProvider
> {
>     private readonly ISupplierClient _client;
>
>     public async Task<Money> GetPriceAsync(Sku sku, CancellationToken ct)
>     {
>         var dto = await _client.GetPriceAsync(sku.Value, ct);
>
>         if (!string.Equals(dto.currency, "EUR", StringComparison.OrdinalIgnoreCase))
>             throw new UnsupportedCurrencyException(dto.currency);   // we protect our invariant
>
>         return new Money(dto.amount, dto.currency.ToUpperInvariant());
>     }
> }
> ```
> domain هرگز `SupplierPriceDto` را نمی‌بیند، هرگز یک `string` به‌شکل nullable نمی‌بیند، و هرگز مجبور نیست وقتی supplier نام یک فیلد را عوض می‌کند تغییر کند.

## مزایا

| مزیت | جزئیات |
| ------- | ------ |
| **استقلال model** | domain با زمان‌بندی خودش تکامل می‌یابد |
| **آزمون‌پذیری** | domain را می‌توان بدون supplier تست کرد |
| **تغییر مهارشده** | تغییر supplier در ACL محلی می‌شود |
| **زبان تمیزتر** | UL شما دیگر واژگان supplier را در بر نمی‌گیرد |

> [!warning] هزینه
> یک ACL **کد اضافه** است: DTOها، mapping، مدیریت خطا، و تست‌های خودش. آن را جایی بسازید که هزینه‌اش را جبران کند — یک context **Core**، یا هر contextی که modelش وگرنه توسط دیگری دیکته می‌شد.

## چه وقت بسازیمش

> [!question] چک‌لیست
> - context downstream **Core** است ([[09 - Core Subdomain]]) → **بله**.
> - model upstream **زشت، ناپایدار یا از نظر معنایی ضعیف** است → **بله**.
> - upstream یک **سامانهٔ legacy** است → **بله** (اغلب به‌شکل یک [[27 - Bubble Context]]).
> - downstream از نوع Supporting است و قرارداد خوب است → **نه**، هم‌شکل شو ([[24 - Conformist]]).

> [!info] محل قرارگیری
> ACL در **Infrastructure** زندگی می‌کند، نه در Domain. Domain **interfaceی را که نیاز دارد** تعریف می‌کند (`IPriceProvider`)؛ Infrastructure آن را با استفاده از supplier پیاده می‌کند. این همان dependency inversion است، و همان چیزی که Domain را تمیز نگه می‌دارد — ببینید [[37 - Value Objects in Clean Architecture]].

---

**قبلی:** [[24 - Conformist]] · **فهرست:** [[00 - Index]] · **بعدی:** [[26 - Open-Host Service]]
