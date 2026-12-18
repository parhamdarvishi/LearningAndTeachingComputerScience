---
title: Transaction Script
lang: fa
dir: rtl
chapter: 30
section: Implementing Business Logic
tags:
  - ddd
  - transaction-script
  - business-logic
created: 2026-11-14
---

> [!abstract] فصل ۳۰ — Implementing Business Logic
> یک **procedure به ازای هر use case**، مستقیم از درخواست تا دیتابیس. ابزار درست برای **CRUD، ETL و روال‌های ساده** — و ابزار غلط همان لحظه که پیچیدگی واقعی ظاهر شود.

# ۳۰ — Transaction Script

## تعریف

یک **Transaction Script** منطق کسب‌وکار را به‌شکل **یک procedure به ازای هر use case** سازمان می‌دهد. procedure:

1. آنچه لازم دارد را از دیتابیس بار می‌کند،
2. قواعد را درون‌خطی اعمال می‌کند،
3. نتیجه را برمی‌گرداند و می‌نویسد،
4. commit می‌کند — همه درون **یک تراکنش**.

```csharp
public sealed class ConfirmOrderHandler
{
    private readonly AppDbContext _db;

    public async Task Handle(ConfirmOrderCommand cmd)
    {
        var order = await _db.Orders.FindAsync(cmd.OrderId)
                    ?? throw new NotFoundException(cmd.OrderId);

        if (order.Lines.Count == 0)
            throw new DomainException("An order needs at least one line.");

        order.Status = OrderStatus.Confirmed;
        order.ConfirmedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
    }
}
```

## چه وقت انتخاب درستی است

> [!important] تناسب خوب
> این نوع پیاده‌سازی زمانی مناسب است که **پیچیدگی غیرمعمولی ندارید — نه کسب‌وکاری نه فنی**.
>
> مثلاً برای پیاده‌سازی‌های **CRUD** یا روال‌های **ETL** بسیار مناسب است.

| تناسب خوب | چرا |
| -------- | --- |
| صفحه‌های CRUD | «business logic» همان ورود داده است |
| **ETL** | منطق یک pipeline است، نه یک domain |
| supporting subdomainهای کوچک | [[11 - Supporting Subdomain]] |
| گزارش‌گیری / خروجی‌ها | عمدتاً خواندنی، بدون invariant |

## چه چیزی فراهم نمی‌کند

> [!quote] محدودیت‌ها
> **قاعدهٔ خاصی برای پیروی ندارد** مگر نیازمندی consistency: فقط وقتی کار می‌کند که **consistency رعایت شود** — یعنی همه‌اش درون یک تراکنش رخ دهد.

| کمبود | پیامد |
| ------- | ----------- |
| کپسوله‌سازی | هر handler می‌تواند هر فیلدی را تنظیم کند |
| قواعد قابل استفادهٔ مجدد | همان invariant به ازای هر handler دوباره پیاده می‌شود |
| جایی برای model | «model» یک جدول دیتابیس است |
| آزمون‌پذیری قواعد | قواعد فقط از طریق دیتابیس قابل تست‌اند |

> [!warning] مسیر معمول
> یک transaction script **بزرگ می‌شود**. ده handler پنجاه می‌شود؛ همان اعتبارسنجی به شانزده‌تا از آن‌ها کپی می‌شود؛ تغییر یک قاعده یعنی شانزده ویرایش و یکی فراموش‌شده. این همان نشانهٔ حرکت به Domain Model است — ببینید [[29 - Implementing Business Logic]].

## Transaction Script در برابر گزینه‌های دیگر

| جنبه | Transaction Script | Active Record | Domain Model |
| ------ | ------------------ | ------------- | ------------ |
| واحد کد | یک procedure | یک کلاس به ازای هر سطر | یک خوشه (aggregate) |
| قواعد کسب‌وکار کجا | procedure | object | object + aggregate |
| Invariantها | ضمنی | تا حدی | برقرارشده |
| سقف پیچیدگی | کم | کم–متوسط | بالا |
| بهترین برای | CRUD، ETL | domain ساده + ORM | کسب‌وکار اصلی |

> [!tip] «الگوی بد» نیست
> Transaction Script یک **الگوی مشروع** با نام است چون Fowler آن را مفید یافت. اشتباه در استفاده از آن نیست — اشتباه در *نگه‌داشتنش* بعد از آنکه پیچیدگی از آن بزرگ‌تر شد است. مشکلات transactional را در [[31 - Transaction Script Problems]] ببینید.

---

**قبلی:** [[29 - Implementing Business Logic]] · **فهرست:** [[00 - Index]] · **بعدی:** [[31 - Transaction Script Problems]]
