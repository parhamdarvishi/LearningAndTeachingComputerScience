---
title: Regex — فهرست
lang: fa
dir: rtl
tags:
  - regex
  - index
created: 2026-12-19
---

> [!abstract] Regex — زبان الگو، از metacharacterها تا یک الگوی debugشده
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **regular expression**: از **اینکه regex چیست و جدول metacharacterها**، از طریق همان مبانی **در C# (`System.Text.RegularExpressions`)، Python (`re`) و Go (`regexp` — RE2، بدون lookahead)**، کارگاه آنلاین **[regex101.com](https://regex101.com/)**، تا یک **cheat sheet همراه با gotchaها**.
>
> **۶ یادداشت** · به همان ترتیبی که مطالب باید یاد گرفته شود · هر نمونهٔ کد روی .NET 10، Python 3.13 و Go 1.27 اجرا شده است.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟦 ۱. مبانی · `01`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is Regex and Common Metacharacters]] |

## 🟩 ۲. همان مبانی در سه زبان · `02 – 04`

| # | یادداشت |
| :-: | ---- |
| 02 | [[02 - Regex in CSharp - Regex Class]] |
| 03 | [[03 - Regex in Python - re Module]] |
| 04 | [[04 - Regex in Go - regexp Package]] |

## 🟪 ۳. ابزار · `05`

| # | یادداشت |
| :-: | ---- |
| 05 | [[05 - Regex101 - The Online Debugger]] |

## 🟨 ۴. مرجع · `06`

| # | یادداشت |
| :-: | ---- |
| 06 | [[06 - Cheat Sheet and Gotchas]] |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#regex/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] سه dialect، هر کدام در یک جمله
> **C#**: غنی‌ترین موتور backtracking — گروه‌های نام‌دار `(?<name>…)`، lookahead/lookbehind، backreference، و پارامتر **timeout** برای الگوهای نامعتمد.
> **Python**: `re` + **raw stringها** `r"…"` و `(?P<name>…)`؛ `re.match` anchored است، `re.search` نیست؛ بدون timeout داخلی.
> **Go**: `regexp` = **RE2** — زمان خطی، **بدون lookahead، بدون lookbehind، بدون backreference**؛ flagها به‌صورت inline `(?i)(?m)(?s)`.

> [!example] الگوی تک‌صفحه‌ای که همه‌جا کار می‌کند
> ```text
> [\w.+-]+@[\w-]+(?:\.[\w-]+)+
> ```
> همان regex در C#، Python و Go — برای «find all»، «named groups» و «replace» کنار هم به [[06 - Cheat Sheet and Gotchas|فصل ۰۶]] نگاه کنید.

> [!info] پوشه‌های مرتبط
> **[[Golang/00 - Index|Golang]]** — فصل ۱۳ ([[Golang/13 - fmt Package and Strings|fmt Package and Strings]]) پکیج `strings` را پوشش می‌دهد که اغلب ابزار درست‌تری به‌جای regex است.
> **[[CSharp/00 - Index|CSharp]]** — زبانی که فصل ۰۲ کلاس `Regex` آن را مستند می‌کند.
> **[[Linux/00 - Index|Linux]]** — فصل ۱۸ ([[Linux/18 - grep and Regular Expressions|grep and Regular Expressions]]) regex در shell است: BRE/ERE/POSIX classها.

#regex/index
