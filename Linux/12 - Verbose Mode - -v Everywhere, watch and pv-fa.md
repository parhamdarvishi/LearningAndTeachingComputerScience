---
title: حالت Verbose - -v همه‌جا، watch و pv
lang: fa
dir: rtl
chapter: 12
section: Streamها، redirection و بازخورد
tags:
  - linux
  - verbose
  - debugging
  - pv
  - progress
created: 2026-11-27
---

> [!abstract] فصل ۱۲ — Streamها، redirection و بازخورد
> **`-v` یعنی «بگو چه‌کار می‌کنی».** تقریباً هر ابزار GNU آن را رعایت می‌کند (`cp -v`، `rm -v`، `mv -v`، `tar -v`، `chmod -v`، `useradd -v`…)، خیلی‌ها `-vv`/`-vvv` را برای جزئیات بیشتر می‌پذیرند، و آن‌هایی که نمی‌پذیرند عمداً بی‌صدا ساخته شده‌اند (`grep -q`، `tar -x`). این فصل مرجع flag به flag است، پرسش **پیام‌های verbose کجا می‌روند** (به `stderr`)، و ابزارهایی که به شما *پیشرفت* می‌دهند نه *نام‌ها*: `pv`، `watch`، `--progress`.

# ۱۲ — `-v`، حالت verbose

## ۱. `-v` واقعاً چه چاپ می‌کند

| دستور | `-v` چاپ می‌کند | می‌رود به |
| ------- | ----------- | ------- |
| `cp -v a.txt b.txt` | `'a.txt' -> 'b.txt'` | **stdout** (GNU) |
| `mv -v a.txt c.txt` | `renamed 'a.txt' -> 'c.txt'` | **stdout** |
| `rm -v x` | `removed 'x'` | **stdout** |
| `mkdir -v d` | `mkdir: created directory 'd'` | **stderr** |
| `rmdir -v d` | `rmdir: removing directory, 'd'` | **stderr** |
| `chmod -v 644 f` | `mode of 'f' changed from 0666 (rw-rw-rw-) to 0644 (rw-r--r--)` | **stdout** |
| `chown -v u f` | `changed ownership of 'f' from root:root to u:u` | **stdout** |
| `tar -cvf a.tar dir/` | هر مسیر اضافه‌شده | **stderr** |
| `tar -xvf a.tar` | هر مسیر استخراج‌شده | **stderr** |
| `ln -v` | `'t' -> 'x'` | **stdout** |
| `gzip -v` / `-kv` | `app.log:  66.8% -- replaced with app.log.gz` | **stderr** |
| `useradd -v` / `usermod -v` | خلاصه‌ای از آنچه تغییر کرد | **stdout** |
| `install -v` | هر فایل نصب‌شده | **stdout** |
| `rsync -v` / `-vv` | فهرست فایل / یک log موردبه‌مورد | **stdout** |
| `ssh -v` / `-vvv` | جزئیات مذاکره | **stderr** |
| `curl -v` | headerهای request + response، دست‌دادن TLS | **stderr** |
| `grep -v` | ⚠️ **چیز کاملاً دیگری** — `-v` = *invert match* | — |

> [!danger] `grep -v` «verbose» نیست
> در `grep`، `-v` یعنی **«خطوط بدون تطابق را انتخاب کن»**. `grep -v ERROR app.log` هر خط *بدون* `ERROR` را چاپ می‌کند. حالت verbose برای `grep` وجود ندارد؛ وقتی زمینه می‌خواهید از `grep --line-buffered -H -n` استفاده کنید، و هرگز `-v` را «برای جزئیات بیشتر» اضافه نکنید.
> همان ردهٔ تله: `-f`/`-i`/`-n`/`-r` در برنامه‌های مختلف **معنی‌های متفاوت** دارند — همیشه `man <cmd>` را بررسی کنید (فصل ۰۲) به‌جای حدس‌زدن.

## ۲. پیام‌ها کجا می‌روند؟ (stdout در برابر stderr)

این به‌خاطر فصل ۱۱ مهم است:

```bash
cp -v *.txt /backup/ > copied.log            # names → log    (GNU: stdout)
cp -v *.txt /backup/ 2> copied.log           # nothing in the log for mkdir/rmdir-style tools
tar -cvf a.tar dir/ > a.log                  # ⚠️ EMPTY — tar writes the list to stderr
tar -cvf a.tar dir/ 2> a.log                 # ✅ the file list
dpkg -L pkg > pkg-files.txt; find / -type f 2>/dev/null > all.txt
```

| عادت امن‌تر | دستور |
| ------------ | ------- |
| گرفتن **همه‌چیز** آنچه یک دستور می‌گوید | `cmd > out.log 2>&1` |
| ثبت آنچه حذف شد | `rm -v files 2>&1 \| tee deleted.log` |
| نگه داشتن فهرست *و* تمیز نگه داشتن نتیجه | `tar -cvf a.tar d/ 2> tar.log` |

