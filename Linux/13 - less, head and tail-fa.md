---
title: less، head و tail
lang: fa
dir: rtl
chapter: 13
section: خواندن خروجی
tags:
  - linux
  - less
  - tail
  - head
  - logs
created: 2026-11-27
---

> [!abstract] فصل ۱۳ — خواندن خروجی
> سه خواننده برای فایل‌ها و streamها، و تنها قاعده‌ای که تعیین می‌کند کدام را استفاده کنید: **`head` برای ابتدا، `tail` برای انتها (و برای هر چیز *زنده*)، `less` برای میانه** — و `cat` تقریباً هرگز، چون سریع‌تر از آنچه بتوانید بخوانید از صفحه می‌گذرد. `less` همچنین همان pager پشت `man`، `git log` و `journalctl` است، پس کلیدهایی که این‌جا یاد می‌گیرید همان کلیدهایی هستند که تمام روز استفاده می‌کنید.

# ۱۳ — `head`، `tail`، `less`

## ۱. `head` — خط‌های اول

```bash
head file.txt                 # first 10 lines
head -n 1 data.csv            # the header row
head -n -3 file.txt           # everything EXCEPT the last 3 lines (GNU)
head -c 512 disk.img | xxd    # the first 512 bytes (MBR)
head -n 5 *.log               # per file, with ==> file <== banners
```

| گزینه | معنی |
| ------ | ------- |
| `-n N` | `N` خط اول (`-n 5`) |
| `-n -N` | همه به‌جز `N` خط آخر |
| `-c N` | `N` بایت اول |
| `-c -N` | همه به‌جز `N` بایت آخر |
| `-q` / `-v` | هرگز / همیشه بنرهای `==> file <==` را چاپ کن |

> [!tip] ترکیب `head` + `tail` که یک پنجره را انتخاب می‌کند
> `head -n 50 f | tail -n 10` → **خط‌های ۴۱–۵۰**. همان «خط‌های ۴۱ تا ۵۰ از یک فایل ۲ گیگابایتی را نگاه کن» کلاسیک بدون بارگذاری فایل، و روی streamها کار می‌کند. برای یک محدودهٔ واقعی روی فایل، `sed -n '41,50p' f` ([[16 - sed - Stream Editing and Streams]]) تمیزتر است.

## ۲. `tail` — انتها، و stream زنده

```bash
tail file.txt                 # last 10 lines
tail -n 100 app.log           # last 100 lines ← the first command on any incident
tail -f app.log               # FOLLOW: print new lines as they arrive
tail -F app.log               # follow, and survive logrotate (reopens by name)
tail -n +2 data.csv           # from the 2nd line to the end (skip the header)
tail -c 1M app.log            # the last megabyte — perfect for a line-less "recent tail"
```

| گزینه | معنی | استفاده |
| ------ | ------- | ------ |
| `-n N` | `N` خط آخر | بعد از یک deploy |
| `-n +N` | **از خط N** تا انتها | پرش از headerها |
| `-c N` | `N` بایت آخر | JSON تک‌خطی غول‌آسا |
| `-f` | follow (fd را باز نگه دار) | logهای زنده |
| `-F` | `--follow=name --retry` | **همان که روی سرورها باید استفاده کنید** |
| `-s N` | هر `N` ثانیه دوباره بخوان (با `-f`) | polling کم‌نویز |

> [!danger] `tail -f` در برابر `tail -F` — این تفاوت بین «کار می‌کند» و «ساعت ۰۰:۰۰ از کار می‌افتد» است
> `-f` **file descriptor** را دنبال می‌کند. وقتی `logrotate` فایل `app.log` را به `app.log.1` تغییر نام می‌دهد و سرویس در یک `app.log` *جدید* می‌نویسد، `tail -f` برای همیشه **فایل قدیمی و چرخیده‌شده** را نشان می‌دهد — و شما نتیجه می‌گیرید «برنامه دیگر log نمی‌نویسد».
> `-F` (= `--follow=name --retry`) **نام** را دنبال می‌کند و بعد از چرخش دوباره بازش می‌کند. روی هر نشست طولانی‌مدت، از `-F` استفاده کنید.

> [!example] تک‌خطی incident
> ```bash
> tail -n 200 -F /var/log/nginx/error.log
> # ==>
> # 2026/11/27 13:04:11 [error] 812#812: *441 connect() failed (111: Connection refused) …
> # 2026/11/27 13:04:11 [error] 812#812: *442 upstream timed out (110: …) …
> ```
> سپس به‌جای اسکرول کردن *فیلترش* کنید: `tail -F app.log | grep -i --line-buffered 'error\|timeout'` — `--line-buffered` مهم است، وگرنه `grep` بافر می‌کند و دقیقه‌ها چیزی نمی‌بینید ([[18 - grep and Regular Expressions]]).

> [!info] وقتی `tail -f` چیزی نشان نمی‌دهد ولی برنامه «log می‌نویسد»
> logها ممکن است به **journal مربوط به systemd** بروند به‌جای فایل. `journalctl -u myservice -f -n 100` همان `tail -F` برای systemd است، با `--since '10 min ago'`، `-p err` و خروجی JSON برای ماشین‌ها. روی کانتینرها: `docker logs -f --tail 100 <container>`.

