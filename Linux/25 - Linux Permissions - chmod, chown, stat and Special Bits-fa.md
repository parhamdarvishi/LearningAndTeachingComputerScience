---
title: مجوزهای Linux - chmod، chown، stat و بیت‌های ویژه
lang: fa
dir: rtl
chapter: 25
section: مجوزها
tags:
  - linux
  - permissions
  - chmod
  - chown
  - setuid
  - sticky
created: 2026-11-27
---

> [!abstract] فصل ۲۵ — مجوزها
> یک خط `ls -l` **ده** کاراکتر مجوز را حمل می‌کند، و هر پرسش امنیتی واقعی در آن‌ها پنهان است: `-rwxr-sr-t`. آن را به **کلاس‌ها** تقسیم کنید (user / group / other)، به **باینری** کدگذاری کنید، با `chmod` (نمادین یا octal) تغییر دهید، مالکیت را با `chown` جابه‌جا کنید، حقیقت را با `stat` بررسی کنید، و **رقم چهارم** را بشناسید — setuid، setgid و sticky. این فصل همچنین پیش‌فرض‌ها (`umask` 0022 → 644/755)، چرا `/tmp` برابر `1777` است، `s` روی یک فایل اجرایی چه معنایی دارد، و چطور فایل‌ها را از ویندوز با **WinSCP** به Linux آپلود کنید بدون اینکه همه‌چیز را خراب کنید را پوشش می‌دهد.

# ۲۵ — سطوح مجوز، کلاس‌ها، باینری‌ها و بیت‌های ویژه

## ۱. آناتومی یک مجوز

```text
$ ls -l deploy.sh /tmp /usr/bin/passwd
-rwxr-xr-- 1 alice devs  512 Nov 27 13:09 deploy.sh
drwxrwxrwt 2 root  root 4096 Nov 27 12:00 /tmp
-rwsr-xr-x 1 root  root 63736 Nov 27 13:09 /usr/bin/passwd
│└┬┘└┬┘└┬┘
│ │  │  └ other (o)  = everyone else
│ │  └─── group (g)  = the group in field 4
│ └────── user  (u)  = the owner in field 3
└──────── type: - file, d directory, l symlink, c/b device, s socket, p fifo
```

| بیت | روی یک فایل | روی یک دایرکتوری |
| --- | --------- | -------------- |
| `r` (4) | خواندن **محتوا** | فهرست کردن نام‌ها (`ls`) |
| `w` (2) | تغییر محتوا | ساخت / حذف / تغییر نام **ورودی‌ها** |
| `x` (1) | اجرای آن (اجرای یک برنامه) | **وارد شدن** به آن (`cd`) و پیمایش |

> [!info] سه **سطح** مجوز و چرا وجود دارند
> ۱. **user** (owner) — حسابی که inode را ساخته/مالک است.
> ۲. **group** — گروه *اصلی* فایل به‌علاوهٔ گروه‌های تکمیلی فرایند (فصل ۲۴).
> ۳. **other** — هر کس دیگر، شامل هر حساب سرویس روی ماشین.
> kernel آن‌ها را به همین ترتیب بررسی می‌کند و **در اولین تطابق متوقف می‌شود**: یک فایل `-rw-rw-rw- 1 root devs` به یک عضو `devs` بیت‌های **group** را می‌دهد — حتی اگر بیت‌های owner محدودتر باشند. هیچ تجمیعی وجود ندارد.
> Linux مدرن همچنین **ACLها** (`getfacl`، `setfacl`) و **SELinux/AppArmor** را روی این دارد؛ آن نه بیت کف است، نه سقف.

> [!warning] `x` روی دایرکتوری اختیاری نیست
> `drw-r--r-- dir` (بدون `x`) یعنی می‌توانید نام‌های داخلش را *ببینید* اما نمی‌توانید چیزی را **stat، open یا `cd`** کنید — هر دسترسی `Permission denied` می‌دهد. `chmod -R 644 dir` روی یک پوشه راه کلاسیک خراب‌کردن یک وب‌سایت است: فایل‌ها خوانا می‌شوند و به‌عنوان دایرکتوری غیرقابل‌ورود. دایرکتوری‌ها تقریباً همیشه `755` (یا `700`) می‌خواهند.

