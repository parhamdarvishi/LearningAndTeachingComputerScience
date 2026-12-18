---
title: Voyager
lang: fa
dir: rtl
chapter: 21
section: Documentation و Tooling
tags:
  - graphql
  - voyager
  - introspection
  - tooling
created: 2026-11-15
---

> [!abstract] فصل ۲۱ — Documentation و Tooling
> **Voyager** یک endpoint در حال اجرای GraphQL را introspect می‌کند و **schema را به‌شکل یک گراف می‌کشد** —
> typeها nodeها هستند، relationshipها یال‌ها.

# ۲۱ — Voyager

## چه می‌کند (از منبع)

- endpoint در حال اجرای GraphQL شما را **introspect** می‌کند (با استفاده از قابلیت **introspection** داخلی GraphQL).
- schema را به‌شکل یک گراف **بصری‌سازی** می‌کند که در آن:
  - ● **typeها node هستند.**
  - ● **relationshipها بین typeها یال هستند.**
- به شما اجازه می‌دهد در typeها، فیلدها و relationshipها **کلیک کنید** تا بفهمید همه چیز چطور به هم وصل می‌شود.
- **فقط-خواندنی** است — نمی‌توانید مثل **GraphiQL** یا **Banana Cake Pop** در آن query اجرا کنید، اما می‌توانید ساختار را کاوش کنید.

## آناتومی

```text
          ┌─────────┐   soldBy: Shop!    ┌─────────┐
          │  Fruit  │ ─────────────────► │  Shop   │
          └─────────┘                    └─────────┘
               ▲                              │
               │ nutrients: [Nutrient!]!     │ sells: [Fruit!]!
               │                              ▼
          ┌──────────┐                  ┌───────────┐
          │ Nutrient │                  │  Address  │
          └──────────┘                  └───────────┘
             ▲ node = a TYPE          ▲ edge = a FIELD whose type is another OBJECT
```

| دیداری | مفهوم schema |
| ------ | -------------- |
| **node** | یک type (object، interface، union، enum) |
| **edge** | یک فیلد که یک type **غیر-scalar** برمی‌گرداند |
| **اندازه / رنگ node** | تعداد referenceهای ورودی |
| **کلیک** | بررسی زندهٔ فیلدهای آن type |

## چه وقت از Voyager استفاده می‌کنیم؟

> [!quote] از منبع
> - فهمیدن **schemaهای پیچیدهٔ GraphQL** (به‌ویژه وقتی یک schema موجود را به ارث می‌برید).
> - onboard کردن **توسعه‌دهندگان تازه** که باید «تصویر بزرگ» مدل دادهٔ شما را ببینند.
> - debugging **relationshipهای بین typeها**.
> - مستندسازی API برای **stakeholderهای غیر-توسعه‌دهنده**.

## راه‌اندازی آن

```csharp
// Program.cs — the GraphQL.Server.Ui.Voyager package
app.UseGraphQLVoyager("/graphql-voyager", new VoyagerOptions
{
    GraphQLEndPoint = "/graphql"
});
```

```text
http://localhost:5000/graphql-voyager   ← the schema graph
```

> [!info] Voyager یک **client** از introspection است
> query استاندارد `__schema` را می‌فرستد و پاسخ را رندر می‌کند. چیزی در schema شما نصب نمی‌شود — که همچنین یعنی **دقیقاً** هر چه هر clientی می‌بیند را نشان می‌دهد.

> [!warning] به‌عمد فقط-خواندنی
> در Voyager نمی‌توانید query اجرا کنید. از آن برای **فهمیدن** استفاده کنید، سپس به Banana Cake Pop بروید تا **اجرا کنید**. این تفکیک عمدی است: visualiser هرگز به دادهٔ شما دست نمی‌زند.

> [!danger] Voyager کل schema شما را expose می‌کند
> Introspection به‌طور پیش‌فرض یک query **بدون احراز هویت** است. در production، یا **introspection را غیرفعال کنید** (`builder.Services.AddGraphQLServer().DisableIntrospection()`) یا مسیرهای UI را به development محدود کنید — وگرنه کل مدل دادهٔ شما عمومی می‌شود.

> [!tip] اول Voyager، بعد سؤال‌ها
> وقتی یک schema با ۲۰۰ type را به ارث می‌برید، یک نگاه ۳۰ ثانیه‌ای به گراف Voyager بیش از یک ساعت خواندن SDL جواب می‌دهد. سریع‌ترین ابزار **onboarding** در ecosystem گراف‌کیو‌ال است.

> [!note] بعدی
> تبدیل آن کاوش به مستندات دائمی و قابل‌اشتراک: [[22 - Better Documentation]].

---

**قبلی:** [[20 - Types in GraphQL]] · **فهرست:** [[00 - Index]] · **بعدی:** [[22 - Better Documentation]]

#graphql/tooling
