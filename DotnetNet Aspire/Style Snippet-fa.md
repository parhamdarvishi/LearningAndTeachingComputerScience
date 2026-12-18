---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - dotnet-aspire
  - meta
created: 2026-11-15
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت این‌جا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet اختیاری را مستند می‌کند که **palette مربوط به .NET Aspire**، calloutهای رنگی و پالتی آرام‌تر برای code اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. snippet

> [!tip] از قبل راه‌اندازی شده
> stylesheet همراه پوشه در **`DotnetNet Aspire/_css/aspire-notes.css`** قرار دارد و در `.obsidian/snippets/` به نام **`aspire-notes.css`** ثبت شده است. در *Settings → Appearance → CSS snippets* فعال است.
> رنگ‌های همین صفحه‌ای که می‌خوانید از همین snippet می‌آید، پس اگر صفحه تخت به نظر می‌رسد، snippet خاموش است.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. فایل **`aspire-notes.css`** از قبل آنجاست (یا از `DotnetNet Aspire/_css/` کپی کنید).
4. snippet را در فهرست فعال کنید.

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید — وگرنه code blockها، دیاگرام‌های ASCII و جدول‌ها آینه‌ای (mirrored) به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 .NET purple `#512bd4` | مقدمه و platform | عنوان‌ها، فهرست، سرآیند فصل‌ها |
| 🟦 Blue `#1f6feb` | شروع کار | quick start، اصطلاحات، پیش‌نیازها |
| 🟨 Amber `#d29922` | Smart defaults | observability، resiliency، health checkها |
| 🟩 Green `#2d9d78` | Dashboard | resourceها، traceها، پورت‌ها |
| 🟧 Orange `#d97706` | Orchestration و tooling | AppHost، before/after |
| 🟫 Brown `#8a5a2b` | Service discovery | configuration، متغیرهای تزریق‌شده |
| 🟥 Red `#d6336c` | Integrationها و deployment | containerها، publish |
| ⬛ Slate `#4c566a` | پیوست | این صفحه، مطالب منبع |

## ۳. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | متن یا code عیناً از اسلایدهای منبع |
| `> [!info]` | یک مفهوم، یا توضیح «چطور کار می‌کند» |
| `> [!example]` | دنبالهٔ دستور، گام demo، یا نمونهٔ جدول |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک production / از دست رفتن داده |
| `> [!success]` | خلاصه یا راهنمای تصمیم |

## ۴. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Bases / Dataview کار کنند:

```yaml
---
title: Service Discovery with .NET Aspire   # note title
chapter: 16                                 # numeric position in the material
section: Service Discovery                  # grouping used by the index
tags: [dotnet-aspire, service-discovery]    # folder tag first
created: 2026-11-15
---
```


## ۵. snippet چه کاری انجام می‌دهد

| Selector | اثر |
| -------- | ------ |
| `h1` | خط بنفش زیر عنوان یادداشت |
| `h2` / `h3` / `h4` | spineهای رنگی سمت چپ: violet، teal، orange |
| `thead th` | پس‌زمینهٔ ثانویه با حاشیهٔ بنفش پایین |
| `code` | pill مربوط به inline code با ته‌رنگ بنفش |
| `pre` | spine بنفش سمت چپ؛ بلوک‌های `csharp` / `json` / `yaml` / `bash` / `text` spine سبز می‌گیرند |
| `.callout[...]` | یک رنگ به ازای هر نوع callout (abstract = بنفش، tip = teal، danger = قرمز، …) |
| `a.tag` | pillهای گرد مربوط به tag |
| `p:last-of-type a.internal-link` | لینک‌های **Prev / Index / Next** به‌صورت پررنگ |

> [!info] Scope
> همه چیز با `.workspace-leaf-content[data-path^="DotnetNet Aspire"]` پیشوند شده است، پس این snippet **فقط** روی یادداشت‌های داخل پوشهٔ `DotnetNet Aspire` اثر می‌گذارد و نمی‌تواند به `Redis`، `Golang` یا هر پوشهٔ دیگری سرریز کند.

## ۶. ساختار پوشه

```text
DotnetNet Aspire/
├── 00 - Index.md
├── 01 - What is .NET Aspire.md
├── 02 - Build Anything with a Unified Platform.md
├── 03 - Quick Start.md
├── 04 - Terminology.md
├── 05 - Initial App Walkthrough (Demo).md
├── 06 - Smart Defaults Overview.md
├── 07 - Observability.md
├── 08 - Resiliency.md
├── 09 - Health Checks.md
├── 10 - Developer Dashboard.md
├── 11 - Integrating the Developer Dashboard.md
├── 12 - Orchestration Before.md
├── 13 - Orchestration with .NET Aspire.md
├── 14 - Visual Studio Tooling for .NET Aspire.md
├── 15 - Service Discovery Before.md
├── 16 - Service Discovery with .NET Aspire.md
├── 17 - Hosting Integrations.md
├── 18 - Client Integrations.md
├── 19 - Flexible Integrations and Deployment.md
├── 20 - References and Why Aspire.md
├── Style Snippet.md
├── NET Aspire.md                 ← original source material (unchanged)
└── _css/
    └── aspire-notes.css          ← source copy of the Obsidian snippet
```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[20 - References and Why Aspire]]

#dotnet-aspire/meta
