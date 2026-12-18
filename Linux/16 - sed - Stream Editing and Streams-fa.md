---
title: sed - ویرایش stream و streamها
lang: fa
dir: rtl
chapter: 16
section: پردازش متن
tags:
  - linux
  - sed
  - regex
  - text
created: 2026-11-27
---

> [!abstract] فصل ۱۶ — پردازش متن
> `sed` = **stream editor**: ورودی را خط به خط می‌خواند، یک *script* را روی هر خط اعمال می‌کند و نتیجه را می‌نویسد. می‌تواند چاپ، حذف، درج، append، جایگزینی با capture groupهای regex، و — با `-i` — ویرایش فایل‌ها درجا انجام دهد. نُه مورد از ده استفادهٔ `sed` در کار `sed -i 's/old/new/g' file` (یا پسرعموی امن‌ترش `sed -i.bak`) است، اما بخش **stream** همان چیزی است که خاصش می‌کند: هرگز کل فایل را بارگذاری نمی‌کند، پس روی logهای ۵۰ گیگابایتی و درون pipeها کار می‌کند.

# ۱۶ — `sed`

## ۱. syntax یک دستور

```text
sed [options] 'script' file(s)
              └─ [address]command[flags]

sed -n  '10,20p'      file        # print lines 10..20   (-n = do not print by default)
sed     '3d'          file        # delete line 3
sed -i  's/old/new/g' file        # replace ALL "old" with "new", in place
```

| بخش | مثال‌ها | معنی |
| ---- | -------- | ------- |
| **address** | *(هیچ)*، `3`، `1,5`، `$`، `/re/`، `10,+5` | دستور روی کدام خط‌ها اعمال می‌شود |
| **command** | `s///`، `p`، `d`، `i`، `a`، `c`، `y///` | چه کاری انجام دهد |
| **flags** | `g`، `2`، `I`، `p`، `w file` | دستور `s` چطور رفتار کند |

| Command | اثر |
| ------- | ------ |
| `s/re/rep/[g]` | جایگزینی |
| `p` | چاپ (با `-n`) |
| `d` | حذف خط |
| `i\text` / `a\text` | درج **قبل** / append **بعد** از خط منطبق |
| `c\text` | **تغییر** کل خط منطبق به `text` |
| `y/abc/xyz/` | ترجمهٔ کاراکترها (`tr` درون `sed`) |
| `q` | خروج پس از این خط |
| `=` | چاپ شمارهٔ خط |

## ۲. گزینه‌هایی که واقعاً استفاده می‌شوند

| گزینه | معنی | نکته |
| ------ | ------- | ---- |
| `-i` | ویرایش **درجا** | ⚠️ بدون backup |
| `-i.bak` | ویرایش درجا، نگه داشتن `file.bak` | ✅ همان نسخه‌ای که باید حفظ کنید |
| `-n` | سرکوب چاپ خودکار | همراه `p` لازم است |
| `-E` / `-r` | regex **extended** (`+ ? | ( )`) | `sed` روی BSD/macOS به `-E` نیاز دارد |
| `-e 'script'` | چند script | `-e 's/a/b/' -e 's/c/d/'` |
| `-s` | فایل‌ها را جداگانه در نظر بگیر (برای `$`) | GNU |
| `-z` | رکوردهای جداشده با NUL | جفت با `find -print0` |
| `-u` | بدون بافر | خروجی بلادرنگ در pipelineها |

> [!danger] `-i` نه undo دارد نه تأیید
> - `sed -i` فایل را از طریق یک فایل موقت بازنویسی می‌کند؛ اگر **دیسک پر شود** در میانه، ممکن است با فایلی بریده‌شده تمام کنید.
> - روی **macOS/BSD** `sed -i 's/a/b/' f` به یک آرگومان پسوند نیاز دارد: `sed -i '' 's/a/b/' f`. یک script نوشته‌شده روی Linux آن‌جا «کار می‌کند» — و فایلی به نام `f` **به‌علاوه** یک backup به نام `s/a/b/` می‌سازد. این تلهٔ کلاسیک cross-platform است.
> - تا وقتی script اثبات نشده همیشه `sed -i.bak` (Linux) / `sed -i '' …` (macOS) و اول روی یک کپی تست کنید:
> ```bash
> cp nginx.conf nginx.conf.bak
> sed -i.bak2 's/worker_connections 768;/worker_connections 4096;/' nginx.conf
> diff nginx.conf.bak nginx.conf        # review the change
> ```

## ۳. دستور `s` با جزئیات

```text
s/regexp/replacement/flags
```

| مثال | نتیجه |
| ------- | ------ |
| `s/foo/bar/` | اولین `foo` **در هر خط** |
| `s/foo/bar/g` | هر `foo` در هر خط |
| `s/foo/bar/2` | فقط دومین مورد در هر خط |
| `s/foo/bar/I` (GNU) | غیرحساس به حروف |
| `s#/a/b#/x/y#` | وقتی الگو حاوی `/` است از جداکنندهٔ دیگری استفاده کن |
| `s/^/  /` | indent کردن هر خط (prefix) |
| ``s/[[:space:]]*$//`` | حذف فضای خالی انتهایی |
| `s/^#//` | از حالت comment خارج کردن یک خط |
| `s/^\s*//` | حذف فضای خالی ابتدایی (`\s` در GNU) |

### Capture groupها و back-referenceها

```bash
# swap "last, first" → "first last"
sed -E 's/^([A-Za-z]+), ([A-Za-z]+)$/\2 \1/' names.txt
#       ^ group 1        ^ group 2      \2 \1 = reversed

# wrap every IP in quotes
sed -E 's/([0-9]{1,3}\.){3}[0-9]{1,3}/"&"/g' hosts.txt
#           ^ 1-3 digits and a dot, repeated 3×, then the last octet; & = the whole match

# keep only the field between two markers
echo 'key=value;other=1' | sed -E 's/.*key=([^;]*).*/\1/'      # value
```