## ۳. `less` — میانه، و هر چیز دیگر

```bash
less app.log                  # open a file
ps aux | less -S              # read a wide stream WITHOUT wrapping (-S = chop long lines)
journalctl -xe | less +G      # +G = jump to the end immediately
less +F app.log               # FOLLOW inside less (like tail -f), Ctrl-C to scroll back
```

### کلیدهایی که مهم‌اند

| کلید | کار |
| --- | ------ |
| `Space` / `b` | صفحه پایین / صفحه بالا |
| `↓ ↑` / `j k` | خط پایین / بالا |
| `/pattern` `Enter` | جستجوی **رو به جلو** |
| `?pattern` `Enter` | جستجوی **رو به عقب** |
| `n` / `N` | تطابق بعدی / قبلی |
| `g` / `G` | بالا / پایین |
| `F` | **follow** (مثل `tail -f`)؛ `Ctrl-C` برای توقف follow |
| `-S` سپس `Enter` | تغییر وضعیت line-chop برای خروجی عریض |
| `&pattern` | فقط خط‌های منطبق را نشان بده (یک `grep` داخلی) |
| `m` + `x` | گذاشتن یک mark؛ `'x` به آن برمی‌گردد |
| `:e file` | فایل دیگری باز کن |
| `v` | فایل را در `$EDITOR` باز کن |
| `q` | خروج |

> [!tip] `less` بیشتر از یک viewer است
> - `less +F` روش *حرفه‌ای* دنبال‌کردن یک log است: رفتار شبیه tail **به‌همراه** قابلیت فشردن `Ctrl-C` و اسکرول به عقب در تاریخچه، سپس دوباره `F` برای ادامه.
> - `&ERROR` فایل فعلی را درون pager به خط‌های منطبق فیلتر می‌کند — بدون ترمینال دوم، بدون اجرای دوبارهٔ دستور.
> - `less -R` رنگ‌های ANSI را رندر می‌کند (`ls --color | less -R`، `docker compose logs | less -R`)؛ بدون `-R` زبالهٔ `ESC[32m` می‌بینید.

> [!warning] `cat` یک خواننده نیست
> `cat big.log` ترمینال را غرق می‌کند؛ در یک **نشست SSH کند** می‌تواند دقایقی طول بکشد تا رسم شود و شما را بی‌هیچ راهی برای جستجو، اسکرول‌کنان رها می‌کند. `cat file` دقیقاً برای سه کار درست است: (۱) فایل‌های کوچکی که مطمئنید، (۲) تغذیهٔ یک pipe (`cat a b | …`، و حتی آنجا `a < a < b` یا `sort a b` بهتر است)، (۳) وصل کردن تکه‌های باینری. برای خواندن: `less`، `head`، `tail`.
> `cat` روی یک **device** (`cat /dev/urandom`) یا یک **named pipe** هرگز تمام نمی‌شود — `Ctrl-C` دوست شماست.

## ۴. انتخاب خوانندهٔ درست

| می‌خواهید | دستور |
| -------- | ------- |
| خط‌های اول / header | `head -n 20 f` |
| خط‌های آخر (بعد از deploy) | `tail -n 100 f` |
| یک log زنده | `tail -F f` — یا `less +F f` |
| جستجو داخل یک فایل بزرگ | `less f`، سپس `/word` |
| خط‌های ۱۰۰–۱۵۰ | `sed -n '100,150p' f` |
| فقط خط‌های منطبق، زنده | `tail -F f \| grep --line-buffered -i err` |
| یک stream از یک دستور | `cmd \| less -S` |
| logهای systemd | `journalctl -u svc -f` / `-p err --since today` |
| دانستن اینکه *چقدر* هست | `wc -l f` ([[03 - watch and wc]]) |

> [!example] یک فایل با هیچ newline‌ای
> JSON مینیفای‌شده و بعضی CSVها یک خط غول‌آسا هستند، پس `tail -n 5` همه‌چیز را چاپ می‌کند. به‌جای آن بر حسب بایت بخوانید و pretty-print کنید:
> ```bash
> tail -c 2000 app.json | jq .          # last 2 KB, formatted
> head -c 200 app.json; echo            # peek at the start
> fold -w 120 app.json | less           # wrap for reading without changing the file
> ```

> [!success] مرور
> `head` = ابتدا (`-n`، `-c`)، `tail` = انتها و **زنده** (`-n +N`، `-f`، و **`-F` روی سرورها**)، `less` = هر چیز دیگر (جستجو با `/`، follow با `F`، فیلتر با `&`، chop با `-S`). `cat` برای وصل‌کردن است، نه برای خواندن — و logهای systemd به `journalctl` نیاز دارند، نه `tail`.

---

**قبلی:** [[12 - Verbose Mode - -v Everywhere, watch and pv]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - find - Searching and Acting on Files]]

#linux/files/reading