> [!tip] جفت verbose + dry-run
> verbose می‌گوید چه شد؛ **dry-run** می‌گوید چه *می‌شد*. روی هر چیز مخرب *اول* dry-run را ترجیح دهید:
> ```bash
> rsync -avn src/ dst/      # -n  = dry run, -v = show the plan
> apt install -s pkg        # -s  = simulate
> mv -v --dry-run?          # ⚠️ coreutils `mv` has no --dry-run — use `rsync -avn` or `echo mv …`
> ```
> در scriptها، `set -x` (xtrace) همان `-v` خودِ shell است: هر دستور را *پس از* بسط در stderr بازتاب می‌دهد — بهترین کلید debugging در bash.
> ```bash
> bash -x deploy.sh          # or  set -x  inside the script
> ```

## ۳. `-v` در برابر `-q` در برابر exit code

| نیاز | Flag | مثال |
| ---- | ---- | ------- |
| سکوت (scriptها، cron) | `-q`، `-s`، `--quiet` | `curl -sS …`، `apt-get -qq update` |
| پاسخ عادی | *(بدون flag)* | `grep pattern file` |
| ردیابی موردبه‌مورد | `-v` | `cp -v`، `rm -v` |
| ردیابی پروتکل | `-vv`، `-vvv` | `ssh -vvv user@host` |
| حقیقت برای ماشین‌ها | **exit code** | `if grep -q x f; then …` |

> [!warning] verbose راستی‌آزمایی نیست
> `rm -rv build/ | wc -l` شبیه اثبات آنچه حذف شد است — اما فهرست *همزمان* با پیمایش `rm` چاپ می‌شود، و یک شکست در میانه فهرستی ناقص باقی می‌گذارد. exit status (`$?`) و **نبودن دایرکتوری پس از آن** اثبات هستند. خروجی verbose برای انسان و log است؛ exit code برای منطق.

## ۴. وقتی `-v` نیست: ابزارهای پیشرفت

کپی ۴ گیگابایت بدون هیچ خروجی بدترین تجربهٔ کاربری در shell است. سه راه برای رفعش:

### `--progress` (داخلی)

```bash
rsync -a --info=progress2 big/ /backup/big/     # one moving percentage line
cp --version >/dev/null 2>&1                    # GNU cp has no progress…
dd if=disk.img of=/dev/sdb bs=4M status=progress  # …but dd does
curl -# -O https://example.com/big.iso          # curl's own bar
wget --progress=bar:force:noscroll -O big.iso URL
```

### `pv` — pipe viewer

`pv` **بین** pipeها از فصل ۱۱ می‌نشیند و یک نوار انتقال روی stderr می‌کشد، پس هرگز داده روی stdout را آلوده نمی‌کند:

```bash
sudo apt install pv
pv big.iso > /dev/null                          # how fast can the disk read?
tar cf - project/ | pv | gzip > project.tgz     # see the bytes flow through
pv -s "$(stat -c %s big.iso)" big.iso > /dev/null   # known total → percentage + ETA
dd if=disk.img | pv | dd of=/dev/sdb bs=4M      # a copy with a real progress bar
```

| flag در `pv` | اثر |
| --------- | ------ |
| `-s SIZE` | اندازهٔ کل → درصد و ETA |
| `-l` | شمارش **خط‌ها** به‌جای بایت‌ها |
| `-t` / `-e` / `-r` | زمان سپری‌شده / ETA / نرخ |
| `-b` | شمارندهٔ بایت (پیش‌فرض) |
| `-N name` | برچسب، وقتی چند `pv` هم‌زمان اجرا می‌شوند |

### `watch` — polling چیزی که نوار پیشرفت ندارد

```bash
watch -n1 'du -sh /backup/big'                 # how much has landed
watch -n1 'ls -l backup.tar'                   # is the file still growing?
```

> [!example] پاسخ سه‌خطی به «آیا هنوز دارد کار می‌کند؟»
> ```bash
> pid=$(pgrep -n rsync); watch -n1 "ps -o etime,%cpu,cmd -p $pid"
> watch -n1 'du -sh /backup/big'
> tail -f /var/log/syslog | grep -i 'io error'   # ← the only thing that matters
> ```
> `tail -f` ([[13 - less, head and tail]]) ابزار چهارم است: **verbose برای همیشه**، خط‌های جدید را همان‌طور که می‌آیند stream می‌کند.

## ۵. `-v` را پیش‌فرض خودتان کنید

```bash
# ~/.bashrc — verbose by default, but only in the interactive shell
alias cp='cp -iv'      # ask + tell
alias mv='mv -iv'
alias rm='rm -iv'      # (still only a speed bump — see chapter 06)

# for scripts, be explicit instead of relying on aliases:
set -x                 # trace every command
set -euo pipefail      # fail fast, no empty variables, honest pipelines
```

> [!success] مرور
> `-v` = «بگو چه کردی»، معمولاً روی **stdout**، بعضی وقت‌ها **stderr** (`tar`، `mkdir`، `gzip`)، جزئیات بیشتر با `-vv`/`-vvv`، و **هرگز** روی `grep` (آنجا تطابق را معکوس می‌کند). آن را با dry-runهای `-n`/`-s` جفت کنید، `$?` را بررسی کنید به‌جای log، و وقتی دستوری اصلاً حالت verbose ندارد از `pv`، `--progress`، `watch` یا `tail -f` استفاده کنید.

---

**قبلی:** [[11 - Input Output Streams and Redirection]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - less, head and tail]]

#linux/shell/verbose
