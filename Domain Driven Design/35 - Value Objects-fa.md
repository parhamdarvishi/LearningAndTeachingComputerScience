---
title: Value Objectها
lang: fa
dir: rtl
chapter: 35
section: Tactical Design
tags:
  - ddd
  - value-object
  - immutability
created: 2026-11-14
---

> [!abstract] فصل ۳۵ — Tactical Design
> **Value Objectها** صفتی از یک چیز را توصیف می‌کنند. **هویت ندارند**، کاملاً با **مقادیرشان** تعریف می‌شوند، **تغییرناپذیر**اند، خودشان را اعتبارسنجی می‌کنند، و یک Entity را کامل می‌کنند.

# ۳۵ — Value Objectها

## ایده

> [!quote] Value Objectها
> بسیاری از objectها **هویت مفهومی ندارند**. آن‌ها **صفات یک چیز را توصیف می‌کنند**. با **صفت‌هایشان** تعریف می‌شوند نه با یک شناسه. می‌توانید آن‌ها را یک **صفت پیچیده از یک entity** در نظر بگیرید. در واقع، Value Objectها objectهایی هستند که **فقط از طریق صفت‌ها و مقادیرشان شناخته می‌شوند** و **هویت مستقل ندارند** — اما **entity را کامل می‌کنند**.

## تعریف

> [!quote] Value Object (VO) چیست؟
> در DDD، یک **Value Object** یک **type تغییرناپذیر** است که یک مفهوم در domain را **فقط با صفت‌هایش** (نه با هویت) نمایان می‌کند.
>
> - **بی‌هویت** → دو VO با دادهٔ یکسان *برابر* به حساب می‌آیند.
> - **تغییرناپذیر** → پس از ساخت نمی‌تواند عوض شود (آن را با یک نمونهٔ تازه **جایگزین** می‌کنید).
> - **خوداعتبارسنج** → invariantهای خودش را اعمال می‌کند (مثلاً یک VO مثل `Email` همیشه ایمیل معتبری دارد).
> - اگر یک Value Object عوض شود، باید آن را **به‌شکل یک Value Object تازه تغییر دهیم**.
> - **لطفاً برابری را در Value Objectها پیاده کنید.**

## مثال کلاسیک: Address

> [!example] یک دانشجو و یک آدرس
> مثال **student** از [[34 - Entities]] را در نظر بگیرید. یک دانشجو می‌تواند آدرسی داشته باشد شامل **شهر، خیابان، شمارهٔ خیابان و کدپستی**.
>
> - در domain برنامهٔ ما، آدرس یک **Value Object** است.
> - **تغییر یکی از صفت‌ها آن را به آدرس دیگری تبدیل می‌کند.**
> - آدرس بیشتر شبیه یک **type صفت پیچیده** است (به‌جای یک type دادهٔ اولیه مثل `string`، `bool`، …).
> - و باید **entity را کامل کند**.

```csharp
public sealed record Address(string City, string Street, string StreetNumber, string PostalCode);
```

با یک `record` در C#، **برابری مقداری**، تغییرناپذیری (مگر با `with`) و `ToString` مجانی به دست می‌آید.

## چرا در domain خود از Value Objectها استفاده می‌کنیم

> [!important] دلایل
> - یک **مجموعهٔ دادهٔ اولیه** را در یک VO بیرون می‌کشیم — چون **می‌تواند منطقی بین آن بخش‌ها باشد**.
> - چون بعد می‌توانیم **اعتبارسنجی و منطق را روی آن در نظر بگیریم**؛ اگر همان داده به‌شکل اولیه‌های جدا نگه داشته می‌شد، جایی برای گذاشتن قواعد نبود.

| دلیل | بدون VO | با VO |
| ------ | ------------ | --------- |
| اعتبارسنجی | `if (s.Length > 0)` در ۲۰ جا تکرار می‌شود | یک constructor |
| منطق | جایی برای `FullAddress()` نیست | یک متد روی VO |
| زبان | `string city, string street` | `Address` |
| برابری | دستی، خطاپذیر | خودکار |
| ردیابی تغییر | تغییر بی‌صدا | جایگزینی صریح |

## پیاده‌سازی کامل

```csharp
public sealed class Email : IEquatable<Email>
{
    public string Value { get; }

    public Email(string value)
    {
        if (string.IsNullOrWhiteSpace(value) || !value.Contains('@'))
            throw new DomainException("Invalid e-mail address.");

        Value = value.Trim().ToLowerInvariant();
    }

    public bool Equals(Email? other) =>
        other is not null && Value == other.Value;

    public override bool Equals(object? obj) => Equals(obj as Email);
    public override int GetHashCode() => Value.GetHashCode();
    public override string ToString() => Value;
}
```

> [!warning] برابری را فراموش نکنید
> منبع صریح می‌گوید: **لطفاً برابری را در Value Objectها پیاده کنید**. بدون آن، دو آدرس یکسان «متفاوت»‌اند، lookupها شکست می‌خورند، حذف تکراری‌ها شکست می‌خورد، و تست‌ها شگفت‌زده می‌شوند.

## آیا Value Objectها چرخهٔ حیات دارند؟

> [!question] آیا یک Value Object چرخهٔ حیات دارد؟
> **نه.** اگر چیزی چرخهٔ حیات دارد و می‌خواهید مدیریتش کنید، آن‌گاه یک **Entity** است ([[34 - Entities]]).
>
> یک Value Object **ساخته، استفاده و دور انداخته** می‌شود. هرگز «به‌روزرسانی» نمی‌شود — **جایگزین** می‌شود، و نمونهٔ قدیمی به‌سادگی ناپدید می‌شود.

| | Value Object | Entity |
| --- | ------------ | ------ |
| چرخهٔ حیات | **هیچ** | بله — ردیابی می‌شود |
| تغییر | ❌ جایگزینش کن | ✅ از طریق رفتار |
| هویت | ❌ هیچ | ✅ لازم |
| برابری | بر اساس مقدار | بر اساس Id |
| ذخیره‌سازی | owned type / ستون‌های تخت‌شده | جدول خودش |

> [!tip] بازآرایی‌ای که باید دنبالش بگردید
> سه یا چهار property که همیشه با هم سفر می‌کنند (`City`، `Street`، `PostalCode`) یک **Value Object آمادهٔ استخراج**‌اند. همان لحظه که استخراجش کنید، اعتبارسنجی یک خانه پیدا می‌کند.

> [!info] مرتبط
> - Persist کردنشان: [[36 - Storing Value Objects in DB]]
> - کجا در یک معماری زندگی می‌کنند: [[37 - Value Objects in Clean Architecture]]

---

**قبلی:** [[34 - Entities]] · **فهرست:** [[00 - Index]] · **بعدی:** [[36 - Storing Value Objects in DB]]