| نماد | معنی در replacement |
| ------ | -------------------------- |
| `&` | **کل** تطابق |
| `\1` … `\9` | capture groupها (در حالت `-E`: `\1` هم) |
| `\n` | یک newline واقعی (GNU) |
| `\\` | یک backslash واقعی |

> [!warning] خط‌محور، نه فایل‌محور
> `sed` **یک خط در هر لحظه** را می‌بیند؛ `\n` در یک *الگو* فقط با افزونه‌های GNU یا `-z` کار می‌کند. ساختارهای چنده‌خطی (بلوک‌های JSON، XML، YAML) جایی هستند که `sed` با شما می‌جنگد — آن‌جا از `perl -0pe`، `yq`، `jq` یا `python` استفاده کنید. `sed` ابزار درست برای متن *خط‌محور* است: configها، CSVها، logها، فایل‌های `.env`.

## ۴. Addressها — انجامش روی *بعضی* خط‌ها

| Address | معنی | دستور |
| ------- | ----- | ------- |
| `5` | خط ۵ | `sed -n '5p' f` |
| `5,10` | خط‌های ۵–۱۰ | `sed -n '5,10p' f` |
| `10,+5` | ۱۰ و ۵ خط بعدی | `sed -n '10,+5p' f` |
| `$` | خط آخر | `sed -n '$p' f` |
| `/re/` | خط‌های منطبق | `sed -n '/ERROR/p' f` |
| `/re/,/re2/` | از یک تطابق تا تطابق دیگر | `sed -n '/BEGIN/,/END/p' f` |
| `/re/!` | خط‌های **غیر**منطبق | `sed '/^#/!d' f` |
| `1~3` | هر خط سوم از ۱ (GNU) | `sed -n '1~3p' f` |

```bash
sed -n '1,10p' nginx.conf                       # head -10, the sed way
sed -n '/server {/,/}/p' nginx.conf             # one block
sed '/^$/d' file                                # delete blank lines
sed -e '/^#/d' -e '/^$/d' config.conf           # strip comments and blanks (preview)
sed '1i\# generated by bootstrap' file          # insert a header line
sed '$a\end of file' file                       # append a footer
sed '3,5d' file                                 # delete a range
sed -n '/ERROR/,+3p' app.log                    # an error and the 3 lines after it
```

> [!tip] دو idiom مربوط به `sed` که بیشتر کار واقعی را حل می‌کنند
> ```bash
> # 1. comment out one line
> sed -i.bak 's/^\(PermitRootLogin.*\)/#\1/' /etc/ssh/sshd_config
>
> # 2. change a key=value and nothing else
> sed -i.bak -E 's/^(MaxAuthTries[[:space:]]+).*/\13/' /etc/ssh/sshd_config
> ```
> `^\(…\)` تطابق را به ابتدای خط anchor می‌کند، پس `PermitRootLogin` داخل یک comment دست‌نخورده می‌ماند. **الگوها را anchor کنید** — یک `s/http/https/` بدون anchor، `https://` را هم به `httpss://` بازنویسی می‌کند.

## ۵. `sed` در برابر `tr` در برابر `awk` در برابر `grep`

| می‌خواهم… | ابزار |
| ---------- | ---- |
| تغییر کاراکترها (case، `\r`، علائم) | `tr` ([[15 - tr - Translating and Deleting Characters]]) |
| جایگزینی یک **کلمه** روی خط‌های منطبق | `sed 's/word/repl/g'` |
| جایگزینی داخل فایل‌ها، درجا | `sed -i.bak` |
| **انتخاب** خط‌ها (نگه داشتن منطبق‌ها) | `grep` ([[18 - grep and Regular Expressions]]) |
| انتخاب **و محاسبهٔ** ستون‌ها/مجموع‌ها | `awk` |
| parse کردن JSON / YAML | `jq` / `yq` |
| بلوک‌های چنده‌خطی | `perl -0pe` / یک زبان واقعی |

> [!example] یک ویرایش واقعی، از ابتدا تا انتها
> ```bash
> cp app.env app.env.bak
> sed -i -E 's/^(DATABASE_URL=).*/\1postgres:\/\/db:5432\/app/' app.env
> grep -n 'DATABASE_URL' app.env
> # 12:DATABASE_URL=postgres://db:5432/app
> diff app.env.bak app.env            # exactly one line changed
> ```
> سه عادت: **backup**، **anchor**، **diff**. با این‌ها، `sed -i` دیگر ترسناک نیست.

> [!warning] `sed` روی یک symlink یا hard link
> `sed -i` فایل را جایگزین می‌کند (inode جدید) — پس **hard linkها را می‌شکند** و symlink را به یک فایل معمولی تبدیل می‌کند. اگر مسیر یک link است، هدف را ویرایش کنید یا از `sed … > tmp && cat tmp > file` استفاده کنید (که inode را حفظ می‌کند).

> [!success] مرور
> `sed [addr]command` خط به خط: `s///g` برای کلمه‌ها، `-i.bak` برای نوشتن برگشتی، `-n` + `p` برای rangeها، `-E` برای `( )` و `+`، `&` و `\1` برای استفادهٔ مجدد، `/re/,/re2/` برای بلوک‌ها. backup، anchor، و diff.

---

**قبلی:** [[15 - tr - Translating and Deleting Characters]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - dos2unix - CRLF, BOM and Line Endings]]

#linux/text/sed
