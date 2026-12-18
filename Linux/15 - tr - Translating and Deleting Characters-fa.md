---
title: tr - ترجمه و حذف کاراکترها
lang: fa
dir: rtl
chapter: 15
section: پردازش متن
tags:
  - linux
  - tr
  - text
  - transform
created: 2026-11-27
---

> [!abstract] فصل ۱۵ — پردازش متن
> `tr` کوچک‌ترین ابزار متنی در shell است: **کاراکترها را از stdin می‌خواند، ترجمه/حذف/fشرده می‌کند، و به stdout می‌نویسد** — یک کاراکتر ورود، یک کاراکتر خروج. چیزی دربارهٔ کلمه‌ها، خط‌ها یا فایل‌ها نمی‌داند، و به همین دلیل ابزار درست برای uppercase، حذف CRLF، فشردن فاصله‌های خالی و جابجایی `NUL` است، و ابزار اشتباه برای «این کلمه را جایگزین کن» (آن `sed` است، فصل ۱۶).

# ۱۵ — `tr`

## ۱. شکل دستور

```text
tr [OPTION]... SET1 [SET2]
```

| قانون | نتیجه |
| ---- | ----------- |
| **فقط stdin** را می‌خواند | `tr 'a-z' 'A-Z' file` ✗ — از `< file` یا `cat file \| tr …` استفاده کنید |
| **فقط stdout** می‌نویسد | هیچ `-i` وجود ندارد؛ با redirection ذخیره کنید (فصل ۱۱) |
| ۱ کاراکتر ↔ ۱ کاراکتر | نمی‌تواند یک **کلمه** را بلندتر یا کوتاه‌تر کند |
| `SET2` کوتاه‌تر از `SET1` | کاراکتر آخر `SET2` تکرار می‌شود |
| روی **بایت/کاراکتر** کار می‌کند، نه خط‌ها | پایان خط‌ها، جداکننده‌ها، case |
| locale-aware | برای رفتار ASCII قابل پیش‌بینی پیشوند `LC_ALL=C` بگذارید |

> [!warning] اشتباه کلاسیک `tr`
> ```bash
> tr 'a-z' 'A-Z' app.log              # ✗ waits on stdin — the file name is ignored
> tr 'a-z' 'A-Z' < app.log            # ✅
> echo "$x" | tr 'a-z' 'A-Z'          # ✅ a variable, via a pipe
> ```
> و **هرگز به همان فایل redirect نکنید**: `tr -d '\r' < f > f` فایل `f` را پیش از اینکه `tr` بخواندش قطع می‌کند. از یک فایل موقت استفاده کنید (`tr -d '\r' < f > f.tmp && mv f.tmp f`) — یا `dos2unix` (فصل ۱۷) که این را داخلی مدیریت می‌کند.

## ۲. کلاس‌ها و rangeهای کاراکتری

| کلاس | تطابق | کاربرد معمول |
| ----- | ------- | ----------- |
| `[:upper:]` / `[:lower:]` | حروف | تبدیل case |
| `[:digit:]` | `0-9` | فقط ارقام را نگه دار |
| `[:alpha:]` | حروف | حذف علائم |
| `[:alnum:]` | حروف + ارقام | sanitize یک نام فایل |
| `[:space:]` | فاصله، tab، newline، CR، FF، VT | فشردن فضای خالی |
| `[:blank:]` | فقط فاصله + tab | مرتب‌سازی ستون‌ها |
| `[:punct:]` | علائم نگارشی | حذف علائم |
| `[:cntrl:]` | کاراکترهای کنترلی، شامل `\r`، `\0` | حذف بایت‌های پنهان |

```bash
tr '[:lower:]' '[:upper:]' < names.txt        # lowercase → UPPERCASE
tr '[:upper:]' '[:lower:]' < NAMES.txt        # UPPERCASE → lowercase
echo 'abc123' | tr '[:digit:]' '#'             # abc###   (same length!)
echo 'abc123' | tr -d '[:digit:]'              # abc      (deletion shortens)
```

> [!info] چرا `tr` از `[:upper:]` خوشش می‌آید و نه `A-Z`
> روی locale مربوط به UTF-8 با حروف accentدار، `A-Z` یک range *بایتی* است و `é`، `ş`، `İ` را خراب می‌کند. نام کلاس‌های داخل براکت locale-aware هستند. برای pipelineهای صرفاً ASCII، `LC_ALL=C tr 'a-z' 'A-Z'` سریع‌ترین و قابل‌پیش‌بینی‌ترین فرم است.

