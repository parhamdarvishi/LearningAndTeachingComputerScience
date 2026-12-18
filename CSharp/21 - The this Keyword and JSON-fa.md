---
title: کلیدواژهٔ this و JSON
lang: fa
dir: rtl
chapter: 21
section: کلاس‌ها و اعضا
tags:
  - csharp
  - this
  - json
  - data
created: 2026-11-14
---

> [!abstract] فصل ۲۱ — کلاس‌ها و اعضا
> **`this`** به چه چیزی اشاره می‌کند — و سپس معرفی کوتاه و کاربردی **JSON** و سه شکل داده.

# ۲۱ — کلیدواژهٔ this و JSON

## `this` — سه کاربرد

ترجمه از منبع فارسی:

- دسترسی به اعضای **تعریف‌شده در کلاس**.
- دسترسی به اعضای **ارث‌برده** به کلاس.
- **تمایز** اعضای کلاس از متغیرهای دیگر (محلی یا پارامتر) با نام یکسان.

```csharp
public class Customer
{
    private string name;

    public Customer(string name)
    {
        this.name = name;      // parameter vs field — this removes the ambiguity
    }

    public string Name
    {
        get => this.name;
        set => this.name = value;
    }

    public void Print() => Console.WriteLine(this.ToString());   // inherited member
}
```

| کاربرد `this` | مثال |
| ------------- | ------- |
| رفع ابهام | `this.name = name;` |
| پاس دادن object جاری | `_validator.Validate(this);` |
| constructor chaining | `public C() : this(default)` |
| متدهای extension | پارامتر اول `this Customer c` (ببینید [[24 - Extension Methods]]) |

> [!warning] `this` در اعضای static در دسترس نیست
> یک متد static instance ندارد — ببینید [[16 - Static]].

## JSON

> [!info] JSON چیست
> - **JSON** مخفف **JavaScript Object Notation** است.
> - JSON یک **قالب سبک** برای **ذخیره و انتقال داده** است.
> - JSON اغلب وقتی استفاده می‌شود که داده **از یک server به یک صفحهٔ وب** فرستاده می‌شود.
> - JSON **«خودتوصیف»** است و آسان برای فهم.
> - JSON **دادهٔ نیمه‌ساخت‌یافته (semi-structured)** است.

```json
{
  "firstName": "Frodo",
  "lastName": "Baggins",
  "age": 50,
  "address": { "city": "Hobbiton", "country": "Shire" },
  "orders": [
    { "id": 1, "total": 12.5 },
    { "id": 2, "total": 99.0 }
  ]
}
```

## قواعد JSON

| قاعده | مثال |
| ---- | ------- |
| داده در **جفت‌های نام/مقدار** است | `"name": "Frodo"` |
| داده با **کاما** جدا می‌شود | `"a": 1, "b": 2` |
| **آکولادها** نگه‌دارندهٔ **objectها** هستند | `{ ... }` |
| **براکت‌ها** نگه‌دارندهٔ **آرایه‌ها** هستند | `[ ... ]` |

> [!tip] در C#
> از `System.Text.Json` (داخل .NET) یا `Newtonsoft.Json` استفاده کنید:
> ```csharp
> string json = JsonSerializer.Serialize(customer);
> var customer = JsonSerializer.Deserialize<Customer>(json);
> ```

## دادهٔ ساخت‌یافته، نیمه‌ساخت‌یافته و بی‌ساختار

| جنبه | **Structured** | **Semi-structured** | **Unstructured** |
| ------ | -------------- | ------------------- | ---------------- |
| **قالب** | ردیف و ستون ثابت | نشانگرهای ساختار / سلسله‌مراتب دارد | قالبی ندارد |
| **ذخیره‌سازی** | پایگاه‌های دادهٔ رابطه‌ای، spreadsheetها | data lakeها، NoSQL، cloud storage، فایل‌های XML/JSON | پایگاه‌های دادهٔ NoSQL، فایل‌های XML/JSON، blobها |
| **سهولت پردازش** | ورود، جستجو و تحلیل آسان با ابزارهای سنتی | ابتدا نیاز به پاک‌سازی، شاید نیاز به ابزار پیشرفته (AI، ML، NLP) | نیاز به **parserهای تخصصی** |
| **انواع داده** | عدد، تاریخ، رشته | متن، تصویر، صدا، ویدیو، ایمیل، پست‌های اجتماعی، XML/JSON/CSV | ایمیل با header، XML/JSON/CSV با ساختار نامنظم |
| **حجم** | عموماً کوچک‌تر، قابل مدیریت | معمولاً بزرگ، پیوسته در حال رشد | متوسط تا بزرگ، پیچیدگی متوسط |
| **مثال‌ها** | رکوردهای CRM، دادهٔ فروش، گزارش‌های مالی | ایمیل‌ها، ویدیوها، نظرات مشتری، محتوای شبکه‌های اجتماعی | سندهای XML، APIهای JSON، logهای سیستم |
| **عمق بصیرت** | محدود به فیلدهای موجود | غنی، اما نیازمند پردازش پیشرفته | بصیرت ساخت‌یافته با کمی سفارشی‌سازی |

> [!warning] نکته‌ای دربارهٔ قالب‌بندی
> در منبع، ردیف *«Format»* ستون **unstructured** مقدار `structure markers, or hierarchy` را نشان می‌دهد — آن مقدار متعلق به ستون **semi-structured** است. جدول تصحیح‌شده بالا است.

> [!question] JSON کجا می‌نشیند؟
> JSON **نیمه‌ساخت‌یافته** است: شکلی شبیه schema دارد (نام‌ها، تودرتویی) اما schema اعمال نمی‌شود — به همین دلیل به اعتبارسنجی و (معمولاً) یک مدل typed در C# نیاز دارد.

---

**قبلی:** [[20 - Expression-Bodied Members and const]] · **بعدی:** [[22 - Classes and Abstract Classes]]

#csharp/json
