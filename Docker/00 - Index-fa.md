---
title: Docker — فهرست
lang: fa
dir: rtl
tags:
  - docker
  - containers
  - index
created: 2026-12-18
---

> [!abstract] Docker — کانتینرها، از «چرا» تا «تحویل»
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **Docker (as a developer)**: از **اینکه Docker چیست** و دو قابلیت kernel که بر آن ساخته شده (**namespaces** + **cgroups**)، از طریق **containerها** و **تاریخ**‌شان، **components** داکر، خط لوله‌ی **Dockerfile** ← **image** ← **container**، **Docker Compose**، **DevPod و Dev Containers**، **اصطلاحات**، **basic taxonomy** و در پایان **نصب Docker روی Linux**.
>
> **۱۱ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همه‌ی متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟦 ۱. مبانی · `01 – 02`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is Docker]] |
| 02 | [[02 - What is a Container]] |

## 🟩 ۲. تاریخ کانتینر · `03`

| # | یادداشت |
| :-: | ---- |
| 03 | [[03 - Brief History of Container Technology]] |

## 🟪 ۳. Scaling و کاربردها · `04 – 05`

| # | یادداشت |
| :-: | ---- |
| 04 | [[04 - Scale Up and Scale Out]] |
| 05 | [[05 - Docker Use Cases]] |

## 🟧 ۴. Virtual Machines در برابر Containers · `06`

| # | یادداشت |
| :-: | ---- |
| 06 | [[06 - Virtual Machines vs Containers]] |

## 🟨 ۵. اجزای Docker و CLI · `07`

| # | یادداشت |
| :-: | ---- |
| 07 | [[07 - Docker Components and CLI]] |

## 🟫 ۶. Imageها و Dockerfile · `08`

| # | یادداشت |
| :-: | ---- |
| 08 | [[08 - Dockerfile and Docker Image]] |

## 🟥 ۷. Compose و محیط‌های توسعه · `09`

| # | یادداشت |
| :-: | ---- |
| 09 | [[09 - Docker Compose and DevPod Devcontainer]] |

## ⬛ ۸. اصطلاحات و Taxonomy · `10`

| # | یادداشت |
| :-: | ---- |
| 10 | [[10 - Docker Terminology and Taxonomy]] |

## 🟦 ۹. Docker روی Linux · `11`

| # | یادداشت |
| :-: | ---- |
| 11 | [[11 - Docker on Linux]] |

## ⬛ پیوست

| # | یادداشت |
| :-: | ---- |
| — | [[Style Snippet]] *(CSS اختیاری این پوشه)* |
| — | [[Docker(as developer)]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوه‌ی خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#docker/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای snippet اختیاری `docker-notes.css` به [[Style Snippet]] نگاه کنید — این snippet پالت Docker (آبی نهنگ + آبی آسمانی)، calloutهای رنگی و پالتی آرام‌تر برای code را اضافه می‌کند. این استایل به همین پوشه محدود است، پس نمی‌تواند به یادداشت‌های پوشه‌های دیگر سرریز کند.

> [!note] سیاست ترجمه
> فایل اصلی ترکیبی از انگلیسی و فارسی است (و بخشی از آن راست‌به‌چپ نوشته شده بود). در این یادداشت‌ها **هر جمله‌ی فارسی به انگلیسی بازنویسی شده است**؛ اصطلاح تخصصی انگلیسی در همه‌جا حفظ می‌شود، حتی داخل جدول‌ها، diagramها و متن جاری.
>
> نسخه‌ی `-fa` هر یادداشت، ترجمه‌ی فارسی همان مطالب است: **اصطلاحات تخصصی حوزه‌ی کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] پوشه‌های مرتبط
> **[[00 - Index|DotnetNet Aspire]]** — ارکستراسیون اپلیکیشن‌ها و کانتینرهای چندپروژه‌ای به‌صورت محلی؛ container runtime مورد نیازش Docker یا Podman است.
> **[[00 - Index|Architecture]]** — microserviceها، و اینکه چرا container واحد استقرار (deployment) یک سبک توزیع‌شده است.
> **[[00 - Index|Linux]]** — دستورهای shell و مدیریت بسته‌ها که در [[11 - Docker on Linux]] استفاده شده‌اند (برای مبانی فایل‌سیستم به [[File System]] نگاه کنید).
> **[[00 - Index|REST API with ASP.NET Core]]** — APIای که با شعار *build once, run anywhere* در کانتینر قرار می‌گیرد.

#docker/index