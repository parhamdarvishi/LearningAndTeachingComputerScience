---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - linux
  - meta
created: 2026-11-27
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت این‌جا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که **palette ترمینال** (tux amber + slate)، calloutهای رنگی‌کدشده، headingهای کارت‌مانند و palette آرام‌تری برای code برای این پوشه اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. snippet

> [!tip] چطور فعالش کنید
> stylesheet همراه پوشه در **`Linux/_css/linux-notes.css`** است. آن را به `.obsidian/snippets/linux-notes.css` کپی کنید، سپس در *Settings → Appearance → CSS snippets* فعالش کنید.
> رنگ‌های صفحه‌ای که می‌خوانید دقیقاً از همین snippet می‌آیند؛ اگر صفحه تخت به نظر می‌رسد، snippet خاموش است.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. **`linux-notes.css`** را از `Linux/_css/` به آن پوشه کپی کنید.
4. روی آیکون refresh بزنید و snippet را در فهرست فعال کنید.

> [!warning] برای این پوشه `persian-rtl.css` را خاموش نگه دارید
> این یادداشت‌ها **به انگلیسی** نوشته شده‌اند، پس هر snippet مربوط به RTL را غیرفعال بگذارید — وگرنه code blockها، درخت‌های ASCII، خروجی `ls -l` و جدول‌ها آینه‌ای به نظر می‌رسند.

## ۲. رنگ‌های استفاده‌شده در این پوشه

| رنگ | استفاده برای |
| ------ | -------- |
| 🟨 Tux amber `#e0a92c` | عنوان‌ها، index، سرآیند جدول‌ها، abstractهای فصل |
| ⬛ Slate `#4c566a` | ستون‌فقرات `h2`، نقل از منبع، خروجی خام ترمینال |
| 🟩 Green `#2d9d78` | هر بلوک shell / `bash` / `text` — رنگ «دستورها» |
| 🟦 Blue `#1f6feb` | streamها، redirection، شبکه، `apt`، users/groups |
| 🟪 Purple `#7c5cbf` | ویرایشگر (`vi`/`vim`)، پردازش متن (`tr`، `sed`، `grep`) |
| 🟥 Red `#c0392b` | `rm -rf`، مجوزها، امنیت و ریسک‌های از دست رفتن داده |

## ۳. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | نقل عیناً از منبع، جدول، دستور یا خروجی |
| `> [!info]` | یک مفهوم، یا یک توضیح «چطور کار می‌کند» |
| `> [!example]` | یک دنبالهٔ دستور قابل اجرا با خروجی واقعی‌اش |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک امنیتی یا از دست رفتن داده |
| `> [!success]` | مرور فصل |

## ۴. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Bases / Dataview کار کنند:

```yaml
---
title: Hostname and Static vs Dynamic IP   # note title
chapter: 1                                # numeric position in the material
section: Orientation                      # grouping used by the index
tags: [linux, hostname, network]          # folder tag first
created: 2026-11-27
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Linux"
> WHERE chapter
> SORT chapter ASC
> ```

## ۵. snippet چه می‌کند

| Selector | اثر |
| -------- | ------ |
| `h1` | خط amber زیر عنوان یادداشت |
| `h2` / `h3` / `h4` | ستون‌فقرات رنگی: slate، teal، purple |
| `thead th` | پس‌زمینهٔ ثانویه با حاشیهٔ پایین amber |
| `code` | pill مربوط به inline code با ته‌رنگ amber |
| `pre` | ستون‌فقرات slate؛ بلوک‌های `bash` / `shell` / `text` / `ini` / `conf` ستون‌فقرات سبز می‌گیرند |
| `.callout[...]` | یک رنگ به ازای هر نوع callout (abstract = amber، tip = purple، danger = red، …) |
| `a.tag` | pillهای گوشه‌گرد tag |
| `p:last-of-type a.internal-link` | لینک‌های ضخیم **Prev / Index / Next** |

> [!info] دامنه
> همه‌چیز با `.workspace-leaf-content[data-path^="Linux"]` پیشوند شده، پس snippet **فقط** روی یادداشت‌های داخل پوشهٔ `Linux` اثر می‌گذارد و نمی‌تواند به `Docker`، `Golang` یا هر پوشهٔ دیگری نشت کند.

## ۶. چیدمان پوشه

