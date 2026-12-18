---
title: grep و regexها
lang: fa
dir: rtl
chapter: 18
section: پردازش متن
tags:
  - linux
  - grep
  - regex
  - search
created: 2026-11-27
---

> [!abstract] فصل ۱۸ — پردازش متن
> `grep` **خط‌هایی را که با یک الگو تطابق دارند** چاپ می‌کند — و کل شخصیتش در exit status آن کدگذاری شده: `0` = پیدا شد، `1` = پیدا نشد، `2` = خطا. همین است که `if grep -q …` را یک تست درست و `grep … | wc -l` را یک شمارش درست می‌کند. این فصل نقشهٔ flagها (`-i -r -n -w -v -c -l -o -A -B -C -E -F`)، dialect مربوط به regex از جنس BRE/ERE/POSIX-class، و `ripgrep` جدیدتر برای کد را پوشش می‌دهد.

# ۱۸ — `grep` و regular expressionها

## ۱. flagهایی که روزانه استفاده می‌کنید

| Flag | معنی | مثال |
| ---- | ------- | ------- |
| `-i` | غیرحساس به حروف | `grep -i error app.log` |
| `-v` | **معکوس**: خط‌هایی که تطابق **ندارند** | `grep -v '^#' config` |
| `-n` | نمایش شمارهٔ خط‌ها | `grep -n ERROR app.log` |
| `-c` | شمارش **خط‌های** منطبق | `grep -c ' 500 ' access.log` |
| `-l` / `-L` | نام فایل‌های با / بدون تطابق | `grep -rl 'TODO' .` |
| `-r` / `-R` | بازگشت در دایرکتوری‌ها (`-R` symlink را دنبال می‌کند) | `grep -rn 'connString' src/` |
| `-w` | فقط **کلمهٔ** کامل | `grep -w 'cat' f` (نه `category`) |
| `-x` | **کل خط** | `grep -x 'yes' f` |
| `-o` | فقط تطابق را چاپ کن | `grep -o '[0-9]\+' f` |
| `-q` | سکوت — فقط exit status | `if grep -q x f; then …` |
| `-F` | رشتهٔ ثابت، **بدون regex** | `grep -F 'a.b' f` |
| `-E` | **ERE** (`+ ? | ( )`) | `grep -E 'err(or|ors)' f` |
| `-P` | **PCRE** (GNU grep) — `\d`، `\s`، lookahead | `grep -P '\d{3}-\d{4}' f` |
| `-A n` / `-B n` / `-C n` | زمینه **بعد / قبل / هر دو** | `grep -C 3 -n ERROR app.log` |
| `-m n` | پس از `n` تطابق متوقف شو | `grep -m1 'version' f` |
| `--include` / `--exclude` / `--exclude-dir` | فیلتر فایل‌ها هنگام بازگشت | `--include='*.cs' --exclude-dir=bin` |
| `--color=auto` | برجسته‌سازی تطابق‌ها | alias پیش‌فرض روی Ubuntu |
| `-a` | باینری را متن در نظر بگیر | `grep -a password dump.bin` |
| `-z` | رکوردهای جداشده با NUL | `find -print0 \| grep -z` |

> [!warning] exit code مربوط به `grep` همان `wc -l` نیست
> ```text
> $ grep -r 'noet' .                 # no match anywhere
> $ echo $?
> 1                                  ← "not found"
> $ grep -r 'x' /root 2>/dev/null    # cannot read /root
> $ echo $?
> 2                                  ← "an error happened", ALSO non-zero
> ```
> در یک script، `grep -q` + `if` خوب است؛ `grep -r` روی دایرکتوری‌های ناخوانا `2` برمی‌گرداند و شبیه شکست به نظر می‌رسد حتی وقتی الگو فقط غایب است. خطاها را به `/dev/null` بفرستید (فصل ۱۱) و `-q` را صریح بررسی کنید.

## ۲. dialect مربوط به regex که `grep` حرف می‌زند

| مفهوم | BRE (پیش‌فرض) | ERE (`-E`) | مثال |
| ------- | ------------- | ---------- | ------- |
| یک یا بیشتر | `\+` | `+` | `grep -E 'ab+'` |
| صفر یا یک | `\?` | `?` | `colou?r` |
| انتخاب | `\|` | `\|` … `|` واقعی | `grep -E 'cat|dog'` |
| گروه | `\( \)` | `( )` | `grep -E '(ab)+'` |
| هر کاراکتر | `.` | `.` | `a.c` |
| anchorها | `^` `$` | همان | `^#` (یک خط comment) |
| کلاس | `[abc]`، `[^abc]`، `[a-z]` | همان | `[0-9]` |
| **کلاس POSIX** | ``[[:digit:]]`` | همان | ``[[:alpha:]]`` |
| back-reference | `\1` | `\1` | `\(a\)\1` → `aa` |
| escape یک dot | `\.` | `\.` | `1\.2` (نه `1x2`) |

