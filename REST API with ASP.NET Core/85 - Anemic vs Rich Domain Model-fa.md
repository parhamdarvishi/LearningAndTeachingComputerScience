---
title: Anemic در برابر Rich Domain Model
lang: fa
dir: rtl
chapter: 85
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - ddd
  - domain-model
created: 2026-12-19
---

> [!abstract] فصل ۸۵ — Architecture
> **مدل‌های فقط-داده** در برابر **مدل‌های حامل رفتار** — تأثیرگذارترین تصمیم طراحی در یک لایهٔ domain.

# ۸۵ — Anemic در برابر Rich Domain Model

## تعریف‌ها

> **Anemic Domain model چیست؟**
> Anemic domain modelها مدل‌هایی هستند که **دستکاری داده در آن‌ها آسان** است، تقریباً **هیچ منطقی ندارند**، و برای هر نوع دستکاری باز هستند.

> **Rich Domain model چیست؟**
> Rich domain modelها مدل‌هایی هستند که **به‌شدت کپسوله** هستند، با تقریباً **هیچ راهی برای خراب کردن داده**.

## Anemic Domain Model

> **Anemic Domain Model**

1. باز به خراب‌کردن داده
2. حفظ invariantها سخت
3. تقریباً بدون کپسوله‌سازی
4. احتمال ناسازگاری (inconsistency)
5. شروع کار آسان در ابتدای پیاده‌سازی
6. فقط داده دارد، نه رفتار
7. ورود باگ آسان

```csharp
// Anemic — هر کسی می‌تواند balance را بشکند
public class Account
{
    public decimal Balance { get; set; }
}

account.Balance = -5000;   // ❌ کامپایل می‌شود، business rule نقض شده
```

## Rich Domain Model

> **Rich Domain Model**

1. بدون خراب‌کردن داده
2. یک جای واحد برای حفظ invariantها
3. فرایند integrity داده به‌شدت کپسوله
4. API حداقلی بیرون
5. بدون ناسازگاری
6. زمان توسعه را کاهش می‌دهد اگر پروژه **متوسط/بزرگ** باشد
7. جلوگیری از احتمال باگ
8. داده **و رفتار** را در بر دارد
9. فکر کردن به اجزای متحرک کمی زمان می‌برد

```csharp
// Rich — مدل از خودش محافظت می‌کند
public class Account
{
    public decimal Balance { get; private set; }

    public void Withdraw(decimal amount)
    {
        if (amount <= 0)          throw new ArgumentOutOfRangeException(nameof(amount));
        if (amount > Balance)     throw new InsufficientFundsException(amount);

        Balance -= amount;
    }
}
```

## کنار هم

| جنبه | Anemic | Rich |
| ------ | ------ | ---- |
| محل منطق | Serviceها | داخل مدل |
| Invariantها | (شاید) در serviceها اعمال | با ساخت اعمال |
| کپسوله‌سازی | ❌ setterهای public | ✅ setterهای private + متدها |
| سرعت شروع | ✅ سریع | ⚠️ کندتر |
| هزینهٔ بلندمدت | ❌ بالا | ✅ پایین |
| سطح باگ | بزرگ | کوچک |

> [!tip] آزمون
> بپرسید: *«آیا می‌توانم یک object در state نامعتبر بسازم؟»* اگر بله، مدل anemic است. با validation در constructor/factory، state نامعتبر دست‌نیافتنی می‌شود.

> [!warning] EF Core و setterهای private
> EF Core **می‌تواند** setterهای private و backing fieldها را map کند — پس «rich» یعنی «ناسازگار با EF» نیست. با `entity.Property(x => x.Balance).HasColumnName("Balance")` پیکربندی کنید و EF مستقیم از طریق field می‌نویسد.

> [!info] رابطه با DTOها
> **DTOها را anemic** نگه دارید (آن‌ها فقط contractهای transport هستند) و **domain entityها را rich**. قاطی‌کردن این دو، معمولاً علت نشت internals به clientهاست.

---

**قبلی:** [[84 - VIPER]] · **بعدی:** [[86 - What is EF and ORM]] · **مرتبط:** [[53 - CQRS Pattern]]

#rest-api/domain-model
