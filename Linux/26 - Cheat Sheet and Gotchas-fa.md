---
title: برگهٔ تقلب و تله‌ها
lang: fa
dir: rtl
tags:
  - linux
  - cheatsheet
  - appendix
created: 2026-11-27
---

> [!abstract] پیوست — یک صفحه برای کل پوشه
> هر دستور از فصل‌های ۰۱–۲۵، فشرده در جدول‌هایی که در یک دقیقه مرور می‌کنید، به‌دنبالش **دوازده تله‌ای** که فصل‌ها مدام به آن‌ها ارجاع می‌دهند. این یادداشت یک فصل نیست؛ همان صفحه‌ای است که هنگام کار باز نگه می‌دارید.

# برگهٔ تقلب و تله‌ها

## ۱. جهت‌یابی

| کار | دستور | نکته |
| ---- | ------- | ---- |
| hostname / FQDN فعلی | `hostname`، `hostname -f`، `hostnamectl` | `/etc/hosts` را هم درست کنید — [[01 - Hostname and Static vs Dynamic IP]] |
| همهٔ IPها | `hostname -I`، `ip -br a` | `-i` یک lookup در `/etc/hosts` است |
| صفحهٔ manual | `man ls`، `man 5 passwd`، `man -k copy` | `/word` داخلش جستجو می‌کند — [[02 - man and the Help System]] |
| مثال‌های سریع | `tldr tar`، `cmd --help` | |
| دیدن یک مقدار | `watch -n1 -d 'df -h'`، `watch -g 'test -f done'` | دستور را نقل‌قول کنید — [[03 - watch and wc]] |
| شمارش | `wc -l < f`، `… \| wc -l` | خط‌های جدید را می‌شمارد — [[03 - watch and wc]] |
| حافظه / CPU | `free -h`، `awk '/MemTotal/' /proc/meminfo`، `lscpu`، `nproc` | `MemAvailable` را ببینید — [[04 - proc - meminfo and cpuinfo]] |

## ۲. فایل‌ها

| کار | دستور | نکته |
| ---- | ------- | ---- |
| کپی | `cp -a src dst`، `cp -t dir a b` | `-r` مجوز/owner/link را از دست می‌دهد — [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]] |
| جابه‌جایی / تغییر نام | `mv -v a b`، `mv *.log dir/` | همان inode روی یک fs — [[05 - cp, mv, rm - Moving Around Safely]] |
| حذف | `rm -i`، `rm -I`، `rm -r dir` | `-f` بر `-i` غلبه می‌کند — [[06 - rm, -i and -f - How Never to Delete by Accident]] |
| حذف قابل بازیابی | `trash-put f`، `mv f ~/trash/` | |
| فایل غیرقابل‌حذف | `chattr +i f`، `lsattr f` | ext4/xfs + فقط root |
| راستی‌آزمایی یک کپی | `diff -r a b`، `du -sb a b`، `find a -type f \| wc -l` | |
| کپی درخت بزرگ | `rsync -aHAX --info=progress2 src/ dst/` | اول dry run با `-n` |
| فایل‌های بسته | `dpkg -L pkg`، `dpkg -S /path` | [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]] |
| وابستگی‌ها | `apt-cache depends pkg`، `apt-cache rdepends --installed pkg` | |
| tree | `tree -L 2 -d`، `pstree -p` | |

## ۳. Streamها

| کار | syntax | نکته |
| ---- | ------ | ---- |
| نوشتن / append | `cmd > f`، `cmd >> f` | `>` **همین حالا** قطع می‌کند — [[11 - Input Output Streams and Redirection]] |
| خطاها | `cmd 2> err.log`، `cmd 2>&1`، `cmd &>` | ترتیب مهم است |
| دور ریختن | `cmd >/dev/null 2>&1` | |
| نگه داشتن و نمایش | `cmd 2>&1 \| tee -a log` | |
| نوشتن به‌عنوان root | `echo x \| sudo tee /etc/f` | |
| دیدن چه شد | `cp -v`، `rm -v`، `tar -v`، `ssh -v`، `bash -x` | `grep -v` ≠ verbose — [[12 - Verbose Mode - -v Everywhere, watch and pv]] |
| پیشرفت | `pv`، `rsync --info=progress2`، `dd status=progress` | |

