---
title: کاربران و گروه‌ها در Linux
lang: fa
dir: rtl
chapter: 24
section: هویت‌ها
tags:
  - linux
  - users
  - groups
  - useradd
  - pam
created: 2026-11-27
---

> [!abstract] فصل ۲۴ — هویت‌ها
> Linux مجوز را به یک **نام** نمی‌دهد — به یک **عدد** می‌دهد (uid + gid + فهرست گروه‌های تکمیلی). هر کاربر دقیقاً **یک گروه اصلی** دارد (`-g`) و هر تعداد **گروه تکمیلی** (`-G`)، و `/etc/group` فایلی است که نام‌ها را به آن اعداد نگاشت می‌کند. این فصل هر چهار فایل (`passwd`، `shadow`، `group`، `gshadow`) را می‌خواند، flagهای `useradd`/`usermod` را یکی‌یکی می‌سازد (`-g`، `-G`، `-aG`)، و نشان می‌دهد چرا `-a` همان flagی است که نبودش یک sudoer را نابود می‌کند.

# ۲۴ — users و groups

## ۱. چهار فایل

```text
$ getent passwd alice
alice:x:1001:1001:Alice A:/home/alice:/bin/bash
  │   │ │    │    │        │          └ 7. shell (chapter 09: nologin = no login)
  │   │ │    │    │        └ 6. home directory
  │   │ │    │    └ 5. GECOS (full name, room, phone — free text)
  │   │ │    └ 4. primary GID  ← the group new files get
  │   │ └ 3. UID              ← 1000+ humans, <1000 system accounts
  │   └ 2. password placeholder (the real hash lives in /etc/shadow)
  └ 1. login name
```

| فایل | شامل | خواندنی توسط | قالب |
| ---- | -------- | ----------- | ------ |
| `/etc/passwd` | کاربران: نام، uid، gid، home، shell | همه | ۷ فیلد `:` |
| `/etc/shadow` | **hash** گذرواژه، aging/expiry | **فقط root** | ۹ فیلد `:` |
| `/etc/group` | گروه‌ها: نام، gid، **فهرست اعضا** | همه | ۴ فیلد `:` |
| `/etc/gshadow` | گذرواژه‌های گروه + adminهای گروه | فقط root | ۴ فیلد `:` |
| `/etc/login.defs`، `/etc/default/useradd` | **پیش‌فرض‌هایی** که کاربران جدید می‌گیرند | همه | `key value` |

```text
$ getent group sudo
sudo:x:27:parham,deploy
     │ │ │  └ 4. supplementary members (comma-separated, NO spaces)
     │ │ └ 3. GID
     │ └ 2. group password placeholder
     └ 1. group name
```

> [!info] گروه اصلی در `/etc/group` *نیست*
> گروه **اصلی** یک کاربر فیلد ۴ از `/etc/passwd` است (`1001` = gid). فقط اگر کاربران دیگری به آن اضافه شده باشند در `/etc/group` ظاهر می‌شود. `id alice` آن را به‌صورت `gid=1001(alice)` نشان می‌دهد، و `id -gn alice` *نام* را چاپ می‌کند. «alice را به گروه `devs` اضافه کن» (`-G`) و «`devs` را گروه اصلی alice کن» (`-g`) دو عملیات کاملاً متفاوت هستند.

## ۲. `useradd` — پارامترها

```bash
sudo useradd -m -s /bin/bash -c "Alice A" alice      # the sane human account
sudo passwd alice                                    # ← without this the account is locked (chapter 09)
```

| Flag | معنی | پیش‌فرض اگر حذف شود |
| ---- | ------- | ------------------ |
| `-m` (`--create-home`) | ساخت `/home/alice` از `/etc/skel` | **بدون home** روی `useradd` (Debian) — `adduser` می‌سازد |
| `-s shell` | shell ورود | `/bin/sh` (از `/etc/default/useradd`) |
| `-c comment` | GECOS / نام کامل | خالی |
| `-g group` | گروه **اصلی** (نام یا gid) | یک گروه جدید هم‌نام با کاربر، یا `users` (config در Debian) |
| `-G g1,g2` | گروه‌های **تکمیلی** (جدا با کاما، بدون فاصله) | هیچ |
| `-d dir` | مسیر دایرکتوری home | `/home/<user>` |
| `-u uid` | یک UID مشخص | بعدی آزاد ≥ ۱۰۰۰ |
| `-e YYYY-MM-DD` | تاریخ **expiry** حساب | هرگز |
| `-r` | حساب **سیستمی** (uid < ۱۰۰۰، بدون aging) | — |
| `-M` | دایرکتوری home نساز | — |
| `-k dir` | دایرکتوری skeleton | `/etc/skel` |
| `-N` | گروهی هم‌نام نساز | — |