## ۲. مدل باینری — و واقعاً باینری است

```text
        r  w  x           value
user    1  1  1   = 7      r=4  w=2  x=1
group   1  0  1   = 5      → 7 5 5
other   1  0  1   = 5      = rwxr-xr-x
```

| باینری | Octal | نمادین | معنی |
| ------ | ----- | -------- | ------- |
| `111` | `7` | `rwx` | همه‌چیز |
| `110` | `6` | `rw-` | خواندن + نوشتن (اسناد) |
| `101` | `5` | `r-x` | خواندن + اجرا (دایرکتوری‌ها، scriptها) |
| `100` | `4` | `r--` | فقط خواندن |
| `010` | `2` | `-w-` | فقط نوشتن (کم) |
| `001` | `1` | `--x` | فقط اجرا (کم) |
| `000` | `0` | `---` | هیچ (فقط root) |

| Octal | نمادین | کاربرد معمول |
| ----- | -------- | ----------- |
| `644` | `rw-r--r--` | **فایل‌ها** (پیش‌فرض غیراجرایی‌ها) |
| `600` | `rw-------` | **اسرار**: `.ssh/id_*`، `.env`، کلیدها |
| `755` | `rwxr-xr-x` | **دایرکتوری‌ها**، اجرایی‌ها، scriptها |
| `700` | `rwx------` | دایرکتوری‌های خصوصی (`~/.ssh`) |
| `640` | `rw-r-----` | config خواندنی برای گروه (وب‌اپ + سرویس) |
| `750` | `rwxr-x---` | دایرکتوری‌های خواندنی فقط برای گروه |
| `777` | `rwxrwxrwx` | ⛔ «همه‌چیز برای همه» — تقریباً همیشه اشتباه |

> [!tip] سه فرم `chmod`
> ```bash
> chmod 640 appsettings.json          # OCTAL: set exactly these bits
> chmod u+rw,g+r,o-rwx appsettings.json   # SYMBOLIC: relative change
> chmod -R g+rX /var/www/site         # ⭐ the X: "x for directories and already-executable files"
> ```
> **`X` (بزرگ)** flagی است که مسئلهٔ «مجوزهای بازگشتی روی فایل‌ها و دایرکتوری‌ها» را در یک ضربه حل می‌کند: `chmod -R g+rX` به دایرکتوری‌ها `g+rx` و به فایل‌ها `g+r` می‌دهد بدون اینکه هر `.html` را اجرایی کند.

## ۳. `chmod` — گزینه‌ها و مثال‌ها

```text
chmod [options] mode file...
```

| گزینه | معنی |
| ------ | ------- |
| `-R` | بازگشتی |
| `-v` | verbose (هر تغییر را چاپ کن، فصل ۱۲) |
| `-c` | مثل `-v`، فقط برای فایل‌هایی که واقعاً تغییر کردند |
| `--reference=ref` | کپی mode از یک فایل دیگر |
| `-h` | روی خود **symlink** اثر بگذار، نه روی هدفش |

| عملگر نمادین | معنی |
| ----------------- | ------- |
| `+` | اضافه کردن |
| `-` | حذف کردن |
| `=` | دقیقاً تنظیم (همهٔ بقیهٔ آن کلاس حذف می‌شوند) |
| `u g o a` | user / group / other / هر سه |
| `X` | اجرا **اگر** دایرکتوری باشد یا از قبل اجرایی |
| `s t` | setuid/setgid، sticky (بخش بعد) |

```bash
chmod 755 deploy.sh                     # rwxr-xr-x
chmod +x deploy.sh                      # make executable, keep the rest  (a+x in practice)
chmod u+x,g+x,o-rwx secret.sh           # owner and group execute; nobody else at all
chmod =r file                           # r for everyone, strip w and x (all classes)
chmod -R u+rwX,go-w /srv/app            # owner owns it, nobody else writes
chmod --reference=/etc/nginx/nginx.conf nginx.conf
chmod 600 ~/.ssh/id_ed25519             # keys MUST be 600 — ssh refuses otherwise
chmod 700 ~/.ssh                        # and the directory 700
```