## ۳. چهار کاری که `tr` بهتر از هر چیز دیگری انجام می‌دهد

### ۳.۱ حروف بزرگ / کوچک

```bash
tr 'a-z' 'A-Z' < file.txt                               # ASCII-only, fast
tr '[:lower:]' '[:upper:]' < file.txt                   # locale-aware
basename report-log.TXT | tr '[:upper:]' '[:lower:]'     # report-log.txt
```

### ۳.۲ حذف کاراکترها — `-d`

```bash
tr -d '\r' < dos.txt > unix.txt          # CRLF → LF (the manual dos2unix)
tr -d '[:space:]' < input.txt            # remove ALL whitespace (one long line)
tr -d '\000' < binary.txt > clean.txt    # NUL bytes from a broken export
echo '1,234,567' | tr -d ','             # 1234567
tr -d '[:punct:]' < words.txt            # letters, digits and spaces only
```

### ۳.۳ فشردن تکرارها — `-s`

```bash
tr -s ' ' < columns.txt                 # collapse runs of spaces → one
tr -s '[:space:]' '\n' < text.txt        # every whitespace run → a single newline
echo 'a,,b,,,c' | tr -s ','             # a,b,c
tr -s '\n' < long.txt                   # collapse blank lines
```

### ۳.۴ ترجمهٔ یک‌به‌یک

```bash
echo 'path/to/file' | tr '/' '_'         # path_to_file      (safe filenames)
echo 'a:b;c,d' | tr ':;,' '\t\t\t'       # tabs instead of separators
echo 'hello' | tr 'el' 'ip'              # hippo             ← e→i, l→p
echo 'hello' | tr 'a-y' 'b-z'            # ifmmp             (ROT-1)
tr 'A-Za-z' 'N-ZA-Mn-za-m' < f           # ROT13
```

> [!warning] `tr` *کاراکترها* را جایگزین می‌کند، نه رشته‌ها — سردرگمی شمارهٔ ۱
> ```text
> $ echo 'hello' | tr 'el' 'ip'
> hippo              # e→i, l→p  (two independent character swaps)
> $ echo 'hello' | tr 'll' 'L'
> heLo               # SET2 is shorter → 'L' is repeated
> ```
> برای جایگزینی **کلمه** (`sed 's/http/https/g'`) به [[16 - sed - Stream Editing and Streams]] نیاز دارید؛ `tr` نمی‌تواند.

## ۴. `tr` به‌عنوان glue در pipelineها

```bash
# NUL-separated → newline-separated
find . -name '*.log' -print0 | tr '\0' '\n'

# newline-separated → NUL-separated (the way to feed `xargs -0`)
find . -type f -print | tr '\n' '\0' | xargs -0 wc -l | tail -1

# count words without wc
echo 'a b   c' | tr -s '[:space:]' '\n' | grep -c .    # 3

# clean a CSV into a sorted list
tr -d '"' < data.csv | tr ',' '\n' | sort -u

# strip Windows line endings in place (safe temp-file pattern)
tr -d '\r' < config.ini > config.ini.tmp && mv config.ini.tmp config.ini
```

| کار | `tr` | چیز دیگری |
| ---- | ---- | -------------- |
| تغییر case | ✅ | |
| حذف `\r`، NUL، علائم | ✅ | |
| فشردن فاصله‌های تکراری | ✅ | |
| جایگزینی یک **کلمه** | ❌ | `sed 's/old/new/g'` |
| جایگزینی با طول متفاوت | ❌ | `sed` |
| ویرایش فایل درجا | ❌ | `sed -i`، `dos2unix` |
| خواندن از آرگومان فایل | ❌ | `< file` |

> [!success] مرور
> `tr SET1 SET2` کاراکترها را یک‌به‌یک روی **stdin → stdout** نگاشت می‌کند؛ `-d` حذف می‌کند، `-s` فشرده می‌کند، `[:class:]` از `A-Z` بهتر است. بهترین ابزار برای case، CRLF، فضای خالی و NUL است — و ابزار اشتباه برای هر چیزی که یک‌به‌یک کاراکتر نیست.

---

**قبلی:** [[14 - find - Searching and Acting on Files]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - sed - Stream Editing and Streams]]

#linux/text/tr
