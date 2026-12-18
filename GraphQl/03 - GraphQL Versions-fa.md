---
title: نسخه‌های GraphQL
lang: fa
dir: rtl
chapter: 3
section: مبانی
tags:
  - graphql
  - versioning
  - api-evolution
created: 2026-11-15
---

> [!abstract] فصل ۰۳ — مبانی
> GraphQL یک **specification** است، نه یک محصول. هر انتشار از میان
> **draft → release candidate → stable** می‌گذرد، و پایداری **به ازای هر feature** سنجیده می‌شود، نه به ازای هر نسخه.

# ۰۳ — نسخه‌های GraphQL

## چرخهٔ انتشار در منبع

تصویر منبع یک خط زمانی از انتشارهای specification با **مرحلهٔ بلوغ** آن‌ها را نشان می‌دهد — از *for testing / for use in development* تا *for use in production*:

```text
2019-04   API 2019-04   Stable          Unsupported
2019-07   API 2019-07   Release candidate   Stable
2019-10   API 2019-10   Release candidate   Stable
2020-01   2020-01       Release candidate   Stable
2020-04   API 2020-04   Release candidate   Stable · Unstable · In development

          ├──── draft ────┼──── release candidate ────┼──── stable ────┤
          for testing      for use in development      for use in production
                                                       (previous stable = not usable)
```

## مرحله‌ها چه یعنی

| مرحله | معنا | برای production امن است؟ |
| ----- | ------- | -------------------- |
| **Draft** | ایده‌ای در حال نوشتن؛ هر لحظه می‌تواند عوض شود | ❌ نه |
| **Release candidate** | feature-complete، فقط شفاف‌سازی انتظار می‌رود | ⚠️ فقط development |
| **Stable** | نهایی؛ تغییر نیاز به proposal تازه دارد | ✅ بله |
| **Unsupported** | stable قدیمی‌تری که جایگزین شده | ❌ نه |

> [!info] «نسخه‌های» GraphQL، نسخه‌های API شما نیستند
> `API 2020-04` یک نسخه از **سند specification** (`graphql-spec`) است. **API خود شما** **یک** schema دارد که **تکامل** می‌یابد — GraphQL عمداً **هیچ URL/version bumping** مثل `api/v1`، `api/v2` ندارد.

## API مربوط به GraphQL چطور به‌جای versioning تکامل می‌یابد

| رویکرد REST | رویکرد GraphQL |
| ------------- | ---------------- |
| URL را bump کن → `api/v2/...` | فیلد را **deprecate کن**: `oldField @deprecated(reason: "use newField")` |
| v1 را برای همیشه زنده نگه دار | فیلد را فقط وقتی حذف کن که clientها دیگر تقاضایش نکنند |
| clientها باید مهاجرت کنند | clientهایی که هرگز فیلد را نخواسته‌اند دست‌نخورده می‌مانند |

```graphql
type User {
  name: String!
  fullName: String!  @deprecated(reason: "Use `name` instead.")
}
```

> [!tip] قاعدهٔ فقط-افزودنی
> افزودن یک **field**، یک **argument اختیاری**، یا یک **type تازه** امن است. حذف یک field، یا تغییر یک type از nullable به **non-null**، یک **breaking change** است.

> [!warning] Deprecation توصیه است، نه اجبار
> `@deprecated` فقط در **introspection** و در هشدارهای tooling ظاهر می‌شود. هیچ چیزی در server، queryای را که هنوز فیلد deprecated را می‌طلبد رد نمی‌کند — پس باید metricهایتان را پیش از حذف تماشا کنید.

> [!danger] هرگز نامی را دوباره استفاده نکنید
> اگر `User.name` قبلاً `String!` بود و بعداً یک **object** در آنجا می‌خواهید، type را در جا عوض نکنید — `User.nameInfo` را اضافه و `name` را deprecate کنید. استفادهٔ مجدد از یک نام با type متفاوت، هر client را بی‌صدا می‌شکند.

---

**قبلی:** [[02 - REST vs GraphQL]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Anatomy of a GraphQL Server]]

#graphql/versioning
