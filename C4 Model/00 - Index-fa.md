---
title: C4 Model — فهرست
lang: fa
dir: rtl
tags:
  - c4-model
  - index
created: 2026-11-15
---

> [!abstract] C4 Model — چهار سطح بزرگ‌نمایی برای software architecture
> یک مرجع کامل و فصل‌به‌فصل از مطالب **C4 model**: **مدل چیست** و چرا وجود دارد، **سلسله‌مراتب abstraction** (software systems → containers → components → code)، **container** و **انواع آن**، **component** و ارتباطش با code، و در انتها **چهار نوع diagram** (system context، container، component، code).
>
> **۱۱ یادداشت** (۱۰ فصل + یک appendix سبک) · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 02`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is the C4 Model]] |
| 02 | [[02 - Abstraction]] |

## 🟦 ۲. Containerها · `03 – 05`

| # | یادداشت |
| :-: | ---- |
| 03 | [[03 - Container]] |
| 04 | [[04 - Container Types]] |
| 05 | [[05 - Container - Questions and Answers]] |

## 🟩 ۳. Componentها · `06 – 07`

| # | یادداشت |
| :-: | ---- |
| 06 | [[06 - Component]] |
| 07 | [[07 - Component vs Code]] |

## 🟨 ۴. Code · `08`

| # | یادداشت |
| :-: | ---- |
| 08 | [[08 - Code]] |

## 🟧 ۵. Diagramها · `09 – 10`

| # | یادداشت |
| :-: | ---- |
| 09 | [[09 - System Context Diagram]] |
| 10 | [[10 - Container, Component and Code Diagrams]] |

## ⬛ Appendix

| # | یادداشت |
| :-: | ---- |
| — | [[11 - Style Snippet]] *(CSS اختیاری برای این پوشه)* |
| — | [[C4 Model]] *(متن اصلی منبع)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#c4-model/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای دیدن snippet اختیاری `c4-model-notes.css` به [[11 - Style Snippet]] مراجعه کنید — این snippet از قبل در `.obsidian/snippets/` نصب شده است و palette رنگی C4 (violet → indigo → teal → amber → orange)، calloutهای رنگ‌بندی‌شده، headingهای کارت‌مانند و یک palette آرام‌تر برای code در این پوشه را اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی ترکیبی از انگلیسی و فارسی است (و بخشی از آن راست‌به‌چپ نوشته شده بود، بنابراین بعضی خطوط فارسی برعکس و تکه‌تکه رسیده‌اند). در نسخهٔ انگلیسی این یادداشت‌ها **همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند**؛ اصطلاح تخصصی انگلیسی در همه‌جا حفظ می‌شود، حتی داخل جدول‌ها، diagramها و متن جاری.
>
> این نسخه (`-fa`) ترجمهٔ فارسی همان مطالب است؛ **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] پوشه‌های مرتبط
> **[[00 - Index|Architecture]]** — architecture characteristics، سبک‌ها و نیروهایی که یک سیستم را شکل می‌دهند.
> **[[00 - Index|System Design]]** — high-level و low-level design، architecture diagramها.
> **[[00 - Index|Clean Architecture]]** — ساختار لایه‌ای داخلی یک container واحد.
> **[[00 - Index|Domain Driven Design]]** — bounded contextها، که معمولاً به containerها یا systemها نگاشت می‌شوند.
> **[[00 - Index|Microservice]]** — بسیاری از «container»ها در یک C4 container diagram.
> **[[00 - Index|Docker]]** — به تداخل نام دقت کنید: یک Docker container یک *جزئیات پیاده‌سازی* از یک C4 container است.

#c4-model/index
