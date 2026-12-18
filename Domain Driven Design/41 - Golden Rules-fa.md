---
title: قواعد طلایی
lang: fa
dir: rtl
chapter: 41
section: Aggregateها
tags:
  - ddd
  - aggregate
  - rules
  - best-practices
created: 2026-11-14
---

> [!abstract] فصل ۴۱ — Aggregateها
> **هفت‌تایی طلایی** — قواعدی که aggregateها را درست، کوچک و ارزان برای تغییر نگه می‌دارند.

# ۴۱ — قواعد طلایی

## هفت‌تایی طلایی

> [!important] قواعد کلیدی
> 1. **یک root** — همهٔ دسترسی بیرونی از آن عبور می‌کند.
> 2. **تراکنش = یک aggregate** — از تراکنش‌های چند-aggregate پرهیز کنید.
> 3. **invariantها را محافظت کنید** درون مرز.
> 4. **کوچک زیباست** — aggregateها را تا حد امکان کوچک نگه دارید، تا قفل و رقابت کم شود.
> 5. **ارجاع‌ها** — فقط **ID**های aggregateهای دیگر را ذخیره کنید (بدون گراف شیء).
> 6. **Repositoryها** به ازای هر aggregate root (نه به ازای هر entity).
> 7. عملیات بین aggregateها از **domain eventها** / **sagaها / process managerها** (eventual consistency) استفاده می‌کند.

## قاعده به قاعده

### ۱. یک root

| ✅ | ❌ |
| -- | -- |
| `order.AddLine(product, 2)` | `order.Lines.Add(new OrderLine(...))` |
| `order.Confirm()` | `order.Status = OrderStatus.Confirmed` |

> [!info] چرا
> root تنها جایی است که invariantها می‌توانند اعمال شوند. هر نقطهٔ ورودی دیگر یک سوراخ است.

### ۲. تراکنش = یک aggregate

| ✅ | ❌ |
| -- | -- |
| ذخیرهٔ `Order` درون یک تراکنش؛ انتشار `OrderConfirmed` بعدش | `SaveChanges()` روی `Order`، `Customer` و `Stock` در یک تراکنش |

> [!warning] به‌جایش چه کنیم
> از یک **domain event** + یک handler روی aggregate دوم استفاده کنید، یا یک **saga / process manager** برای جریانی طولانی‌تر. نتیجه **eventual consistency** است — اعلام‌شده، نه تصادفی.

### ۳. محافظت از invariantها درون مرز

```csharp
public void Confirm()
{
    if (_lines.Count == 0)              throw new DomainException("Empty order.");
    if (ShippingAddress is null)        throw new DomainException("No shipping address.");
    if (Status != OrderStatus.Draft)    throw new DomainException("Already confirmed.");

    Status = OrderStatus.Confirmed;
    AddDomainEvent(new OrderConfirmed(Id));
}
```

### ۴. کوچک زیباست

| نشانهٔ aggregate بیش از حد بزرگ | اثر |
| -------------------------------- | ------ |
| بارگذاری ۱۰٬۰۰۰ فرزند برای تغییر یکی | خواندن کند |
| دو کاربر که بخش‌های نامرتبط را ویرایش می‌کنند تعارض دارند | رقابت قفل |
| هر query به `Include(...)` دور دنیا نیاز دارد | جفت‌شدگی |

> [!tip] پرسش طراحی
> *«آیا این قاعده باید **فوراً** برقرار باشد، یا کافی است **نهایتاً** برقرار باشد؟»* فقط قواعد فوری درون aggregate جا دارند.

### ۵. ارجاع با Id

| ✅ | ❌ |
| -- | -- |
| `OrderLine { ProductId ProductId; int Quantity; }` | `OrderLine { Product Product; }` |
| `Shipment { WarehouseId WarehouseId; }` | `Shipment { Warehouse Warehouse; }` |

> [!danger] تلهٔ گراف
> یک گراف شیء در سراسر aggregateها، سه aggregate کوچک را به **یک aggregate ضمنی عظیم** تبدیل می‌کند — با یک تراکنش، یک قفل و یک تیم.

### ۶. یک repository به ازای هر aggregate root

| ✅ | ❌ |
| -- | -- |
| `IOrderRepository` | `IOrderLineRepository` |
| `ICustomerRepository` | `IAddressRepository` (یک Value Object است — [[36 - Storing Value Objects in DB]]) |

### ۷. eventها، sagaها، process managerها

| ابزار | کاربرد |
| ---- | --- |
| **Domain event** | چیزی درون context من رخ داد |
| **Integration event** | چیزی رخ داد که context دیگری به آن نیاز دارد |
| **Saga / process manager** | جریانی بلندمدت که چند aggregate را در طول زمان هماهنگ می‌کند |

> [!info] مرتبط
> - چرا این قواعد وجود دارند: [[39 - Why Aggregates]]
> - سه حالت ارتباط: [[40 - Communication between Aggregates]]
> - خودِ eventها: [[42 - Domain Events]]

---

**قبلی:** [[40 - Communication between Aggregates]] · **فهرست:** [[00 - Index]] · **بعدی:** [[42 - Domain Events]]
