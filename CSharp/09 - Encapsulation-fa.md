---
title: Encapsulation
lang: fa
dir: rtl
chapter: 9
section: چهار ستون OOP
tags:
  - csharp
  - oop
  - encapsulation
created: 2026-11-14
---

> [!abstract] فصل ۰۹ — چهار ستون OOP
> **Encapsulation** = بسته‌بندی داده با کدی که روی آن کار می‌کند، و کنترل اینکه چه کسی می‌تواند به آن دست بزند.

# ۰۹ — Encapsulation

> [!quote] در یک خط
> **Encapsulation یعنی پنهان کردن یا پوشاندن! در C#، encapsulation با access modifierها به دست می‌آید!**

## بخش ۰۱ — بسته‌بندی

ایدهٔ **encapsulation** دربارهٔ **محتوای یک object** است:

- **فقط** دربارهٔ *نگه داشتن* داده نیست — دربارهٔ **محافظت** از آن هم هست.
- ما **ویژگی‌ها (attributeها / داده)** یک object را با **متدهایی** که روی آن داده کار می‌کنند، **در همان واحد (کلاس) با هم جمع (bundle) می‌کنیم**.

> [!example] جعبهٔ شکلات
> به یک جعبه شکلات فکر کن. شکلات‌ها داخل جعبه‌اند؛ از شکافی که جعبه پیش پای تو می‌گذارد یکی برمی‌داری — دستت را به کارخانه نمی‌بری. اگر **همه** به شکلات‌ها دسترسی مستقیم داشتند (یا می‌توانستند هر چیزی در `Balance` بنویسند) چه می‌شد؟ جعبه یا خالی می‌شد، یا پر از یاوه.

## بخش ۰۲ — داده + عمل‌ها، و کنترل

> [!quote] به نقل از مرجع
> encapsulation **ترکیب داده و عمل‌های مرتبط با یک object** است. برای مثال، یک نوع `BankAccount` ممکن است داده‌هایی مثل `Balance` و `AccountName` داشته باشد، و همچنین عمل‌هایی مثل `Deposit` و `Withdraw`. هنگام encapsulation، اغلب می‌خواهید **کنترل کنید چه چیزی می‌تواند به آن عمل‌ها و داده دسترسی داشته باشد** — مثلاً محدود کردن نحوهٔ دسترسی یا تغییر state درونی یک object **از بیرون**.

```csharp
public class BankAccount
{
    public string AccountName { get; init; }
    private decimal _balance;                  // hidden state

    public decimal Balance => _balance;        // read-only to the outside

    public void Deposit(decimal amount)
    {
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount));
        _balance += amount;
    }

    public void Withdraw(decimal amount)
    {
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount));
        if (amount > _balance) throw new InvalidOperationException("Insufficient funds");
        _balance -= amount;
    }
}
```

چرا این مهم است:

| بدون encapsulation | با encapsulation |
| --------------------- | ------------------ |
| `account.Balance = -5000;` کامپایل می‌شود | غیرممکن — setter ندارد |
| هر کدی می‌تواند state را خراب کند | همهٔ نوشتن‌ها از `Deposit` / `Withdraw` می‌گذرند |
| قاعدهٔ «بدون overdraft» هیچ‌جا نیست | قاعده در **یک** جا زندگی می‌کند |

## ابزارهای encapsulation در C#

| ابزار | چه چیزی را کنترل می‌کند |
| ---- | ---------------- |
| **Access modifierها** (`private`، `protected`، `internal`، `public`) | **قابل‌مشاهده بودن** — ببینید [[14 - Access Modifiers]] |
| **Propertyها با `get` / `set` / `init`** | **سیاست خواندن/نوشتن** — ببینید [[19 - Properties, Indexers and Accessors]] |
| **fieldهای `readonly`** | تخصیص فقط در constructor |
| **نوع‌های immutable / `record`** | بدون تغییر پس از ساخت — ببینید [[33 - Immutable Types]] |
| **متدهایی که اعتبارسنجی می‌کنند** | تنها راه قانونی تغییر state |

> [!tip] قاعدهٔ سرانگشتی
> با **محدودکننده‌ترین** modifier (`private`) شروع کن، بعد فقط آنچه را که بیرون واقعاً لازم دارد باز کن. `public` باید یک **تصمیم** باشد، نه پیش‌فرض.

---

**قبلی:** [[08 - Abstraction]] · **بعدی:** [[10 - Composition and Aggregation]]

#csharp/oop/encapsulation
