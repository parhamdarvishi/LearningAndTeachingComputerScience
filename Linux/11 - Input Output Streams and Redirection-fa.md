---
title: streamهای ورودی/خروجی و redirection
lang: fa
dir: rtl
chapter: 11
section: Streamها، redirection و بازخورد
tags:
  - linux
  - streams
  - redirection
  - pipe
  - bash
created: 2026-11-27
---

> [!abstract] فصل ۱۱ — Streamها، redirection و بازخورد
> هر فرایند عمرش را با **سه فایل باز** شروع می‌کند: `0` stdin، `1` stdout، `2` stderr. `>` و `>>` «چاپ به فایل» نیستند — آن‌ها فراخوانی‌های `dup2()` هستند که **یک file descriptor را تغییر مسیر می‌دهند** حتی پیش از شروع برنامه. وقتی این مدل جا افتاد، `> file 2>&1`، `&>`، `2>/dev/null`، `|`، `tee` و `exec 3<file` از «syntax برای حفظ کردن» به «بدیهی» تبدیل می‌شوند.

# ۱۱ — file descriptorهای `0`، `1`، `2`، و به کجا اشاره می‌کنند

## ۱. سه stream استاندارد

```text
        ┌─────────────────────────── process ───────────────────────────┐
 fd 0   │  stdin   ← keyboard / pipe / file                             │
 fd 1   │  stdout  → terminal / pipe / file        (results)            │
 fd 2   │  stderr  → terminal / pipe / file        (errors, logs)       │
        └───────────────────────────────────────────────────────────────┘
```

| fd | نام | پیش‌فرض | محتوای معمول |
| -: | ---- | ------- | --------------- |
| `0` | **stdin** | صفحه‌کلید ترمینال | چیزی که `read`، `cat`، `grep` مصرف می‌کنند |
| `1` | **stdout** | ترمینال (صفحه) | **نتیجه** — چیزی که می‌خواهید نگه دارید |
| `2` | **stderr** | ترمینال (صفحه) | **تشخیص‌ها** — خطاها، هشدارها، پیشرفت |
| `3`+ | هر چیزی که باز کنید | بسته | `exec 3<file` — برای حلقه‌هایی که نباید stdin را بخورند |

> [!info] اصلاً چرا stdout و stderr جدا هستند
> تا *نتیجه* را بتوان گرفت در حالی که *نویز* دیده می‌شود. `mysqldump db > db.sql` SQL را در فایل می‌نویسد و `mysqldump: Got error: 1045…` را روی صفحه‌تان — فایل هرگز با متن خطا آلوده نمی‌شود. برنامه‌هایی که همه‌چیز را در stdout می‌نویسند (زیاد هستند) این قرارداد را می‌شکنند، و به همین دلیل `2>&1` وجود دارد.

```bash
ls -l /proc/self/fd          # 0 -> /dev/pts/0  1 -> /dev/pts/0  2 -> /dev/pts/0
echo out; echo err >&2        # both land on the terminal, because both ARE the terminal
```

## ۲. redirection خروجی: `>`، `>>`، `2>`، `&>`

| syntax | معنی | اثر روی فایل موجود |
| ------ | ------- | -------------------------- |
| `cmd > f` | fd 1 → `f` | **قطع می‌کند** اول (حتی اگر `cmd` بعداً شکست بخورد!) |
| `cmd >> f` | fd 1 → `f`، append | محتوای قدیمی را نگه می‌دارد |
| `cmd 2> f` | fd 2 → `f` | قطع می‌کند |
| `cmd 2>> f` | fd 2 → `f`، append | محتوای قدیمی را نگه می‌دارد |
| `cmd &> f` | fd 1 **و** 2 → `f` (bash) | هر دو را قطع می‌کند |
| `cmd > f 2>&1` | fd 1 → `f`، **سپس** fd 2 → *هر جا که 1 اشاره می‌کند* | فرم قابل حمل |
| `cmd 2>&1 > f` | ⚠️ fd 2 → stdout قدیمی (صفحه)، **سپس** fd 1 → `f` | اشتباه کلاسیک |
| `cmd > /dev/null 2>&1` | همه‌چیز را دور بریز | سکوت |
| `cmd 2> /dev/null` | stdout را نگه دار، خطاها را بریز | `find / -name x 2>/dev/null` |

> [!danger] ترتیب مهم است — `2>&1 > file` همان `> file 2>&1` نیست
> redirectionها **از چپ به راست، توسط shell**، قبل از اجرای دستور اعمال می‌شوند.
> - `cmd > file 2>&1` → 1 می‌شود `file`؛ سپس 2 یک کپی از 1 می‌شود → **2 هم به `file` می‌رود**. ✅
> - `cmd 2>&1 > file` → 2 یک کپی از 1 **فعلی** (ترمینال) می‌شود؛ سپس 1 می‌شود `file` → **خطاها روی صفحه می‌مانند**، خروجی به فایل می‌رود. عکس مقصود.
> ```text
> $ ls app.log nope.txt > both.txt 2>&1 ; cat both.txt
> ls: cannot access 'nope.txt': No such file or directory
> app.log
> ```