> [!example] دو دستور `chmod` که ۹۰٪ مشکلات deployment را حل می‌کنند
> ```bash
> # a web root: readable by the web server, writable by nobody else
> sudo chown -R www-data:www-data /var/www/site
> sudo find /var/www/site -type d -exec chmod 755 {} +     # directories: rwxr-xr-x
> sudo find /var/www/site -type f -exec chmod 644 {} +     # files:       rw-r--r--
> # writable upload directories get 3775 (setgid) — next section
>
> # an SSH key that "works on my laptop"
> chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_* && chmod 644 ~/.ssh/*.pub ~/.ssh/known_hosts
> ```

> [!warning] `chmod 777` یک تعمیر مجوز نیست
> یک **bug report** است: یعنی «نمی‌دانم فرایند با کدام هویت اجرا می‌شود». سرویس معمولاً به‌عنوان `www-data`/`nginx` اجرا می‌شود، فایل متعلق به `root` است، و پاسخ `chown`، یا `usermod -aG` (فصل ۲۴)، یا یک ACL است — نه باز کردن فایل به روی هر حسابی روی ماشین. auditing یک ماشین برای `777` یک تک‌خطی است:
> ```bash
> sudo find / -xdev -type f -perm -o+w -not -path '/proc/*' -ls 2>/dev/null   # chapter 14
> ```

## ۴. `chown` و `chgrp` — مالکیت

```text
chown [options] user[:group] file...
```

| مثال | اثر |
| ------- | ------ |
| `sudo chown alice file` | owner → alice، **group بدون تغییر** |
| `sudo chown alice: file` | owner → alice، group → **گروه login مربوط به alice** |
| `sudo chown :devs file` | فقط group → devs (معادل `chgrp`) |
| `sudo chown alice:devs file` | هر دو |
| `sudo chown -R alice:devs /srv/app` | بازگشتی |
| `sudo chown -h alice link` | تغییر **symlink**، نه هدفش |
| `sudo chown --from=old:old new:new -R .` | شرطی: فقط فایل‌هایی که هنوز متعلق به قدیمی هستند |

| گزینه | معنی |
| ------ | ------- |
| `-R` | بازگشتی |
| `-h` | خود symlink |
| `-v` / `-c` | verbose / فقط تغییرات |
| `--reference=ref` | کپی مالکیت از یک فایل |
| `--from=…` | فقط اگر مالک فعلی مطابقت دارد تغییر بده |

> [!danger] `chown -R` روی `/` یا روی `~` سیستم را می‌شکند
> `sudo chown -R alice:alice ~` روی homeی که mountها، helperهای setuid یا `/home/alice/.ssh` دارد، مالکیتی را «درست می‌کند» که `ssh` لازم دارد محدود بماند — و `chown -R` روی `/` (یا `/*`) باعث می‌شود `sudo`، `passwd` و `ssh` از کار بیفتند، چون امنیتشان به `root:root` و setuid بودن بستگی دارد. اگر یک `chown` بازگشتی قبلاً اجرا شده، تعمیر `dpkg --verify` است (و نصب مجدد بسته‌های متأثر)، نه یک `chown` معکوس.
> `chown` همچنین بیت‌های setuid/setgid را روی یک اجرایی **پاک می‌کند** (یک قاعدهٔ امنیتی kernel) — به همین دلیل یک باینری `sudo` کپی‌شده و دوباره صاحب‌گیری‌شده باید با `chmod u+s` دوباره درست شود، یا بهتر، نصب مجدد.

> [!info] فقط root می‌تواند یک فایل را به دیگری بدهد
> یک کاربر عادی می‌تواند یک فایل را به **خودش** `chown` کند (و فقط گروه را به یکی از گروه‌های خودش تغییر دهد). دادن فایل به کاربر *دیگر* به root نیاز دارد، و هیچ راهی برای یک کاربر عادی نیست که مالکیت فایلی را که نمی‌تواند بخواند بگیرد. همین عدم تقارن — «همیشه می‌توانید سخت‌تر کنید، فقط root می‌تواند شل کند» — نکتهٔ کل مدل است.