```bash
grep -E '^(GET|POST) .* 5[0-9][0-9] ' access.log     # 5xx requests
grep -E '^[0-9]{1,3}(\.[0-9]{1,3}){3}$' hosts.txt    # IPv4-ish
grep -P '\b\d{11}\b' customers.txt                   # 11-digit number (GNU -P)
grep -n -B1 -A2 'OutOfMemory' app.log                # the crash with its context
grep -rn --include='*.yml' --exclude-dir=.git 'image:' .
```

> [!tip] `-F` برای literalها، `-E` برای منطق، `-P` فقط وقتی مجبورید
> جستجوی یک *رشته* که کاراکترهای regex دارد (`1.2.3`، `a+b`، `[INFO]`) منبع شمارهٔ ۱ «grep چیزی پیدا نکرد» است. از `grep -F '1.2.3'` (رشته‌های ثابت) استفاده کنید یا escape کنید. `-P` به شما `\d`، `\s`، `\b`، lookahead می‌دهد — اما یک افزونهٔ GNU است و **به‌طور پیش‌فرض در BusyBox، Alpine و macOS نیست**، پس scriptهایی که باید همه‌جا اجرا شوند باید در `-E` بمانند.

## ۳. دستورالعمل‌های واقعی

```bash
# 1. a live log, filtered (the incident workhorse)
tail -F app.log | grep --line-buffered -i -E 'error|fail|timeout|exception'

# 2. how many 5xx did we serve in the last hour?
grep -c ' 50[0-9] ' access.log

# 3. which files mention the old connection string?
grep -rln --exclude-dir={.git,bin,obj,node_modules} 'Server=old-db' .

# 4. a config with comments removed (and blank lines)
grep -vE '^\s*(#|$)' /etc/ssh/sshd_config

# 5. only the matched part: every IPv4 in the file
grep -oE '([0-9]{1,3}\.){3}[0-9]{1,3}' access.log | sort | uniq -c | sort -rn | head

# 6. whole words only, case-insensitive, with numbers
grep -win 'root' /etc/passwd

# 7. search inside a binary / a dump
grep -a -o -E '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+' dump.bin | sort -u

# 8. files that ended up with Windows CRLF
grep -rlI $'\r' . --include='*.sh'
```

| می‌خواهم | دستور |
| ------ | ------- |
| شمارش ظهور یک کلمه | `grep -o -w word f \| wc -l` |
| نمایش چیزی که دور یک تطابق است | `grep -C 3 pattern f` |
| یافتن فایل‌ها، نه خط‌ها | `grep -rl pattern .` |
| حذف دایرکتوری‌های build/output | `--exclude-dir={bin,obj,.git,node_modules}` |
| جستجو فقط در انواع مشخص | `--include='*.{cs,ts}'` |
| استفاده از `\|` به‌عنوان OR بدون `-E` | `grep 'a\|b' f` (BRE) |
| جستجوی literal | `grep -F 'string with . * [ ]'` |

> [!info] `grep` در برابر `sed` در برابر `awk` در برابر `find`
> `grep` **انتخاب می‌کند**؛ `sed` **تبدیل می‌کند**؛ `awk` **انتخاب و محاسبه می‌کند** (فیلدها، مجموع‌ها، `$1`، `$NF`)؛ `find` **مسیرها** را بر اساس metadata انتخاب می‌کند. بیشتر تک‌خطی‌ها دو تای این‌ها هستند که به هم pipe شده‌اند:
> ```bash
> grep ' 500 ' access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head
> #        select                 field 1      count     rank       top talkers
> ```

> [!tip] `ripgrep` (`rg`) — همان ایده، ۱۰ برابر سریع‌تر برای کد
> ```bash
> sudo apt install ripgrep
> rg -n 'connString' --type cs          # respects .gitignore, skips bin/obj
> rg -i 'todo|fixme' -g '!*.min.js'
> rg -w 'UserId' --stats
> ```
> `rg` در هر مورد جایگزین `grep` برای pipeها روی *stdin* نیست، اما برای «این مخزن را جستجو کن» پیش‌فرض درست است: سریع‌تر، VCS-aware، پیش‌فرض‌های عاقلانه (`-n`، `--color`، پرش از فایل‌های مخفی). `grep` را برای scriptها و قابلیت حمل نگه دارید، `rg` را برای کاوش استفاده کنید.

> [!success] مرور
> `grep` = انتخاب خط‌ها، exit `0/1/2`. `-i -v -n -c -l -r -w -o -q -A/-B/-C` را حفظ کنید، برای literalها `-F`، برای منطق `-E`، `-P` فقط وقتی GNU. logهای زنده را با `--line-buffered` فیلتر کنید، با `-c` بشمارید، با `-rl` فایل پیدا کنید، و وقتی هدف یک codebase است به `rg` سراغ دهید.

---

**قبلی:** [[17 - dos2unix - CRLF, BOM and Line Endings]] · **فهرست:** [[00 - Index]] · **بعدی:** [[19 - vi and vim]]

#linux/text/grep