```bash
# a service account (chapter 09: it can never log in)
sudo useradd -r -s /usr/sbin/nologin -d /var/lib/myapp -M myapp
sudo chown -R myapp:myapp /var/lib/myapp

# a human, with a primary group of their own and an extra group
sudo groupadd devs
sudo useradd -m -s /bin/bash -g alice -G devs,docker alice
id alice
# uid=1001(alice) gid=1001(alice) groups=1001(alice),27(sudo),999(docker),1002(devs)
```

> [!warning] `useradd` در برابر `adduser`
> `useradd` ابزار **سطح پایین** است: فایل‌ها را می‌نویسد و تمام — بدون home (مگر `-m`)، بدون پرسش گذرواژه، بدون بررسی عقلانی. `adduser` (Debian/Ubuntu) یک **wrapper** تعاملی دور آن است که گذرواژه می‌پرسد، home می‌سازد، `/etc/skel` را کپی می‌کند، و یک گروه هم‌نام می‌سازد. روی RHEL/Fedora این wrapper وجود ندارد، پس scriptها باید به `useradd` بچسبند و صریح باشند.
> **`useradd` بدون `-m` به کاربری می‌دهد که `/home/alice` در فایل دارد و هیچ چیزی روی دیسک ندارد** — آن‌گاه login در `/` شروع می‌شود، هر ابزاری که در `$HOME` می‌نویسد شکست می‌خورد، و `ssh` ممکن است کلید را رد کند (`AuthorizedKeysFile` زیر یک home ناموجود).

## ۳. `usermod` — `-g`، `-G`، و `-aG` بدنام

```text
-g   set the PRIMARY group            (replaces field 4 of /etc/passwd)
-G   set the supplementary groups     (REPLACES the whole list!)
-aG  APPEND to the supplementary list (keeps what was there)
```

| دستور | اثر روی گروه‌های alice |
| ------- | ------------------------ |
| `usermod -g devs alice` | اصلی می‌شود `devs`؛ فهرست تکمیلی دست‌نخورده |
| `usermod -G devs alice` | فهرست تکمیلی **دقیقاً** `devs` می‌شود — `sudo` و `docker` **رفته‌اند** |
| `usermod -aG devs alice` | فهرست تکمیلی می‌شود `…,sudo,docker,devs` ✅ |
| `usermod -aG '' alice` | بدون تغییر (خالی نادیده گرفته می‌شود) |

```bash
sudo usermod -aG docker alice          # ✅ "add docker, keep everything else"
sudo usermod -G docker alice           # ⛔ "make docker the ONLY supplementary group"
sudo usermod -g devs alice             # change the primary group
sudo usermod -s /usr/sbin/nologin alice # change the shell
sudo usermod -L alice / -U alice       # lock / unlock the password
sudo usermod -d /srv/alice -m alice    # move the home directory
sudo usermod -e 2026-12-31 alice       # expiry date
```

> [!danger] فراموش‌کردن `-a` در `-aG` راه کلاسیک از دست دادن sudo است
> `sudo usermod -G docker deploy` روی کاربری که تنها گروه ممتازش `sudo` بود، فهرست را به `docker` بازنویسی می‌کند، و login بعدی **sudo ندارد** — روی یک VM ابری که آن کاربر *تنها* sudoer آن است، این یک lockout است (کنسول ارائه‌دهنده نقشهٔ نجات می‌شود). همیشه `-aG`، و بلافاصله بعدش: `id alice` یا `getent group sudo`.
> تغییر روی نشست‌های **جدید** اعمال می‌شود: shellهای موجود فهرست گروه قدیمی‌شان را نگه می‌دارند تا logout کنید — یا `newgrp docker` را در shell فعلی اجرا کنید.

> [!tip] `-aG` به یک راه‌اندازی مجدد نشست نیاز دارد تا معنا پیدا کند
> عضویت گروهی هنگام login در فرایند کپی می‌شود. `usermod -aG docker $USER` و بعد `docker ps` در *همان* ترمینال هنوز *permission denied* می‌گوید. یا یک نشست SSH جدید باز کنید، یا `newgrp docker` (که یک subshell با گروه جدید شروع می‌کند). به همین دلیل restart کردن یک سرویس با `systemctl` بعد از تغییر عضویت گروهی‌اش لازم است.

> [!info] `groupadd`، `groupdel`، `gpasswd`
> ```bash
> sudo groupadd devs                    # -g GID to choose the number, -r for a system group
> sudo gpasswd -a alice devs            # add ONE member (same result as -aG)
> sudo gpasswd -d alice devs            # remove one member
> sudo groupdel devs                    # delete (fails while it is someone's primary group)
> sudo gpasswd devs                     # set a group password (obsolete, avoid)
> ```
> `gpasswd -a/-d` ابزار جراحی است؛ `usermod -G` ابزار «کل فهرست را تنظیم کن» است. برای یک عضویت، `gpasswd` را ترجیح دهید.

