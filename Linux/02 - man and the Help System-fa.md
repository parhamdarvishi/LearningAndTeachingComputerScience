---
title: man و سیستم راهنما
lang: fa
dir: rtl
chapter: 2
section: جهت‌یابی
tags:
  - linux
  - man
  - documentation
  - tldr
created: 2026-11-27
---

> [!abstract] فصل ۰۲ — جهت‌یابی
> **`man`** راهنمای آفلاین است: یک صفحه برای هر دستور، نوشته‌شده با `groff` و رندر‌شده با `less`. **۸ بخش** را یاد بگیرید (یک `passwd` می‌تواند فایل *یا* دستور باشد)، چهار راه برای **جستجو درون** یک صفحه، خواندن یک **SYNOPSIS** (`[ ]`، `...`، `|`)، و محدودیت‌های صادقانهٔ راهنمایی که *رفتار* را مستند می‌کند اما نه *نیت* را — و این‌جاست که `tldr`، `--help` و `apropos` به کار می‌آیند.

# ۰۲ — man و سیستم راهنما

## ۱. `man` چیست

`man` = **manual**. هر بستهٔ نصب‌شده مستنداتش را زیر `/usr/share/man/man<1-9>/<name>.<section>.gz` می‌فرستد. `man ls` فایل `man1/ls.1.gz` را از حالت فشرده درمی‌آورد، خروجی `groff` را از طریق یک pager (معمولاً `less`) عبور می‌دهد و صفحه را به شما می‌دهد.

```bash
man ls                 # the page for ls
man 5 passwd           # section 5 = file formats → the /etc/passwd FILE
man 1 passwd           # section 1 = commands    → the passwd COMMAND
man ls | col -b > ls.txt   # save a page as plain text (col -b removes bold/underline)
```

| صفحه‌ها کجا زندگی می‌کنند | محتوا |
| -------------------- | -------- |
| `/usr/share/man/man1/` … `man9/` | منابع فشرده (`ls.1.gz`) |
| `/usr/share/man/man1/ls.1.gz` | منبع groff قابل `zcat`، نه متن ساده |
| `/usr/local/share/man/` | صفحه‌های نرم‌افزاری که خودتان کامپایل کرده‌اید |
| `$MANPATH`، `~/.manpath` | اضافه‌شدن‌ها / بازنویسی‌های خودتان |
| `man -w ls` | **مسیر مطلق** صفحه‌ای را چاپ می‌کند که نمایش داده می‌شود |
| `man -a printf` | **همهٔ** صفحه‌های با نام `printf` (shell builtin + coreutils + printf(3)) را به ترتیب نشان می‌دهد |

## ۲. هشت بخش — چرا `man 5 passwd` مهم است

| # | بخش | شامل | نمونه صفحه |
| :-: | ------- | -------- | ------------ |
| ۱ | **دستورهای کاربر** | باینری‌های `PATH` شما | `ls`، `cp`، `rm` |
| ۲ | **System callها** | API kernel (C) | `open`، `fork` |
| ۳ | **Library functionها** | libc و کتابخانه‌های دیگر | `printf`، `malloc` |
| ۴ | **فایل‌های ویژه** | device nodeها در `/dev` | `null`، `zero` |
| ۵ | **قالب‌های فایل** | *فایل‌های* روی دیسک و syntax آن‌ها | `passwd`، `fstab`، `crontab` |
| ۶ | **بازی‌ها** | تاریخی | — |
| ۷ | **متفرقه** | قراردادها، پروتکل‌ها | `man-pages`، `ipv6` |
| ۸ | **مدیریت سیستم** | ابزارهای فقط root | `mount`، `iptables` |

> [!tip] وقتی دو صفحه نام مشترک دارند
> `man passwd` به‌طور پیش‌فرض بخش 1 را نشان می‌دهد (اولین تطابق در ترتیب بخش‌ها). اگر قالب فایل را می‌خواهید، صریح بگویید: `man 5 passwd`. همین داستان برای `printf` (1 در برابر 3) و `crontab` (1 در برابر 5). `man -a <name>` همهٔ تطابق‌ها را طی می‌کند.

> [!info] آناتومی یک صفحه
> `NAME` (یک خط — چیست) → `SYNOPSIS` (چطور صدایش بزنیم) → `DESCRIPTION` (توضیح طولانی) → `OPTIONS` (هر flag) → `FILES` → `EXAMPLES` *(هر صفحه‌ای این را ندارد!)* → `EXIT STATUS` → `SEE ALSO` → `BUGS` / `AUTHOR`.
> پیش از نوشتن یک script، `EXIT STATUS` را بخوانید: همان‌جاست که `grep` به شما می‌گوید `1` یعنی «بدون تطابق» و `2` یعنی «خطا»، که دقیقاً همان چیزی است که `if grep -q …` به آن تکیه دارد.

## ۳. راه رفتن در یک صفحه

`man` صفحه را در `less` باز می‌کند، پس **هر کلید `less` کار می‌کند** (ببینید [[13 - less, head and tail]]):

| کلید | کار |
| --- | ------ |
| `Space` / `b` | صفحه پایین / صفحه بالا |
| `↓` / `↑` یا `j` / `k` | خط پایین / بالا |
| `/pattern` و سپس `Enter` | جستجوی رو به جلو درون صفحه |
| `n` / `N` | تطابق بعدی / قبلی |
| `g` / `G` | بالای / پایین صفحه |
| `h` | راهنمای خود pager |
| `q` | خروج |

> [!warning] `man` درون `man`
> اگر یک صفحه دستور دیگری را نام می‌برد می‌توانید داخل `less` تایپ کنید `:man <name>` (در `less` مدرن) یا با `q` خارج شوید و یک `man` جدید باز کنید. پشت سرتان رشته‌ای از ترمینال‌های فراموش‌شده نگذارید.

