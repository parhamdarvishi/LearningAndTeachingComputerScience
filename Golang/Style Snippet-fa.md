---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - golang
  - go
  - meta
created: 2026-11-15
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت این‌جا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet اختیاری را مستند می‌کند که یک **palette رنگی Go**، calloutهای رنگی، headingهای کارت‌مانند و پالتی آرام‌تر برای code اضافه می‌کند.
>
> این یادداشت فقط documentation است — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. افزودن snippet

> [!tip] از قبل انجام شده
> stylesheet همراه پوشه در **`Golang/_css/golang-notes.css`** قرار دارد و در `.obsidian/snippets/` به نام **`golang-notes.css`** ثبت شده است. آن را در *Settings → Appearance → CSS snippets* فعال کنید.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. فایل **`golang-notes.css`** از قبل آنجاست (یا از `Golang/_css/` کپی کنید).
4. snippet را در فهرست فعال کنید.

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید — وگرنه code blockها، دیاگرام‌های ASCII و جدول‌ها آینه‌ای به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟦 Cyan `#00add8` | مقدمه‌ای بر Go | آبی gopher در Go — تاریخچه، حرفه |
| 🟩 Green `#2d9d78` | Tooling | `gofmt`، `go run`، نصب، مثال‌ها |
| 🟪 Purple `#7c5cbf` | مبانی زبان | interfaceها، embedding، paradigmها |
| 🟧 Orange `#d97706` | Variableها و typeها | verbهای `fmt`، conversionها |
| 🟨 Amber `#d29922` | Functionها و runtime | هشدارها، receiverها، تله‌های `nil` |
| 🟥 Red `#c0392b` | طراحی و data structureها | arrayهای مشترک، mapهای nil، panicها |

## ۳. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | متن عیناً از منبع (در صورت نیاز ترجمه‌شده) |
| `> [!info]` | تعریف، یا توضیح «چطور کار می‌کند» |
| `> [!example]` | نمونهٔ کد، جدول یا تمرین |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک درستی یا کارایی |
| `> [!success]` | خلاصه یا راهنمای تصمیم |

## ۴. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Packages and Modules   # note title
chapter: 14                   # numeric position in the material
section: Language Foundations # grouping used by the index
tags: [golang, go, packages, modules]
created: 2026-11-15
---
```

> [!tip] نمونهٔ query
> ````text
> ```dataview
> TABLE chapter, section
> FROM "Golang"
> WHERE chapter
> SORT chapter ASC
> ```
> ````

## ۵. ساختار پوشه

```text
Golang/
├── 00 - Index.md
├── 01 - What is Go.md
├── …
├── 24 - Data Structures - Arrays, Slices and Maps.md
├── Style Snippet.md
├── Go.md                    ← original source material (unchanged)
└── _css/
    └── golang-notes.css     ← source copy of the Obsidian snippet
```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[24 - Data Structures - Arrays, Slices and Maps]]

#go/meta