```text
Linux/
├── 00 - Index.md
├── 01 - Hostname and Static vs Dynamic IP.md
├── 02 - man and the Help System.md
├── 03 - watch and wc.md
├── 04 - proc - meminfo and cpuinfo.md
├── 05 - cp, mv, rm - Moving Around Safely.md
├── 06 - rm, -i and -f - How Never to Delete by Accident.md
├── 07 - Recursive Copy and Verify - cp -r, diff -r, rsync.md
├── 08 - Package Tree - dpkg -L, apt-file, tree, pstree.md
├── 09 - Who Cannot Log In on Linux.md
├── 10 - SSHTunnel and Sanctioned Software.md
├── 11 - Input Output Streams and Redirection.md
├── 12 - Verbose Mode - -v Everywhere, watch and pv.md
├── 13 - less, head and tail.md
├── 14 - find - Searching and Acting on Files.md
├── 15 - tr - Translating and Deleting Characters.md
├── 16 - sed - Stream Editing and Streams.md
├── 17 - dos2unix - CRLF, BOM and Line Endings.md
├── 18 - grep and Regular Expressions.md
├── 19 - vi and vim.md
├── 20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar.md
├── 21 - wget - Downloading Files.md
├── 22 - dpkg - The Low-level Package Manager.md
├── 23 - apt - Advanced Package Tool and Disk Hygiene.md
├── 24 - Users and Groups in Linux.md
├── 25 - Linux Permissions - chmod, chown, stat and Special Bits.md
├── 26 - Cheat Sheet and Gotchas.md
├── Style Snippet.md
└── _css/
    └── linux-notes.css            ← source copy of the Obsidian snippet
```

## ۷. هر heading درخواستی کجا رفت

| heading درخواستی | یادداشت |
| ----------------- | ---- |
| `hostname` | [[01 - Hostname and Static vs Dynamic IP]] |
| دستور `man` | [[02 - man and the Help System]] |
| `watch` و `wc` | [[03 - watch and wc]] |
| `/proc/meminfo` و `cpuinfo` | [[04 - proc - meminfo and cpuinfo]] |
| package tree | [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]] |
| copy / `mv` / `rm` | [[05 - cp, mv, rm - Moving Around Safely]] |
| `-i` / `-f` / alias برای `rm -r -f` / جابه‌جایی به‌جای حذف | [[06 - rm, -i and -f - How Never to Delete by Accident]] |
| کپی بازگشتی `-r` از یک دایرکتوری | [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]] |
| verbose → `-v` | [[12 - Verbose Mode - -v Everywhere, watch and pv]] *(به‌علاوهٔ جدول‌های flag `-v` در 05–07)* |
| کاربرانی که نمی‌توانند login کنند | [[09 - Who Cannot Log In on Linux]] |
| `sshtunnel`، BlueVPS، OperaVPS، بازی Radar، Shecan | [[10 - SSHTunnel and Sanctioned Software]] |
| streamهای ورودی/خروجی `0 1 2`، `>` و `>>` | [[11 - Input Output Streams and Redirection]] |
| `less`، `tail`، `head` | [[13 - less, head and tail]] |
| `find` با گزینه‌ها، `ls`، `-exec` | [[14 - find - Searching and Acting on Files]] |
| `tr` | [[15 - tr - Translating and Deleting Characters]] |
| `sed` | [[16 - sed - Stream Editing and Streams]] |
| `dos2unix` | [[17 - dos2unix - CRLF, BOM and Line Endings]] |
| `grep` + گزینه‌ها | [[18 - grep and Regular Expressions]] |
| `vi` / `vim`، حالت‌ها، تاریخچه | [[19 - vi and vim]] |
| `gzip`، `bzip2`، `zip`، `xz`، `7z`، `tar`، archive ≠ compress | [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]] |
| `wget` | [[21 - wget - Downloading Files]] |
| `dpkg` | [[22 - dpkg - The Low-level Package Manager]] |
| `apt` پیشرفته، `sources.list`، اندازهٔ `archives` / `lists`، `docker-ce` در برابر `docker-ee` | [[23 - apt - Advanced Package Tool and Disk Hygiene]] |
| users و groups، `/etc/group`، گروه اصلی، `useradd -g -G -aG` | [[24 - Users and Groups in Linux]] |
| سطوح و کلاس‌های مجوز، `chmod`، باینری، `chown`، پیش‌فرض‌ها، `stat`، بیت‌های ویژه، sticky bit، `WinSCP` | [[25 - Linux Permissions - chmod, chown, stat and Special Bits]] |

---

**بازگشت به:** [[00 - Index]]

#linux/meta
