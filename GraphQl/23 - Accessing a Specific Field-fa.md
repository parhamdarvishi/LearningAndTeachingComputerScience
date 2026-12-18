---
title: دسترسی به یک Field مشخص
lang: fa
dir: rtl
chapter: 23
section: Query Type و Typeها
tags:
  - graphql
  - authorization
  - security
  - field-level
created: 2026-11-15
---

> [!abstract] فصل ۲۳ — Query Type و Typeها
> در REST **URL** همان مرز امنیتی است. در GraphQL **یک URL** وجود دارد — پس
> authorization باید **به سطح field پایین بیاید**.

# ۲۳ — دسترسی به یک Field مشخص

## مسئله

```text
REST                                    GraphQL
────                                    ───────
GET /users/1      → role check           POST /graphql   → one URL, one verb
GET /users/1/payroll → role check                         ↑
                                          every field is reachable from here
```

چون یک `POST /graphql` واحد می‌تواند به **هر** فیلدی برسد، «محافظت از endpoint» بی‌معناست. باید **به ازای هر فیلد، به ازای هر resolver** تصمیم بگیرید.

## پنج تکنیک منبع

### ① Field-Level Authorization

فراخواننده را **درون resolver**، برای آن فیلد مشخص بررسی کنید:

```csharp
public class User
{
    public string Family { get; set; } = default!;

    [Authorize(Roles = "Admin")]
    public decimal Salary { get; set; }     // only admins can select `salary`
}
```

### ② استفاده از Middleware برای دسترسی شرطی به Field

resolver مربوط به فیلد را **پیش از** اجرا intercept کنید و بر اساس context (کاربر، tenant، headerها) تصمیم بگیرید:

```csharp
public class FieldAccessMiddleware
{
    private readonly FieldDelegate _next;

    public FieldAccessMiddleware(FieldDelegate next) => _next = next;

    public async Task InvokeAsync(IMiddlewareContext context)
    {
        var user = context.Service<IHttpContextAccessor>().HttpContext?.User;

        if (context.Selection.Field.Name.Value == "salary" &&
            user?.IsInRole("Admin") != true)
        {
            throw new GraphQLException(
                ErrorBuilder.New()
                    .SetMessage("Not authorized.")
                    .SetCode("AUTH_NOT_AUTHORIZED")
                    .Build());
        }

        await _next(context);
    }
}
```

```csharp
builder.Services
    .AddGraphQLServer()
    .UseField<FieldAccessMiddleware>();
```

### ③ Custom Resolver مبتنی بر نقش کاربر

خود resolver بسته به نقش، `null` یا خطای throwable برمی‌گرداند:

```csharp
public decimal? GetSalary([GlobalState] ClaimsPrincipal user)
    => user.IsInRole("Admin") ? _salary : null;
```

### ④ رویکرد Schema-First: Field Masking

در طراحی **schema-first**، فیلد حساس را اصلاً منتشر نکنید — آن را از schema mask کنید:

> [!quote] از منبع (ترجمه‌شده از فارسی)
> آن را اصلاً در schema به‌صورت کلی تعریف نکنید — آن را به شکل کلی در schema تعریف کنید.

یعنی فیلد را از SDL برای آن مخاطب **حذف** کنید؛ اگر باید وجود داشته باشد، یک نسخهٔ **redacted** را به‌جای مقدار خام expose کنید.

### ⑤ آن را کاملاً از schema بیرون نگه دارید

امن‌ترین فیلد، فیلدی است که وجود ندارد. اگر هیچ clientی به `salary` نیاز ندارد، modelش نکنید — یک فیلد غایب هرگز نمی‌تواند نشت کند.

## مقایسه

| تکنیک | کجا اجرا می‌شود | دانه‌بندی | ریسک |
| --------- | ---------- | ----------- | ---- |
| **`[Authorize]` روی فیلد** | attribute | به ازای هر فیلد | راحت روی فیلد تازه فراموش می‌شود |
| **Field middleware** | pipeline | به ازای نام / نوع فیلد | مرکزی، اما string-matched |
| **Custom resolver** | resolver | به ازای فیلد، به ازای نقش | منطق تکراری |
| **Field masking (schema-first)** | schema | به ازای مخاطب | به دو schema نیاز دارد |
| **حذف فیلد** | schema | — | ریسک صفر |

> [!danger] «پنهان در UI» همان authorization نیست
> client می‌تواند **هر** queryای بفرستد. اگر فیلد در schema است، `{ users { salary } }` کار می‌کند — فارغ از اینکه front-end شما چه رندر می‌کند. هرگز به UI برای پنهان کردن یک فیلد تکیه نکنید.

> [!warning] خطاهای اعتبارسنجی schema را نشت می‌دهند
> GraphQL به یک query نامعتبر با *«Cannot query field `salary` on type `User`»* جواب می‌دهد — که **تأیید می‌کند** آیا فیلدی وجود دارد. با فعال بودن هم introspection و هم پیام‌های خطا، مهاجم می‌تواند فیلدهای خصوصی شما را بدون اینکه هرگز authorized شود نقشه‌برداری کند.

> [!tip] به‌طور پیش‌فرض رد کن
> یک policy **global field authorization** اضافه کنید که رد می‌کند مگر صریحاً اجازه داده شود، سپس فیلدها را opt-in کنید. سامانه‌های opt-in همیشه از opt-out امن‌ترند — یک فیلد فراموش‌شده **بسته** شکست می‌خورد، نه باز.

> [!info] همان قاعدهٔ [[16 - Mutation]]
> mutationها دقیقاً به همان رفتار نیاز دارند: یک فیلد نوشتن، یک متد عمومی است تا وقتی policy رویش بگذارید.

> [!note] بعدی
> چک‌لیست همه چیز پیش از رفتن به production: [[24 - Checklist and Recap]].

---

**قبلی:** [[22 - Better Documentation]] · **فهرست:** [[00 - Index]] · **بعدی:** [[24 - Checklist and Recap]]

#graphql/security
