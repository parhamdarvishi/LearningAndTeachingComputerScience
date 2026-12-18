---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - entity-framework
  - ef-core
  - meta
created: 2026-11-14
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت این‌جا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet اختیاری را مستند می‌کند که یک **palette رنگی Entity Framework**، calloutهای رنگی، headingهای کارت‌مانند و پالتی آرام‌تر برای code اضافه می‌کند.
>
> این یادداشت فقط documentation است — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. افزودن snippet

> [!tip] از قبل انجام شده
> stylesheet همراه پوشه در **`Entity Framework/_css/entity-framework-notes.css`** قرار دارد و در `.obsidian/snippets/` به نام **`entity-framework-notes.css`** ثبت شده است. آن را در *Settings → Appearance → CSS snippets* فعال کنید.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. فایل **`entity-framework-notes.css`** از قبل آنجاست (یا از `Entity Framework/_css/` کپی کنید).
4. snippet را در فهرست فعال کنید.

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید، وگرنه code blockها، دیاگرام‌های ASCII و جدول‌ها آینه‌ای به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Purple `#68217a` | مبانی | نظریهٔ .NET / O/RM |
| 🟩 Green `#2d9d78` | شروع کار | `DbContext`، ذخیره‌سازی |
| 🟦 Blue `#1f6feb` | Modelling | conventionها، Fluent API |
| 🟧 Orange `#d97706` | Relationshipها | owned typeها، inheritance |
| 🟨 Amber `#d29922` | Runtime | change tracking، migrationها |
| 🟥 Red `#c0392b` | Querying | N+1، ریسک‌های کارایی |

## ۳. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | تعریف یا فهرست عیناً از منبع |
| `> [!info]` | تعریف، یا توضیح «چطور کار می‌کند» |
| `> [!example]` | یک نمونهٔ کد یا modelling |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک درستی یا کارایی |
| `> [!question]` | یک پرسش به سبک مصاحبه |
| `> [!success]` | پاسخ آن پرسش |

## ۴. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Conventions in EF      # note title
chapter: 6                    # numeric position in the material
section: Modelling            # grouping used by the index
tags: [entity-framework, ef-core, conventions]
created: 2026-11-14
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Entity Framework"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[17 - Interview Questions]]

#ef/meta
