---
title: dos2unix - CRLF، BOM و پایان خط‌ها
lang: fa
dir: rtl
chapter: 17
section: پردازش متن
tags:
  - linux
  - dos2unix
  - line-endings
  - files
created: 2026-11-27
---

> [!abstract] فصل ۱۷ — پردازش متن
> ویندوز خط را با **CR LF** (`\r\n`) تمام می‌کند؛ Unix با **LF** (`\n`). یک script نوشته‌شده روی ویندوز و اجراشده روی Linux بنابراین در ویرایشگر خوب به نظر می‌رسد و در زمان اجرا با `/bin/bash^M: bad interpreter` یا `$'\r': command not found` شکست می‌خورد. `dos2unix` درستش می‌کند (شامل inode، مجوزها، timestampها، تشخیص باینری)، و این فصل **BOM**، **`file`** و **`.gitattributes`** را هم پوشش می‌دهد تا دیگر تکرار نشود.

# ۱۷ — پایان خط‌ها، `dos2unix`، `unix2dos`

## ۱. واقعاً چه چیزی در فایل است

```text
Unix (LF)          "line1\n"            ── 0x0A
Windows (CRLF)     "line1\r\n"          ── 0x0D 0x0A
old Mac (CR)       "line1\r"            ── 0x0D
UTF-8 with BOM     EF BB BF + content   ── invisible; breaks shebangs too
```

```bash
file script.sh
# script.sh: Bourne-Again shell script, ASCII text executable, with CRLF line terminators
#                                                                  ^^^^^^^^^^^^^^^^^^^ the whole problem
cat -A script.sh | head -2
# #!/bin/bash^M$                  ← ^M = \r, $ = end of line
# echo hi^M$
```

| نشانه | علت | رفع |
| ------- | ----- | --- |
| `/bin/bash^M: bad interpreter: No such file or directory` | CRLF بعد از `#!/bin/bash` | `dos2unix script.sh` |
| `$'\r': command not found` | یک CR پیش از هر newline | `dos2unix file` |
| یک خط بلند در خروجی `grep`/`awk` | فایل فقط از CR استفاده می‌کند | `dos2unix` |
| `"yes\r" != "yes"` در یک تست shell | `.env`/`.ini` نوشته‌شده روی ویندوز | `dos2unix .env` |
| خط اول خراب در `source` | **BOM** در UTF-8 | `sed -i '1s/^\xEF\xBB\xBF//' f` |

> [!info] چرا ویرایشگر «خوب به نظر می‌رسد»
> بیشتر ویرایشگرها `\r` را پنهان می‌کنند و هنگام *نمایش* پایان خط‌ها را یکسان‌سازی می‌کنند. `vim` `^M` را نشان می‌دهد اما فقط با `:set ff?` (`fileformat=dos`) حقیقت را می‌گوید؛ VS Code در نوار وضعیت نشان می‌دهد (`CRLF`). فایل تمام این مدت خراب است — فقط مفسر آن را می‌بیند.

## ۲. `dos2unix` — ابزار درست

```bash
sudo apt install dos2unix
dos2unix script.sh                 # CRLF → LF, in place
dos2unix -n win.txt unix.txt       # write a NEW file, keep the original
dos2unix -k script.sh              # keep the original timestamp
dos2unix -b script.sh              # keep the BOM (removed by default)
dos2unix -ih *.conf                # HEADER mode: convert only if a Windows header exists
unix2dos script.sh                 # the reverse, for files going back to Windows
```

| Flag | معنی |
| ---- | ------- |
| `-n in out` | فایل جدید به‌جای درجا |
| `-k` | حفظ mtime فایل (مهم برای build systemها) |
| `-b` / `--keep-bom` | حفظ BOM در UTF-8 |
| `-m` | حفظ CR از یک CRLF که «محتوای واقعی» است (کمتر لازم) |
| `-ih` / `-im` | حالت‌های *info*: فقط اگر سرصفحهٔ CRLF/BOM تشخیص داده شد تبدیل کن |
| `-f` | تبدیل اجباری حتی اگر فایل باینری به نظر برسد |
| `-o` | همیشه تبدیل کن (از بررسی «قبلاً Unix است» صرف‌نظر کن) |