## ۴. بازرسی اینکه کی هستید و چه کاری می‌توانید بکنید

```bash
id                        # uid=1001(parham) gid=1001(parham) groups=…,27(sudo),999(docker)
id -u / -g / -G / -Gn     # uid / primary gid / ALL group ids / ALL group names
groups                    # the same list, one line
getent passwd alice       # one user, from NSS (works with LDAP/AD too, unlike cat /etc/passwd)
getent group sudo         # one group + its members
getent group | cut -d: -f1 | sort     # every group name
sudo -l -U alice          # what alice may run with sudo
sudo -l                   # …and what YOU may run
who / w / last / lastlog  # who is logged in / who logged in / when each user last did
```

| ابزار | استفاده |
| ---- | --- |
| `id` / `groups` | هویت فعلی و فهرست کامل گروه‌هایش |
| `getent` | پرس‌وجو از **هر** منبع user/group (فایل‌ها، LDAP، sssd) — جایگزین درست برای `grep /etc/passwd` |
| `sudo -l -U user` | سیاست مؤثر sudo (شامل قواعد `%group`) |
| `lastlog` | «آیا این حساب هرگز استفاده شده؟» → اگر نه، حذفش کنید |
| `w` | نشست‌های فعال (و چه چیزی اجرا می‌کنند) |

> [!example] `sudo` هم یک گروه است — و با `%` بررسی می‌شود
> ```text
> $ sudo grep -R '^%' /etc/sudoers /etc/sudoers.d/ 2>/dev/null
> /etc/sudoers:%sudo   ALL=(ALL:ALL) ALL
> /etc/sudoers:%docker ALL=(ALL) NOPASSWD: ALL      # example of a group rule
> ```
> `%sudo` یعنی *«هر عضو گروه `sudo`»*. همین دلیل کل کارکردن `usermod -aG sudo alice` است — و چرا حذف `sudo` از فهرست (با یک `-G` لخت) حساب را از admin قفل می‌کند. قواعد sudo را همیشه با `sudo visudo` ویرایش کنید (syntax را قبل از ذخیره اعتبارسنجی می‌کند) یا یک فایل در `/etc/sudoers.d/` بیندازید.

## ۵. چرخهٔ کامل عمر، به‌شکل یک چک‌لیست

```bash
# ── create
sudo groupadd devs
sudo useradd -m -s /bin/bash -g devs -G sudo alice
sudo passwd alice                       # or: sudo chage -d 0 alice  → force a change at first login

# ── verify
id alice
getent group devs
sudo -l -U alice

# ── grant later
sudo usermod -aG docker alice           # ✅ append, never bare -G
sudo gpasswd -a alice devs

# ── revoke
sudo gpasswd -d alice devs
sudo usermod -G 'sudo' alice            # (careful: this REPLACES the list — check with id)

# ── disable without deleting
sudo usermod -L alice                   # lock the password
sudo usermod -e 1 alice                 # expire the account immediately
sudo passwd -S alice                    # L / P / NP

# ── delete
sudo userdel -r alice                   # -r removes the home and the mail spool
sudo groupdel devs
```

> [!danger] `userdel` بدون `-r` داده را جا می‌گذارد، و `useradd` بعدی همان uid را دوباره استفاده می‌کند
> home قدیمی روی دیسک می‌ماند **با مالکیتی از یک uid که حالا ممکن است متعلق به شخص دیگری باشد** — یک نشست داده‌ای بی‌صدا. `userdel -r` دایرکتوری `/home/alice` و mail spool را حذف می‌کند، اما *نه* فایل‌های جای دیگر (`/srv`، `/var/www`) — پیش از حذف پیدایشان کنید:
> ```bash
> sudo find / -xdev -uid 1001 -ls 2>/dev/null          # everything the uid owns (chapter 14)
> ```

> [!success] مرور
> مجوز به **اعداد** داده می‌شود: `uid`، `gid`، به‌علاوهٔ فهرست تکمیلی. `/etc/passwd` (۷ فیلد) و `/etc/group` (۴ فیلد) خواندنی هستند؛ `/etc/shadow` و `/etc/gshadow` فقط root. `-g` = اصلی، `-G` = کل فهرست تکمیلی، **`-aG` = append** (همان که تقریباً همیشه می‌خواهید). `id`، `getent` و `sudo -l -U` راه‌های راستی‌آزمایی هستند؛ `gpasswd -a/-d` راه دست‌زدن به یک عضویت؛ و `userdel -r` به‌علاوهٔ یک جاروی `find -uid` راه تمام‌کردن.

---

**قبلی:** [[23 - apt - Advanced Package Tool and Disk Hygiene]] · **فهرست:** [[00 - Index]] · **بعدی:** [[25 - Linux Permissions - chmod, chown, stat and Special Bits]]

#linux/users/groups
