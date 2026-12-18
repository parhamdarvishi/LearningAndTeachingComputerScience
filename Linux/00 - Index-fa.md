---
title: Linux — فهرست
lang: fa
dir: rtl
tags:
  - linux
  - shell
  - index
created: 2026-11-27
---

> [!abstract] Linux — خط فرمان، از اولین login تا permissions
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **Linux / shell**: از **من در این ماشین کی هستم** (`hostname`، `/etc/hosts`)، از راه **help system** (`man`)، ابزارهای **بازرسی** (`watch`، `wc`، `/proc`)، **کپی / جابجایی / حذف به‌شکل امن** (`cp`، `mv`، `rm`، `-i`، `-f`، `-r`، `-v`، aliasها، `trash-put`)، لایهٔ **login و SSH** (چه کسی نمی‌تواند login کند، `sshtunnel` + ارائه‌دهندگان VPS ایرانی)، **streamها و redirection** (`0`، `1`، `2`، `>`، `>>`)، ابزارهای **خواندن** (`less`، `head`، `tail`)، **جستجو و تبدیل** (`find`، `tr`، `sed`، `grep`، `dos2unix`)، ویرایشگر **`vi`/`vim`**، **compression در برابر archiving** (`gzip`، `bzip2`، `xz`، `zip`، `7z`، `tar`)، **دانلود** (`wget`)، **بسته‌ها** (`dpkg`، `apt`، `sources.list`، بهداشت کش، `docker-ce` در برابر `docker-ee`)، **کاربران و گروه‌ها**، و در پایان **مالکیت و مجوزها** (`chmod`، `chown`، `stat`، `umask`، sticky / setuid / setgid، `WinSCP`).
>
> **۲۵ یادداشت** · به همان ترتیبی که مطالب باید یاد گرفته شود · همه‌ی متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟦 ۱. جهت‌یابی · `01 – 04`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - Hostname and Static vs Dynamic IP]] |
| 02 | [[02 - man and the Help System]] |
| 03 | [[03 - watch and wc]] |
| 04 | [[04 - proc - meminfo and cpuinfo]] |

## 🟩 ۲. فایل‌ها، آرشیوها و درخت · `05 – 08`

| # | یادداشت |
| :-: | ---- |
| 05 | [[05 - cp, mv, rm - Moving Around Safely]] |
| 06 | [[06 - rm, -i and -f - How Never to Delete by Accident]] |
| 07 | [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]] |
| 08 | [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]] |

## 🟪 ۳. دسترسی و شبکهٔ پیرامونش · `09 – 10`

| # | یادداشت |
| :-: | ---- |
| 09 | [[09 - Who Cannot Log In on Linux]] |
| 10 | [[10 - SSHTunnel and Sanctioned Software]] |

## 🟧 ۴. Streamها، redirection و بازخورد · `11 – 12`

| # | یادداشت |
| :-: | ---- |
| 11 | [[11 - Input Output Streams and Redirection]] |
| 12 | [[12 - Verbose Mode - -v Everywhere, watch and pv]] |

## 🟨 ۵. خواندن خروجی · `13 – 14`

| # | یادداشت |
| :-: | ---- |
| 13 | [[13 - less, head and tail]] |
| 14 | [[14 - find - Searching and Acting on Files]] |

## 🟫 ۶. پردازش متن · `15 – 18`

| # | یادداشت |
| :-: | ---- |
| 15 | [[15 - tr - Translating and Deleting Characters]] |
| 16 | [[16 - sed - Stream Editing and Streams]] |
| 17 | [[17 - dos2unix - CRLF, BOM and Line Endings]] |
| 18 | [[18 - grep and Regular Expressions]] |

## 🟥 ۷. ویرایشگر · `19`

| # | یادداشت |
| :-: | ---- |
| 19 | [[19 - vi and vim]] |

## ⬛ ۸. فشرده‌سازی و آرشیو · `20`

| # | یادداشت |
| :-: | ---- |
| 20 | [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]] |

## 🟦 ۹. تهیهٔ نرم‌افزار · `21 – 23`

| # | یادداشت |
| :-: | ---- |
| 21 | [[21 - wget - Downloading Files]] |
| 22 | [[22 - dpkg - The Low-level Package Manager]] |
| 23 | [[23 - apt - Advanced Package Tool and Disk Hygiene]] |

## 🟩 ۱۰. هویت‌ها · `24`