> [!tip] `chown` + `chmod` با هم، ترتیب امن
> ۱. `chown -R user:group path` (اول مالکیت)
> ۲. `chmod -R` **دایرکتوری‌ها** و **فایل‌ها** جداگانه (جفت `find -type d` / `-type f` بالا)
> ۳. `chmod g+s` / `o+t` هر جا لازم است (بخش بعد)
> انجام `chmod` اول و `chown` دوم بی‌صدا setuid/setgid را روی اجرایی‌هایی که همین حالا آماده کردید **ریست می‌کند**.

## ۵. مجوزهای پیش‌فرض و `umask`

یک فایل جدید با مجوزهایی که می‌خواهید متولد نمی‌شود — با **mode & ~umask** متولد می‌شود.

| پایه | پیش‌فرض برای |
| ---- | ----------- |
| `666` | **فایل‌های** جدید (`touch`، redirection `>`، بیشتر ویرایشگرها) |
| `777` | **دایرکتوری‌های** جدید (`mkdir` — به `x` برای قابل‌استفاده‌بودن نیاز دارند) |

```text
$ umask
0022                ← the typical value
$ umask -S
u=rwx,g=rx,o=rx     ← what is REMOVED from the base

file:      666 & ~022 = 644   (rw-r--r--)
directory: 777 & ~022 = 755   (rwxr-xr-x)
```

| umask | فایل‌ها | دایرکتوری‌ها | استفاده |
| ----- | ----- | ----------- | --- |
| `022` | `644` | `755` | پیش‌فرض: خواندنی برای همه |
| `027` | `640` | `750` | خواندنی برای گروه، پنهان از دیگران |
| `077` | `600` | `700` | **خصوصی** — اسرار، ماشین شخصی |
| `002` | `664` | `775` | یک دایرکتوری گروه مشترک (قابل نوشتن برای گروه) |

```bash
umask 027                                 # for this shell
echo 'umask 027' >> ~/.profile            # for this user, permanently
sudo sed -i 's/^UMASK.*/UMASK 027/' /etc/login.defs   # for every new user on the box
```

> [!warning] `umask` روی `chmod` اعمال نمی‌شود
> `umask` فقط mode *ساخت* را فیلتر می‌کند. یک `chmod 777` با هیچ چیزی ماسک نمی‌شود. و فایلی که با `cp -p`/`cp -a` کپی شده mode **اصلی** خود را نگه می‌دارد — این کل نکتهٔ فصل ۰۷ است.

> [!info] `setgid` روی یک دایرکتوری راهی است که تیم‌ها فایل‌ها را به اشتراک می‌گذارند
> در یک پوشهٔ مشترک (`/srv/team`)، هر فایلی که یک عضو می‌سازد **گروه اصلی خودش** را می‌گیرد، پس هم‌تیمی‌ها حتی با `775` نمی‌توانند در آن بنویسند. یک بار درستش کنید:
> ```bash
> sudo chgrp team /srv/team
> sudo chmod 2775 /srv/team          # 2 = setgid on the directory
> sudo chmod g+s /srv/team           # same thing, symbolic
> ```
> حالا هر فایل جدیدی داخلش **گروه دایرکتوری** (`team`) را به ارث می‌برد به‌جای گروه سازنده‌اش، و زیردایرکتوری‌های جدید هم بیت را به ارث می‌برند. این مفیدترین ترفند مجوز برای پوشه‌های پروژهٔ مشترک است.

## ۶. بیت‌های ویژه — رقم چهارم

```text
   4 7 5 5
   │ └┬┘└┬┘└┬┘
   │  │  │  └ other
   │  │  └─── group
   │  └────── user
   └───────── SPECIAL: 4=setuid 2=setgid 1=sticky       (add them: 4+2+1 = 7)
```

