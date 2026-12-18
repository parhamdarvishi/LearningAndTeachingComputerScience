---
title: Container، Component و Code Diagramها
lang: fa
dir: rtl
chapter: 10
section: Diagramها
tags:
  - c4-model
  - diagrams
  - container-diagram
  - component-diagram
  - code-diagram
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — Diagramها
> سطوح **۲ تا ۴**: **container diagram** (و چیزی که عمداً از آن حذف شده)، **component diagram** (و این‌که چه وقت ارزش رسم کردن دارد)، و **code diagram** (فقط وقتی ارزش افزوده دارد).

# ۱۰ — Container، Component و Code Diagramها

## Container diagram — سطح ۲

> [!quote] یادداشتی دربارهٔ container diagram
> این diagram **هیچ چیزی دربارهٔ clustering، load balancerها، replication، failover و غیره نمی‌گوید** چون احتمالاً **در محیط‌های مختلف متفاوت است** (مثلاً production، staging، development و غیره). این اطلاعات بهتر است از طریق یک یا چند **deployment diagram** ثبت شود.

```text
[Person: Customer]
        │
        ▼
┌────────────────────────────────────────────────────────────────────┐
│                    Internet Banking System                         │
│                                                                    │
│  [SPA]  ── makes API calls ──►  [API Application]  ── sends ──► [E-mail]  │
│                                        │ uses                      │
│                                        ▼                           │
│                                  [Database]  ◄── reads from        │
│                                        │                           │
└────────────────────────────────────────┼───────────────────────────┘
                                         │ gets account data
                                         ▼
                             [Mainframe Banking System]
```

> [!warning] همین حذف‌ها، خودش ویژگی است
> **بدون clustering، بدون load balancer، بدون replication، بدون failover.** این‌ها به ازای هر محیط متفاوت‌اند و سریع تغییر می‌کنند؛ اگر آن‌ها را اینجا بگذارید یعنی diagram بیشتر اوقات اشتباه است. اگر به آن‌ها نیاز دارید، به ازای هر محیط یک **deployment diagram جداگانه** رسم کنید.

## Component diagram — سطح ۳

> [!quote] یادداشتی دربارهٔ component diagram
> **نه، فقط زمانی component diagram بسازید که حس کنید ارزش افزوده دارند**، و برای مستندسازی طولانی‌مدت **تولید خودکار آن‌ها را در نظر بگیرید**.

```text
┌──────────────── Internet Banking System — API Application [Container] ───────────────┐
│                                                                                       │
│  [Sign In Component] ──► [Security Component]                                          │
│         │ uses                  │ uses                                                 │
│         ▼                       ▼                                                      │
│  [Accounts Component] ──► [E-mail Component] ── sends e-mail ──► [E-mail System]        │
│         │ reads/writes                                                                 │
│         ▼                                                                              │
│  [Database]                                                                             │
│         │                                                                              │
│  [Mainframe Banking System] ◄── gets account data and makes payments                   │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

> [!info] خواندن نمونه
> شکل component این منبع، container **API Application** را باز می‌کند، با componentهایی که با **Database**، **E-mail System** و **Mainframe Banking System** حرف می‌زنند، با روابط *«makes API calls to»*، *«reads from»*، *«sends e-mail»* و *«gets account data and makes payments»*.

> [!tip] آزمون «آیا ارزش افزوده دارد؟»
> یک component diagram وقتی ارزش افزوده دارد که به سؤالی پاسخ دهد که با شمردن folderها *نمی‌توانید* پاسخ دهید: **کدام بخش مجاز است کدام را صدا بزند**، **تغییر از کجا به جاهای دیگر ripple می‌زند**، **coupling پرخطر کجاست**. اگر diagram فقط «همه همه را صدا می‌زنند» است، از آن صرف‌نظر کنید.

## Code diagram — سطح ۴

> [!quote] یادداشتی دربارهٔ code diagram
> آن را **فقط اگر ارزش افزوده دارد رسم کنید** — و یادتان باشد که code را تکرار می‌کند، پس یا خودکار تولیدش کنید یا بپذیرید که زودتر از رده خارج می‌شود.

> [!danger] هزینهٔ سطح ۴
> شکل خودِ منبع برای این level یک قطعهٔ ناخواناست — یک هشدار به‌جا. diagramهای code پرهزینه‌ترین برای نگهداری و کم‌استفاده‌ترین هستند. **class diagramهای تولیدشده** را ترجیح دهید، یا یک sketch دستی کوتاه از یک ناحیهٔ دشوار.

## انتخاب سطح

```text
 Who is the reader?
        │
        ├── Non-technical / new joiner ──────────►  Level 1  Context
        │
        ├── Developer, new to the system ────────►  Level 2  Container
        │
        ├── Architect / reviewer of one app ─────►  Level 3  Component
        │
        └── You, debugging one pattern ──────────►  Level 4  Code   (maybe)
```

> [!success] نسخهٔ پیش‌فرض
> **سطح ۱ و سطح ۲ تقریباً همیشه ارزش رسم کردن را دارند.** سطح ۳ برای آن یک یا دو container که واقعاً پیچیده‌اند. سطح ۴ تقریباً هرگز — خود code *همان* diagram سطح ۴ است.

> [!info] بازگشت به ابتدا
> مدل، abstractionها و diagramها در کنار هم → [[00 - Index]].

---

**قبلی:** [[09 - System Context Diagram]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Style Snippet]]

#c4-model/diagrams