> [!warning] `dos2unix` فایل‌های «باینری» را رد می‌کند — عمداً
> اگر فایل بایت‌های `NUL` داشته باشد، `dos2unix` چاپ می‌کند `Skipping binary file` و با **0** خارج می‌شود. اجبار کردنش با `-f` روی یک باینری واقعی (`.png`، `.zip`، `.so`) آن را خراب می‌کند. اول `file` را اجرا کنید، و فقط وقتی مطمئنید فایل متنی است از `-f` استفاده کنید.
> برای کل یک درخت:
> ```bash
> find . -type f \( -name '*.sh' -o -name '*.conf' -o -name '*.env' \) -exec dos2unix -k {} +
> find . -type f -name '*.cs' -exec dos2unix -k --info=h {} +     # only those that need it
> ```

## ۳. جایگزین‌های بدون نصب (و هزینهٔ هر کدام)

| روش | دستور | mode را نگه می‌دارد؟ | mtime را؟ | inode را؟ |
| ------ | ------- | ----------- | ------------ | ------------ |
| `dos2unix` | `dos2unix f` | ✅ | ✅ (`-k`) | ✅ |
| `tr` | `tr -d '\r' < f > f.tmp && mv f.tmp f` | ✅ (`mv`) | ❌ | ❌ (inode جدید) |
| `sed` | `sed -i 's/\r$//' f` | ✅ | ❌ | ❌ |
| `sed` + backup | `sed -i.bak 's/\r$//' f` | ✅ | ❌ | ❌ |
| `perl` | `perl -pi -e 's/\r\n/\n/g' f` | ✅ | ❌ | ❌ |
| ویرایشگر | `vim f` → `:set ff=unix` → `:wq` | ✅ | ❌ | ❌ |

```bash
# verified: the sed one-liner, with before and after
printf 'line1\r\nline2\r\n' > dos.txt
file dos.txt                      # ASCII text, with CRLF line terminators
sed -i 's/\r$//' dos.txt
file dos.txt                      # ASCII text                      ← fixed
```

> [!danger] هرگز روی فایلی که backup نگرفته‌اید `sed -i` نزنید
> همهٔ این‌ها فایل را بازنویسی می‌کنند. روی configی که یک سرویس همین حالا می‌خواندش، در یک فایل موقت بنویسید و `mv` کنید سر جایش (rename atomic)، سپس سرویس را reload کنید — دقیقاً همان که `dos2unix -n` به شما می‌دهد.

## ۴. BOM، `file`، و shebang

یک BOM مربوط به UTF-8 (`EF BB BF`) در جلوی `#!/bin/bash` باعث می‌شود kernel به دنبال مفسری با نام `\xEF\xBB\xBF#!/bin/bash` بگردد → `bad interpreter`. همچنین `source`، `cron` و parserهای سخت‌گیر JSON را می‌شکند.

```bash
file --mime f                        # text/plain; charset=utf-8
head -c3 f | xxd                     # efbb bf   → BOM present
sed -i '1s/^\xEF\xBB\xBF//' f        # remove it (GNU sed)
```

> [!tip] ریشه را درست کنید، نه فایل را
> هر باگ پایان‌خطی که دستی درست می‌کنید هفتهٔ بعد برمی‌گردد. در منبع جلویش را بگیرید:
> ۱. **`.gitattributes`** در مخزن:
>    ```text
>    * text=auto
>    *.sh  text eol=lf
>    *.bat text eol=crlf
>    ```
>    Git بعد LF را ذخیره می‌کند و برای scriptهای shell LF را checkout می‌کند، هر OSی که نویسنده دارد.
> ۲. **پیش‌فرض‌های ویرایشگر** — VS Code `files.eol = "\n"`، Notepad++ *Edit → EOL Conversion → Unix*، یا یک `.editorconfig` با `end_of_line = lf`.
> ۳. **یک بررسی CI** تا یک script خراب هرگز به production نرسد: `if grep -lI $'\r' ./*.sh; then exit 1; fi`.

> [!success] مرور
> CRLF همان `\r\n` است، LF همان `\n`، و یک `\r` سرگردان مفسرها، مقادیر `.env` و مقایسه‌های رشته را می‌شکند. با **`dos2unix`** درستش کنید (`-n`، `-k`، `-b`، `-ih`)، برای کارهای تک‌مورد به `tr`/`sed` برگردید، مراقب **BOM** و `NUL` باشید، و کل این دسته از باگ‌ها را با `.gitattributes` و یک تنظیم `eol` ویرایشگر جلویش را بگیرید.

---

**قبلی:** [[16 - sed - Stream Editing and Streams]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - grep and Regular Expressions]]

#linux/text/line-endings