| Octal | باینری | نام | روی یک فایل | روی یک دایرکتوری | `ls -l` نشان می‌دهد |
| ----- | ------ | ---- | --------- | -------------- | ------------- |
| `0777` | — | *(هیچ)* | عادی | عادی | `-rwxrwxrwx` |
| `1777` | `001` | **sticky** | روی فایل‌ها نادیده گرفته می‌شود (تاریخی) | فقط **صاحب یک ورودی** (یا root) می‌تواند آن را حذف/تغییر نام دهد | `drwxrwxrwxT` / `…rwt` |
| `2777` | `010` | **setgid** | با **گروه** فایل اجرا می‌شود | ورودی‌های جدید **گروه دایرکتوری** را به ارث می‌برند | `-rwxrwsrwx` / `…s` در group |
| `4777` | `100` | **setuid** | با **صاحب** فایل اجرا می‌شود (معمولاً root) | نادیده گرفته می‌شود | `-rwsrwxrwx` / `…s` در user |
| `6777` | `110` | setuid+setgid | هر دو | ارث‌بری setgid | `-rwsrwsrwx` |

با یک فایل واقعی راستی‌آزمایی شد:

```text
$ for m in 4755 1777 2777 6777; do chmod $m f; stat -c '%a %A' f; done
4755 -rwsr-xr-x
1777 -rwxrwxrwt
2777 -rwxrwsrwx
6777 -rwsrwsrwx
```

> [!quote] `s` و `t` در `ls -l`
> - `s` در موقعیت **user** = **setuid**: `-rwsr-xr-x /usr/bin/passwd`. برنامه به‌عنوان **صاحبش** (root) اجرا می‌شود، و همین است که یک کاربر عادی می‌تواند `/etc/shadow` را به‌روز کند — که نمی‌تواند مستقیم در آن بنویسد.
> - `s` در موقعیت **group** = **setgid**: روی یک اجرایی با گروه فایل اجرا می‌شود؛ روی یک **دایرکتوری** همان بیت ارث‌بری بالا است.
> - `t` در موقعیت **other** = **sticky**: `drwxrwxrwt /tmp`.
> - `S` یا `T` **بزرگ** یعنی بیت ویژه تنظیم است **اما `x` متناظر نیست** (`-rwSr--r--`) — معمولاً یک باگ، چون بیت ویژه بدون execute بی‌فایده است.

### مثال‌های حل‌شده برای هر بیت ویژه

> [!example] `1777` — بیت sticky (`/tmp`)
> ```bash
> ls -ld /tmp
> # drwxrwxrwt 14 root root 4096 Nov 27 13:00 /tmp
> #            ^ t = sticky
> ```
> `/tmp` عمداً قابل نوشتن برای همه است (هر برنامه باید بتواند آن‌جا بنویسد)، پس **بدون** بیت sticky هر کاربری می‌توانست فایل هر کاربر دیگری را حذف کند. با `t`، فقط صاحب فایل (یا root) می‌تواند `rm`ش کند. به همین دلیل `rm -rf /tmp/alice/work` از حساب bob با *Operation not permitted* شکست می‌خورد حتی با اینکه دایرکتوری `777` است.
> ```bash
> sudo chmod 1777 /srv/dropbox      # a shared drop folder, same rule
> sudo chmod +t /srv/dropbox        # symbolic form
> sudo find / -xdev -type d -perm -1000 -ls 2>/dev/null   # audit: which dirs are sticky
> ```

> [!example] `2777` — setgid روی یک دایرکتوری (ارث‌بری گروه)
> ```bash
> sudo mkdir /srv/team && sudo chgrp devs /srv/team && sudo chmod 2777 /srv/team
> # as alice (primary group alice) inside /srv/team:
> touch alice.txt
> stat -c '%a %U:%G %n' /srv/team/alice.txt
> # 664 alice:devs /srv/team/alice.txt      ← group is devs, NOT alice
> ```
> بدون آن `2`، فایل `alice:alice` می‌شد و هیچ توسعه‌دهندهٔ دیگری نمی‌توانست در آن بنویسد.

> [!example] `4777` — setuid (`/usr/bin/passwd`)
> ```bash
> ls -l /usr/bin/passwd /usr/bin/sudo
> # -rwsr-xr-x 1 root root 63736 … /usr/bin/passwd
> # -rwsr-xr-x 1 root root 232416 … /usr/bin/sudo
> ```
> `passwd` **به‌عنوان root** اجرا می‌شود حتی وقتی یک کاربر عادی راهش می‌اندازد — تنها دلیل اینکه می‌تواند `/etc/shadow` را بنویسد (mode `640 root:shadow`). خود برنامه بعد از آن رد می‌کند که گذرواژهٔ کسی جز خودتان را تغییر دهید. هر باینری setuid-root یک مسیر بالقوه برای privilege escalation است، پس auditing روتین است:
> ```bash
> sudo find / -xdev -type f -perm -4000 -ls 2>/dev/null
> ```
> روی یک Ubuntu تازه انتظار فقط مجموعهٔ استاندارد را داشته باشید: `passwd`، `sudo`، `su`، `mount`، `umount`، `chsh`، `chfn`، `gpasswd`، `newgrp`، `pkexec`. **هر چیز دیگری یک یافته است.**