> [!warning] `>` *پیش از* اجرای دستور قطع می‌کند
> `sort big.txt > big.txt` فایل را خالی می‌کند پیش از اینکه `sort` بتواند بخواندش — یک فایل خالی می‌گیرید. همین برای `grep x log > log`. به یک فایل موقت بنویسید و جابه‌جا کنید:
> ```bash
> sort big.txt > big.txt.tmp && mv big.txt.tmp big.txt
> ```
> همچنین به همین دلیل است که `>` روی log یک سرویس *در حال اجرا* (به‌جای `logrotate`) باعث می‌شود daemon درون inode حذف‌شده بنویسد و **فضای دیسک هرگز برنمی‌گردد** — برای آن از `truncate -s 0 file` (یا `: > file`) استفاده کنید.

## ۳. redirection ورودی: `<`، `<<`، `<<<`، `|`

| syntax | معنی | مثال |
| ------ | ------- | ------- |
| `cmd < f` | fd 0 → `f` | `wc -l < access.log` |
| `cmd <<EOF … EOF` | یک **here-document**: چند خط به‌عنوان stdin | تولید config |
| `cmd <<< "text"` | یک **here-string**: یک خط به‌عنوان stdin | `bc <<< "2^10"` |
| `cmd1 \| cmd2` | stdout اولی → **stdin دومی** | `grep ERROR app.log \| wc -l` |

```bash
# here-document: write a file without echo/sed quoting hell
# (quote the EOF → no variable expansion inside)
sudo tee /etc/apt/apt.conf.d/95proxy >/dev/null <<'EOF'
Acquire::http::Proxy "http://127.0.0.1:3128";
Acquire::https::Proxy "http://127.0.0.1:3128";
EOF

bc <<< "2^10"          # 1024
```

> [!info] `|` فقط **stdout** را وصل می‌کند
> در `grep x log | wc -l`، خطاهای `grep` هنوز به ترمینال می‌روند — معمولاً همان چیزی که می‌خواهید. برای pipe کردن *هر دو*، اول ادغام کنید: `cmd 2>&1 | less`. shorthand مربوط به bash یعنی `cmd |& less` دقیقاً یعنی `2>&1 |`.

## ۴. `tee` — ببین **و** نگه دار

`|` خروجی را از صفحه دور می‌کند. `tee` آن را تقسیم می‌کند: یک کپی به stdout (صفحه یا pipe بعدی)، یک کپی به یک فایل.

```bash
apt update 2>&1 | tee /var/log/apt-update.log      # watch + record
./deploy.sh 2>&1 | tee -a deploy.log               # append
./long.sh 2>&1 | tee out.log | tail -n 5           # keep the file, watch the tail
```

| گزینه | معنی |
| ------ | ------- |
| `-a` | **append** به‌جای قطع کردن |
| `-i` | نادیده گرفتن `SIGINT` (تا `Ctrl-C` هنوز تمیز به pipeline برسد) |
| `-p` | تشخیص خطاهای نوشتن به یک pipe |

> [!tip] `tee` + `sudo` — تک‌خطی‌ای که هفته‌ای یک بار لازم دارید
> `sudo echo "x" > /etc/f` شکست می‌خورد چون **shell**، که به‌عنوان شما اجرا می‌شود، redirection را انجام می‌دهد — نه `sudo`. از `tee` استفاده کنید:
> ```bash
> echo "x" | sudo tee /etc/f                 # write (and echo back)
> echo "x" | sudo tee -a /etc/f > /dev/null  # append, quietly
> ```

## ۵. pipeها، `xargs`، و exit status یک pipeline

```bash
ps -eo pid,%cpu,comm --sort=-%cpu | head -5      # sort → head
find . -name '*.tmp' -print0 | xargs -0 rm -f    # null-safe bulk action
cat urls.txt | xargs -n1 -P8 curl -O             # 8 parallel downloads
```

| تله | چرا | رفع |
| ------ | --- | --- |
| `find … \| rm` هیچ چیز مفیدی حذف نمی‌کند | `rm` **آرگومان** می‌خواند، نه stdin | `xargs` یا `find -delete` |
| `$?` یک pipeline **آخرین** دستور است | `false \| true` → `0` | `set -o pipefail` |
| pipe کردن نام فایل با `echo`/`cat` روی فاصله می‌شکند | word splitting | `-print0` + `xargs -0`، و `--` |
| exit `141` / `SIGPIPE` وقتی خواننده خارج می‌شود | `head` pipe را بست | بی‌خطر — یا producer را `head`-aware کنید |

> [!example] fd 3 — نگه داشتن stdin ترمینال درون یک حلقه
> ```bash
> while read -r line <&3; do
>     ssh "$line" 'uptime'          # ssh eats stdin — but not fd 3
> done 3< hosts.txt
> ```
> بدون `3<`، اولین `ssh` بقیهٔ `hosts.txt` را می‌بلعد و حلقه دقیقاً یک بار اجرا می‌شود. این تک‌مفیدترین ترفند fd «پیشرفته» در automation روزمره است.

> [!success] مرور
> `0` می‌خواند، `1` گزارش می‌دهد، `2` گله می‌کند. `>` همین حالا قطع می‌کند، `>>` اضافه می‌کند، `2>&1` باید **بعد از** `>` بیاید، `&>` یک shorthand فقط-bash است، `tee` یک کپی نگه می‌دارد. pipeها stdout را حمل می‌کنند؛ `pipefail` و `-print0` صادقشان می‌کنند؛ `exec 3<` (یا `3< file`) stdin را درون حلقه‌ها محافظت می‌کند.

---

**قبلی:** [[10 - SSHTunnel and Sanctioned Software]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Verbose Mode - -v Everywhere, watch and pv]]

#linux/shell/streams