## ۴. جستجو: `apropos`، `whatis`، `-k`، `-K`

```bash
whatis ls                 # ls (1) - list directory contents
apropos -s 1 copy         # every section-1 page whose NAME line mentions "copy"
man -k copy               # exactly the same as apropos
man -k '^cp$'             # anchored regex → only "cp"
man -K 'HISTTIMEFORMAT'   # full-text search inside EVERY page (slow, use rarely)
```

| ابزار | جستجو در | سرعت | چه وقت |
| ---- | -------- | ----- | ----------- |
| `whatis name` | فقط خط `NAME` | فوری | نام دستور را می‌دانید |
| `apropos word` / `man -k` | خط‌های **NAME** (index) | فوری بعد از `mandb` | *فعل* را می‌دانید ولی دستور را نه |
| `man -K word` | **کل متن** هر صفحه | دقیقه‌ها | آخرین راه‌حل |
| `man -f name` | مثل `whatis` | فوری | بررسی ابهام |

> [!warning] `apropos: nothing appropriate`
> index کلیدواژه‌ها همان پایگاه‌دادهٔ `mandb` است. روی یک ایمیج کانتینری minimal خالی است یا وجود ندارد. با `sudo mandb` (root) درستش کنید، آن‌گاه `apropos` کار می‌کند. روی کانتینرها ممکن است ابتدا به `apt install man-db manpages` نیاز داشته باشید.

## ۵. خواندن SYNOPSIS مثل یک گرامر

```text
cp [OPTION]... [-T] SOURCE DEST
cp [OPTION]... SOURCE... DIRECTORY
cp [OPTION]... -t DIRECTORY SOURCE...
```

| نماد | معنی | نمونه خواندن |
| -------- | ----- | --------------- |
| `[ ]` | اختیاری | `[-T]` می‌تواند حذف شود |
| `...` | تکرارپذیر | `SOURCE...` = یک یا چند مبدأ |
| `\|` | یا این یا آن | `-i \| -n` — یکی را انتخاب کنید |
| **حروف بزرگ** | آرگومانی که *شما* می‌دهید | `SOURCE` = یک مسیر |
| **`-x`** | یک flag واقعی | `-x` را تایپ کنید |
| `(bold)` در صفحه‌های واقعی | عیناً تایپش کنید | `cp` |

> [!example] یک synopsis را به یک جمله ترجمه کنید
> `cp [OPTION]... SOURCE... DIRECTORY` به این معنی خوانده می‌شود: *«یک یا چند مبدأ را داخل یک دایرکتوری کپی کن؛ هر گزینه‌ای می‌تواند هر جایی پیش از مبدأها بیاید.»*
> به همین دلیل است که `cp a.txt b.txt /tmp/` کار می‌کند اما `cp a.txt b.txt` (دو فایل، بدون دایرکتوری) یک **خطا** است: `cp: target 'b.txt' is not a directory`.

## ۶. وقتی `man` کافی نیست

`man` مستند می‌کند که *یک flag چه می‌کند*. به این سؤال پاسخ نمی‌دهد که *«چطور کاری که می‌خواهم را انجام دهم»*. چهار ابزار سریع‌تر:

| ابزار | مثال | پاسخ می‌دهد به |
| ---- | ------- | ------- |
| `--help` | `cp --help` | فهرست کوتاه گزینه‌ها، همین‌جا در ترمینال |
| `tldr` | `tldr tar` | ۵ نمونهٔ جامعه‌محور — بهترین برای «flagها را فراموش کردم» |
| `help` | `help cd` | **shell builtinها** (`cd`، `alias`، `history`) که روی بعضی توزیع‌ها باینری و صفحهٔ `man` ندارند |
| وب | [man7.org](https://man7.org/linux/man-pages/)، [ss64.com](https://ss64.com/)، [explainshell.com](https://explainshell.com/) | نگارش POSIX، و «این کل خط فرمان را توضیح بده» |

```bash
sudo apt install tldr && tldr -u      # install + refresh the cache
tldr find                             # examples, not options
type cd && help cd                    # builtins: `man cd` may hit nothing
cp --help | head -5                   # always available, even in tiny containers
```

> [!tip] `man` یک `-h` ندارد و این باگ نیست
> `man -h` خط usage خود *man* را چاپ می‌کند — این یک flag راهنما برای صفحه‌ای که می‌خواستید نیست. یک بار `man man` را بخوانید، سپس برای کار روزمره به `--help` و `tldr` اعتماد کنید و وقتی به معنی دقیق نیاز دارید `man` بخوانید.

> [!info] `man` برای فایل‌های config، ابرقدرت پنهان است
> `man 5 fstab` (گزینه‌های mount)، `man 5 crontab` (پنج فیلد)، `man 5 sshd_config` (هر directive سرور)، `man 5 passwd` (هفت فیلد `:` در [[24 - Users and Groups in Linux]])، `man 5 sudoers`، `man 7 signal`، `man 5 proc` (هر چیزی در [[04 - proc - meminfo and cpuinfo]]).
> نصف «Linux پیشرفته» به یاد داشتن این است که قالب فایل هم یک صفحهٔ راهنما دارد.

> [!success] مرور
> `man <cmd>` برای رفتار، `man <section> <name>` برای موارد مبهم، `/word` درون pager برای جستجو، `apropos`/`man -k` برای *یافتن* دستور، `--help` + `tldr` برای پاسخ ۳۰ثانیه‌ای، و `man 5 …` برای هر فایل config که هرگز ویرایش می‌کنید.

---

**قبلی:** [[01 - Hostname and Static vs Dynamic IP]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - watch and wc]]

#linux/manual/man