> [!danger] `s` روی یک shell script هیچ کاری نمی‌کند — و `sudo` یک فایل setuid نیست
> - kernel setuid/setgid را روی **scriptها** (`#!/bin/bash`) نادیده می‌گیرد، چون root ورودی مفسری را اجرا می‌کرد که مهاجم می‌تواند بنویسدش. `chmod 4755 script.sh` به‌عنوان **شما** اجرا می‌شود. اگر scriptی باید به‌عنوان root اجرا شود، از `sudo` برای یک دستور مشخص، یک سرویس systemd با `User=`، یا یک wrapper کامپایل‌شده استفاده کنید.
> - `/usr/bin/sudo` **هست** setuid root، اما **سیاست واقعی sudo همان `/etc/sudoers` است**. پس «یک admin کاربری را به `%sudo` اضافه کرد» و «کسی بیت setuid را روی `sudo` بازگرداند» دو تعمیر متفاوت برای دو شکست متفاوت هستند. همین شکل دربارهٔ `docker` هم صادق است (فصل ۲۳): عضویت در گروه `docker` عملاً root است، بدون اینکه هیچ بیت setuidی در کار باشد.

> [!warning] کپی کردن یا تغییر مالکیت بیت‌های ویژه را پاک می‌کند
> `cp` (بدون `-p`/`-a`) و `chown` هر دو setuid/setgid را می‌چکانند. یک «backup و restore» از `/usr/bin/sudo` با `cp` یک `sudo` به شما می‌دهد که دیگر escalate نمی‌کند — و یک admin که نمی‌تواند root شود تا درستش کند. از `cp -a`، `cp -p`، `tar -p` (فصل ۲۰) استفاده کنید، و با `stat -c '%a %A'` بررسی کنید.

## ۷. `stat` — حقیقت زمینی

`ls -l` یک نمای راحتی است؛ `stat` اعداد پشت آن را چاپ می‌کند، از جمله آن‌هایی که `ls` پنهان می‌کند.

```text
$ stat deploy.sh
  File: deploy.sh
  Size: 512           Blocks: 8          IO Block: 4096   regular file
Device: 801h/2049d  Inode: 1234567     Links: 1
Access: (0755/-rwxr-xr-x)  Uid: ( 1001/   alice)   Gid: ( 1002/    devs)
Access: 2026-11-27 13:09:12.000000000 +0330
Modify: 2026-11-27 13:09:12.000000000 +0330
Change: 2026-11-27 13:09:12.000000000 +0330
 Birth: 2026-11-27 12:58:44.000000000 +0330
```

| فیلد | معنی |
| ----- | ------- |
| `Access: (0755/-rwxr-xr-x)` | **mode octal** — دقیقاً همان که `chmod` می‌گیرد |
| `Uid` / `Gid` | owner/group هم **عددی** و هم نام‌دار |
| `Inode`، `Links` | هویت و شمارندهٔ hard link (فصل ۰۵) |
| `Access` / `Modify` / `Change` | atime / **mtime** / **ctime** (تغییر metadata، مثلاً chmod/chown) |
| `Birth` | زمان ساخت (اگر فایل‌سیستم پشتیبانی کند) |
| `Device` | فایل‌سیستم (و اینکه آیا یک mount است) |

| Flag | خروجی |
| ---- | ------ |
| `-c '%a %A %U:%G %s %n'` | یک تک‌خطی سفارشی (همان که باید حفظ کنید) |
| `-c '%a %n' *` | فقط modeهای octal — عالی برای مقایسه |
| `--printf='%a\t%n\n'` | مثل `-c` ولی `\t`، `\n` را تفسیر می‌کند |
| `-f` | آمار **فایل‌سیستم** (`%T` = نوع fs) به‌جای فایل |
| `-L` | دنبال کردن symlink (آمار هدف) |
| `-t` | فشرده: یک خط، مثل اعداد `ls -l` |