| # | یادداشت |
| :-: | ---- |
| 24 | [[24 - Users and Groups in Linux]] |

## 🟪 ۱۱. مجوزها · `25`

| # | یادداشت |
| :-: | ---- |
| 25 | [[25 - Linux Permissions - chmod, chown, stat and Special Bits]] |

## 📎 پیوست

| # | یادداشت |
| :-: | ---- |
| — | [[26 - Cheat Sheet and Gotchas]] *(خلاصهٔ یک‌صفحه‌ای + تله‌ها)* |
| — | [[Style Snippet]] *(CSS اختیاری این پوشه)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#linux/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] چرا این ترتیب
> توالی **ساخته شده است، نه کپی**. سه اصل:
> ۱. **جهت‌یابی → بازرسی → تغییر.** پیش از آنکه چیزی را لمس کنید به `hostname` و `man` نیاز دارید، و پیش از آنکه بتوانید چیزی را *اندازه بگیرید* به `/proc` + `wc`.
> ۲. **ابزارهای مخرب، داستان کامل امنیتشان را یک‌جا می‌گیرند.** `cp`، `mv`، `rm`، `-i`، `-f`، `-r`، `-v`، aliasها و `trash-put` کنار هم می‌نشینند (05–07، 12) چون این flagها فقط در کنار هم معنا پیدا می‌کنند — و *پیش از* اولین `rm -rf` خواننده.
> ۳. **خواندن → تبدیل → بسته‌بندی → مالکیت.** `less/head/tail` → `find/tr/sed/grep` → `tar` → `apt` → کاربران → مجوزها. مجوزها آخر می‌آیند چون هر فصل قبلی دلیلی برای نیاز به آن‌ها ساخته است.

> [!info] استایل‌دهی
> برای snippet اختیاری `linux-notes.css` به [[Style Snippet]] نگاه کنید — این snippet طرح رنگی ترمینال (tux amber + slate)، calloutهای رنگی‌کدشده و palette آرام‌تری برای code اضافه می‌کند. به این پوشه محدود است، پس نمی‌تواند به یادداشت‌های پوشهٔ دیگری نشت کند.

> [!note] سیاست ترجمه و راستی‌آزمایی
> مطالب منبع انگلیسی و فارسی را ترکیب کرده‌اند. در این یادداشت‌ها **هر جملهٔ فارسی به انگلیسی بازنویسی شده است**؛ اصطلاح تخصصی انگلیسی همه‌جا (از جمله داخل جدول‌ها و commentهای کد) نگه داشته شده است.
> هر دستور این‌جا پیش از نوشته‌شدن روی **یک shell واقعی اجرا شده است** (Ubuntu 24.04، bash 5.2)، و بلوک‌های خروجی کپی‌های پیراسته‌ای از خروجی واقعی هستند. هر جا رفتاری بین توزیع‌ها یا بین یک **PC** و یک **VPS** فرق می‌کند، یادداشت صریحاً می‌گوید.
> حقایقی که با بازار تغییر می‌کنند (قیمت VPS ایرانی، میزبان‌های mirror، سرورهای SSPanel مشخص) به‌جای بیان‌شدن به‌عنوان حقیقت دائمی با **[verify]** علامت‌گذاری شده‌اند.

> [!info] پوشه‌های مرتبط
> **[[Docker/00 - Index|Docker]]** — فصل 11 ([[Docker/11 - Docker on Linux|Docker on Linux]]) همان گردش‌کار `apt` + GPG-key + `sources.list.d` است که [[23 - apt - Advanced Package Tool and Disk Hygiene]] با جزئیات توضیح می‌دهد، و `docker-ce` در برابر `docker-ee` این‌جا پوشش داده شده است.
> **[[OS/00 - Index|OS]]** — فرایندها، حافظه و واژگان kernel پشت `/proc` در [[04 - proc - meminfo and cpuinfo]].
> **[[Golang/00 - Index|Golang]]** — هر سرور Go که می‌نویسید روی ماشینی اجرا می‌شود که *کاربران، پورت‌ها و مجوزهایش* در [[24 - Users and Groups in Linux]] و [[25 - Linux Permissions - chmod, chown, stat and Special Bits]] تعریف شده‌اند.

#linux/index

---

> [!note] یادداشت نسخهٔ `-fa`
> این فایل ترجمهٔ فارسی همان مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.