## ۴. خواندن و جستجو

| کار | دستور | نکته |
| ---- | ------- | ---- |
| یک log حادثه | `tail -n 200 -F app.log` | `-F`، نه `-f` — [[13 - less, head and tail]] |
| follow + اسکرول به عقب | `less +F app.log`، سپس `Ctrl-C`، `/word` | |
| اول / آخر | `head -n 20`، `tail -n 20`، `tail -n +2` | |
| یافتن بر اساس نام/اندازه/سن | `find . -name '*.log' -size +10M -mtime +7` | الگوها را نقل‌قول کنید — [[14 - find - Searching and Acting on Files]] |
| یافتن و عمل کردن | `find … -print` → `-delete`، `-print0 \| xargs -0` | اول چاپ کن، بعد حذف کن |
| تغییر case | `tr 'a-z' 'A-Z'`، `tr '[:lower:]' '[:upper:]'` | فقط stdin — [[15 - tr - Translating and Deleting Characters]] |
| حذف CR | `tr -d '\r'`، `sed -i 's/\r$//'`، `dos2unix f` | [[17 - dos2unix - CRLF, BOM and Line Endings]] |
| جایگزینی یک کلمه | `sed -i.bak 's/old/new/g' f` | anchor کنید — [[16 - sed - Stream Editing and Streams]] |
| یک بلوک از خط‌ها | `sed -n '/BEGIN/,/END/p' f` | |
| انتخاب خط‌ها | `grep -in -C2 'pat' f`، `grep -rl pat .` | exit 0/1/2 — [[18 - grep and Regular Expressions]] |
| جستجوی کد | `rg -n pat --type cs` | |
| ویرایش | `vim`، `:wq`، `:q!`، `:%s/a/b/gc`، `:earlier 10m` | [[19 - vi and vim]] |

## ۵. آرشیو و دانلود

| کار | دستور | نکته |
| ---- | ------- | ---- |
| فشرده‌سازی یک فایل | `gzip -k f`، `xz -9e -k f`، `zstd -19 -k f` | با `-k` اصل را نگه می‌دارد — [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]] |
| آرشیو یک درخت | `tar -czf x.tar.gz -C parent dir/` | |
| نگاه کردن داخل | `tar -tzf x.tar.gz`، `unzip -l x.zip`، `7z l x.7z` | همیشه پیش از استخراج |
| استخراج | `tar -xzf x.tar.gz -C dir/`، `unzip -d dir x.zip` | |
| سازگار با ویندوز | `zip -r x.zip dir/` | |
| آرشیو مخفی | `7z a -p -mhe=on x.7z f` | نه `zip -e` |
| دانلود | `wget -c -t0 -T30 -O f URL` | `-c` از سر می‌گیرد — [[21 - wget - Downloading Files]] |
| راستی‌آزمایی | `sha256sum -c f.sha256`، `file f` | |

## ۶. بسته‌ها

| کار | دستور | نکته |
| ---- | ------- | ---- |
| نصب یک .deb | `apt install ./x.deb` (ترجیح) / `dpkg -i` | سپس `apt -f install` — [[22 - dpkg - The Low-level Package Manager]] |
| بازرسی | `dpkg -l`، `-s`، `-L`، `-S`، `-I`، `-c` | |
| تعمیر | `dpkg --configure -a`، `apt -f install` | |
| تازه‌سازی indexها | `apt update` | `/var/lib/apt/lists` را پر می‌کند (~۲۰۹ MB) — [[23 - apt - Advanced Package Tool and Disk Hygiene]] |
| آزادسازی فضا | `apt autoremove && apt autoclean && apt clean` | ترتیب مهم است |
| pin کردن نسخه | `apt-mark hold pkg`، `apt-mark showhold` | |
| کدام نسخه برنده است | `apt-cache policy pkg` | |
| منابع | `/etc/apt/sources.list.d/*.sources` (deb822) | keyring با `Signed-By:` |
| docker | `docker-ce` (مخزن رسمی) / `docker.io` (توزیع) / EE | هرگز دو تا روی یک host |

## ۷. کاربران و مجوزها