> [!tip] سه دستورالعمل `stat` برای debugging مجوز
> ```bash
> # 1. the mode of everything in a directory, one per line
> stat -c '%a %U:%G %n' /var/www/site/*
>
> # 2. "which of these has the wrong bits?" — the odd ones stand out
> stat -c '%a %n' * | sort | uniq -c
>
> # 3. what changed? ctime moves on every chmod/chown, mtime only on content
> stat -c 'mtime=%y ctime=%z' appsettings.json
> ```
> اگر `ctime` از `mtime` تازه‌تر است، کسی **مجوزها یا مالکیت** را بدون دست‌زدن به محتوا تغییر داده — سریع‌ترین راه دیدن اینکه یک script مربوط به deployment چه کرده است.

## ۸. کنار هم: یک بازرسی مجوز

```bash
# 1. world-writable files outside /proc, /sys and /tmp
sudo find / -xdev -path /proc -prune -o -path /sys -prune -o \
     -type f -perm -o+w -ls 2>/dev/null

# 2. every setuid / setgid binary
sudo find / -xdev -type f \( -perm -4000 -o -perm -2000 \) -ls 2>/dev/null

# 3. sticky directories (should be /tmp, /var/tmp, /dev/shm, /run/lock …)
sudo find / -xdev -type d -perm -1000 -ls 2>/dev/null

# 4. files owned by a user who no longer exists (numeric uid shown)
sudo find / -xdev -nouser -ls 2>/dev/null | head

# 5. SSH material, in one look
stat -c '%a %U:%G %n' ~/.ssh ~/.ssh/id_* 2>/dev/null
# 700 parham:parham …/.ssh
# 600 parham:parham …/.ssh/id_ed25519
```

| یافته | چرا مهم است | رفع |
| ------- | -------------- | --- |
| یک فایل `777` | هر کسی می‌تواند بازنویسی‌اش کند (و اگر سرویسی با root می‌خواندش → root) | `chown` + `644`/`640` |
| یک باینری setuid غیرمنتظره | privilege escalation | `chmod u-s`، سپس بررسی |
| یک دایرکتوری setgid که خودتان نساخته‌اید | فایل‌ها به یک گروه نشت می‌کنند | `chmod g-s` |
| فایل‌های `-nouser` | دادهٔ جامانده از یک حساب حذف‌شده (فصل ۲۴) | آرشیو، سپس حذف |
| `~/.ssh` که `700`/`600` نیست | `ssh` کلیدها را رد می‌کند؛ یا کلید برای دیگران خواندنی است | `chmod` |

## ۹. آپلود از ویندوز به Linux — WinSCP (و اینکه با مجوزها چه می‌کند)

**WinSCP** رابط گرافیکی استاندارد ویندوز برای **SFTP** (روی همان SSHای که از قبل دارید — بدون پورت اضافه، فصل ۰۹/۱۰) و **SCP** است:

```text
1. New Session → File protocol: SFTP        (SCP only for ancient servers)
                Host name: 203.0.113.12     Port: 22
                User name: deploy
                Password: …    or    Advanced → SSH → Authentication → key file (.ppk)
2. Save the session, then Login.
3. Drag files between the two panes (left = Windows, right = Linux).
```

