---
title: ساخت یک GraphQL Server Type
lang: fa
dir: rtl
chapter: 11
section: .NET و Hot Chocolate
tags:
  - graphql
  - hotchocolate
  - code-first
  - schema-first
  - annotation-based
created: 2026-11-15
---

> [!abstract] فصل ۱۱ — .NET و Hot Chocolate
> سه راه برای توصیف schema در Hot Chocolate: **annotation-based**،
> **code-first** و **schema-first**. در پشت صحنه، هر سه **code-first** می‌شوند.

# ۱۱ — ساخت یک GraphQL Server Type

## سه رویکرد منبع

### ① Annotation-based

> در هر دو رویکرد **annotation-based** و **code-first**، ما فقط **resolver** می‌نویسیم. **schema به‌طور خودکار** در پشت صحنه تولید می‌شود.

**type systemهای C# و GraphQL** این را ممکن می‌کنند: typeهای C# به **typeهای schema در GraphQL نگاشت می‌شوند**، پس لازم نیست جزئیات syntax مربوط به SDL را یاد بگیریم یا به یاد بسپاریم.

```csharp
public class Query
{
    public string Hello() => "world";
}
```

### ② Code-first

> رویکرد **code-first** نیاز به نوشتن **کد صریح** برای تعریف و سیم‌کشی همهٔ چیزهای لازم برای یک schema GraphQL دارد — **نام field**، **نوع field**، **آرگومان‌ها**، **descriptionها** و بیشتر.

```csharp
public class QueryType : ObjectType<Query>
{
    protected override void Configure(IObjectTypeDescriptor<Query> descriptor)
    {
        descriptor.Field(t => t.Hello())
                  .Name("hello")
                  .Description("Says hello to the world.");
    }
}
```

### ③ Schema-first

> در رویکرد **schema-first**، schema مربوط به GraphQL را در **SDL** (schema definition language) می‌نویسیم. سپس باید **تابع‌های resolver** بنویسیم تا هر field در schema را پر کنند.

```graphql
type Query {
  hello: String!
}
```

```csharp
public class Query
{
    public string Hello() => "world";   // matched to `hello` by name
}
```

## کدام کدام است؟

| رویکرد | شما می‌نویسید | schema از کجا می‌آید | بهترین وقتی |
| -------- | --------- | ----------------- | --------- |
| **Annotation-based** | کلاس‌های سادهٔ C# | استنتاج از **typeها + attributeها** | کمترین تشریفات را می‌خواهید |
| **Code-first** | کلاس‌های **descriptor** در C# | صریح، سیم‌کشی دستی | کنترل کامل لازم دارید (نام‌ها، descriptionها، nullability) |
| **Schema-first** | **SDL** + resolverها | یک فایل `.graphql` | قرارداد متعلق به تیم دیگری است |

## نکتهٔ منبع

> [!quote] از منبع
> Hot Chocolate با **attributeهای** خودش می‌آید که می‌توانیم برای توسعهٔ GraphQL استفاده کنیم. این attributeها مثل یک **میان‌بر** به کدی هستند که اگر از رویکرد **code-first** استفاده می‌کردیم لازم بود بنویسیم. **می‌توانید رویکردها را در همان پروژه قاطی و جفت کنید.** در پشت صحنه، هر دو رویکرد **schema-first** و **annotation-based** توسط Hot Chocolate **به code-first ترجمه می‌شوند**.

```text
   annotation-based  ─┐
                      ├──►  code-first (descriptors)  ──►  schema
   schema-first      ─┘                                    (SDL, generated)
```

> [!info] پس «code-first» واقعاً همان نمایش داخلی است
> به همین دلیل **قاطی کردن کار می‌کند**: چه از یک attribute شروع کنید چه از یک فایل SDL، Hot Chocolate سرانجام **همان** درخت descriptor را می‌سازد. هیچ ناهماهنگی‌ای نیست که از آن بترسید.

> [!tip] راهنمای عملی
> با **annotation-based** شروع کنید (سریع‌ترین)؛ سراغ **code-first** بروید همان لحظه که نام یا description یک field با عضو C# شما فرق دارد؛ از **schema-first** فقط وقتی استفاده کنید که یک قرارداد بیرونی مجبورتان کند.

> [!warning] *سبک‌ها* را به‌طور تصادفی درون یک type قاطی نکنید
> قاطی کردن **رویکردها** اشکالی ندارد؛ قاطی کردن آن‌ها **درون یک type واحد** schema حاصل را غیرقابل‌پیش‌بینی می‌کند. به ازای هر type یک سبک انتخاب کنید.

> [!note] بعدی
> واقعاً گرفتن داده از server: [[12 - Sample Get Data]].

---

**قبلی:** [[10 - Packages and Project Setup]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Sample Get Data]]

#graphql/hotchocolate