| کار | دستور | نکته |
| ---- | ------- | ---- |
| من کی هستم | `id`، `groups`، `sudo -l` | [[24 - Users and Groups in Linux]] |
| ساخت یک کاربر | `useradd -m -s /bin/bash -g devs -G sudo alice` + `passwd alice` | `-m` را فراموش نکنید |
| افزودن به گروه | `usermod -aG docker alice`، `gpasswd -a alice devs` | **`-a`**، وگرنه فهرست جایگزین می‌شود |
| قفل / expiry | `usermod -L`، `usermod -e 1`، `passwd -S` | [[09 - Who Cannot Log In on Linux]] |
| حذف | `userdel -r alice`، سپس `find / -xdev -uid N` | |
| مجوزها | `chmod 644`، `chmod 755`، `chmod -R g+rX` | [[25 - Linux Permissions - chmod, chown, stat and Special Bits]] |
| مالکیت | `chown -R user:group path` | setuid را پاک می‌کند |
| بازرسی | `stat -c '%a %A %U:%G %n' f`، `lsattr f` | |
| پیش‌فرض‌ها | `umask`، `umask -S` | `022` → 644 / 755 |
| بیت‌های ویژه | `1777` sticky، `2775` دایرکتوری setgid، `4755` setuid | |
| auditها | `find / -xdev -perm -4000 -ls`، `find / -xdev -perm -o+w -ls` | |
| آپلود از ویندوز | WinSCP روی SFTP، سپس `chown` / `chmod` / `dos2unix` | |

## ۸. دوازده تله

| # | تله | دفاع یک‌خطی |
| -: | ---- | ---------------- |
| ۱ | `cp a b` بی‌صدا `b` را بازنویسی می‌کند | `alias cp='cp -i'`، `cp -n` |
| ۲ | `rm -f` بر `rm -i` می‌چربد؛ `-i` داخل دایرکتوری بی‌فایده است | `rm -I`، `trash-put`، `${VAR:?}` در scriptها |
| ۳ | `alias rm='rm -r -f'` | هرگز؛ به‌جایش به `~/trash` منتقل کنید |
| ۴ | `rm -rf $DIR/*` با `$DIR` خالی | `rm -rf -- "${DIR:?}"` |
| ۵ | `cmd > f` پیش از خواندن `f` توسط دستور قطع می‌کند | فایل موقت + `mv`، یا `truncate -s 0 f` |
| ۶ | `cmd 2>&1 > f` خطاها را به صفحه می‌فرستد | `cmd > f 2>&1` |
| ۷ | `grep -v` همان *invert* است، نه verbose | پیش از افزودن flag، `man grep` |
| ۸ | `tail -f` بعد از logrotate کور می‌شود | `tail -F` |
| ۹ | `cp -r` owner/mode را از دست می‌دهد و symlink را دنبال می‌کند | `cp -a`؛ راستی‌آزمایی با `diff -r` + `stat` |
| ۱۰ | `usermod -G` فهرست گروه را **جایگزین می‌کند** | `-aG`، سپس `id user` |
| ۱۱ | CRLF / BOM از ویندوز scriptها را می‌شکند | `dos2unix`، `.gitattributes` با `eol=lf` |
| ۱۲ | `sudo` محیط را حذف می‌کند (proxy، aliasها، `$PATH`) | `sudo -E`، فایل‌های config، `sudo tee` |

> [!danger] سه تایی که یک روز را تمام می‌کنند
> `mkdir /backup && rm -rf /backup/*` وقتی `mkdir` شکست خورد (بدون `set -e`) — همان خط با `$HOME/*` یک home directory را حذف می‌کند. `chmod -R 777 /` و `chown -R me:me /` هر دو `sudo` و `ssh` را فراتر از یک برگشت ساده می‌شکنند.
> **مسیرهای مخرب را اول چاپ کنید، و دو بار تایپشان کنید.**

> [!success] قدم بعدی کجا
> - آنچه یاد گرفتید را deploy کنید: [[Docker/11 - Docker on Linux]] از همان مکانیزم‌های `apt` مثل [[23 - apt - Advanced Package Tool and Disk Hygiene]] نصب می‌کند.
> - kernel پشت `/proc`، load و حافظه: [[OS/00 - Index]].
> - سرویسی برای اجرا روی ماشینی که همین حالا امن کردید: [[Golang/00 - Index]].

---

**بازگشت به:** [[00 - Index]]

#linux/appendix/cheatsheet