| رفتار WinSCP | نتیجه روی Linux | چه کنیم |
| ---------------- | -------------------- | ---------- |
| آپلودها به‌عنوان **کاربر login شما** می‌نشینند | `deploy:deploy`، نه `www-data:www-data` | `sudo chown -R www-data:www-data /var/www/site` بعد از آپلود |
| mode از **umask سرور** پیروی می‌کند (معمولاً `644`/`755`) | یک `.sh` کپی‌شده **اجرایی نیست** | `chmod +x script.sh` |
| **پایان خط‌های ویندوز نگه داشته می‌شوند** | `bad interpreter: /bin/bash^M` (فصل ۱۷) | WinSCP → *Options → Preferences → Transfer → Text mode*: برای `*.sh` مقدار `LF` بگذارید؛ یا یک بار `dos2unix` |
| **BOM** ممکن است توسط Notepad نوشته شود | خط اول خراب | ذخیره به‌صورت UTF-8 **بدون** BOM |
| یک فایل با پسوند `.exe` فقط بایت است | بی‌خطر، اما اجرا نمی‌شود | از build مربوط به Linux استفاده کنید |
| **Synchronize / Keep remote directory up to date** | فایل‌های دور را که محلی وجود ندارند حذف می‌کند | dry-run با `--` / اول *Preview* (همان `rsync --delete` §۵، فصل ۰۷) |
| **ترمینال** (Ctrl+T / `PuTTY`) | یک shell واقعی، بدون نیاز به SFTP | خوب برای `chmod`/`chown` بلافاصله بعد از آپلود |

> [!tip] مجوزها را نگه دارید، نه فقط بایت‌ها
> *Transfer settings → **Permissions*** در WinSCP اجازه می‌دهد یک mode عددی (`644`) را اجبار کنید یا بگذارید سرور تصمیم بگیرد. الگوی حرفه‌ای هیچ‌کدام نیست: با پیش‌فرض آپلود کنید، سپس جفت `find -type d -exec chmod 755` / `find -type f -exec chmod 644` را از §۳ در ترمینال خود WinSCP اعمال کنید. این idempotent است و دقیقاً با مثال web root می‌خواند.
> اگر سرور فقط login **root** را برای SFTP اجازه می‌دهد (رایج روی ایمیج‌های VPS قدیمی)، ترجیح دهید: SSH به‌عنوان کاربر عادی با یک کلید، و `sudo` در ترمینال — به‌جای `PermitRootLogin yes` (فصل ۰۹).

> [!info] ابزارهای انتقال دیگر، و کی از WinSCP بهترند
> | ابزار | دستور | بهترین برای |
> | ---- | ------- | -------- |
> | `scp` | `scp -r site/ deploy@host:/var/www/` | کپی‌های تک‌شات؛ ساده، همه‌جا |
> | `sftp` (CLI) | `sftp deploy@host` سپس `put -r site/` | تعاملی، بدون GUI |
> | `rsync` | `rsync -aHAX site/ deploy@host:/var/www/site/` | درخت‌های بزرگ، از سرگیری، `--delete` (فصل ۰۷) |
> | **WinSCP** | GUI روی SFTP | اولین اتصال، گشتن، ویرایش یک config روی سرور |
> | VS Code Remote-SSH | *Remote-SSH: Connect to Host…* | ویرایش درجای فایل‌ها با IntelliSense کامل |
> هر ابزاری که باشد: `scp`/`sftp`/WinSCP به‌طور پیش‌فرض modeها را حفظ **نمی‌کنند** (`scp -p` می‌کند)، و `rsync -a` می‌کند.

> [!success] مرور
> ده کاراکتر، سه کلاس، چهار رقم. `r=4 w=2 x=1`؛ `644` فایل‌ها، `755` دایرکتوری‌ها، `600` اسرار؛ `X` برای `chmod` بازگشتی امن برای دایرکتوری‌ها. `chmod` تنظیم می‌کند، `chown` می‌بخشد (فقط root)، `stat -c '%a %A %U:%G %n'` حقیقت را می‌گوید، `umask` پیش‌فرض‌ها را تعیین می‌کند (`022` → 644/755). رقم چهارم: **`1`=sticky** (`/tmp`)، **`2`=setgid** (ارث‌بری گروه روی دایرکتوری‌ها)، **`4`=setuid** (به‌عنوان صاحب اجرا می‌شود — `passwd`، `sudo`) — و `s` روی یک *script* بی‌اثر است. WinSCP به‌عنوان کاربر SSH شما با umask سرور و پایان خط‌های ویندوز آپلود می‌کند، پس سه‌گانهٔ `chown`/`chmod`/`dos2unix` بعد از آپلود بخشی از workflow است.

---

**قبلی:** [[24 - Users and Groups in Linux]] · **فهرست:** [[00 - Index]] · **بعدی:** [[26 - Cheat Sheet and Gotchas]]

#linux/permissions/chmod
