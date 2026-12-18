---
title: درخت بسته - dpkg -L، apt-file، tree، pstree
lang: fa
dir: rtl
chapter: 8
section: فایل‌ها، آرشیوها و درخت
tags:
  - linux
  - dpkg
  - apt
  - dependencies
  - tree
created: 2026-11-27
---

> [!abstract] فصل ۰۸ — فایل‌ها، آرشیوها و درخت
> «package tree» یعنی سه درخت متفاوت، و یک admin به هر سه نیاز دارد:
> ۱. **درخت فایل** که یک بسته روی دیسک مالکش است — `dpkg -L`، `dpkg -S`، `apt-file list`؛
> ۲. **درخت وابستگی** — `apt-cache depends`، `apt-cache rdepends`، `apt-rdepends`؛
> ۳. **نقشه‌های واقعی tree** — `tree` برای دایرکتوری‌ها، `pstree` برای فرایندها.
> آخری همچنین همان راهی است که *می‌بینید* `stat` روی این ماشین از `coreutils` می‌آید، یا چرا حذف `apt` نیمی از سیستم را با خود می‌برد.

# ۰۸ — package tree

## ۱. درخت فایل یک بسته

```bash
dpkg -L coreutils                       # every path the installed package owns
dpkg -L apt | head -12
# /.
# /usr
# /usr/bin
# /usr/bin/apt
# /usr/bin/apt-cache
# ...
dpkg -S /usr/bin/stat                   # which package owns a path?
# coreutils: /usr/bin/stat
dpkg -S /usr/bin/stat /bin/ls           # several paths at once
dpkg -l | grep -c '^ii'                 # how many packages are installed
```

| کار | دستور | منبع |
| ---- | ------- | ------ |
| فهرست فایل‌های یک بستهٔ **نصب‌شده** | `dpkg -L pkg` | `~var/lib/dpkg/info/pkg.list` |
| یافتن مالک یک فایل | `dpkg -S /path` | index مربوط به `info/*.list` |
| فهرست فایل‌های یک **`.deb` نصب‌نشده** | `dpkg -c ./pkg.deb` | آرشیو را می‌خواند |
| فهرست فایل‌های یک بستهٔ **نصب‌نشده / دور** | `apt-file list pkg` | index دانلودشدهٔ Contents |
| یافتن بسته‌ای که یک فایل را **ارسال می‌کند** | `apt-file search bin/foo` | index مربوط به Contents |
| اندازهٔ اشغال‌شده توسط بسته | `dpkg-query -W -f='${Installed-Size}\t${Package}\n' pkg` | فایل `status` |

> [!example] خروجی واقعی — `stat` از کجا می‌آید؟
> ```text
> $ dpkg -S /usr/bin/stat
> coreutils: /usr/bin/stat
> ```
> `coreutils` همان بستهٔ واحدی است که `ls`، `cp`، `mv`، `rm`، `stat`، `wc`، `head`، `tail`، `tr`، `sort`، `cut`… را فراهم می‌کند. به همین دلیل رفتار هر دستور در این پوشه روی هر سیستم GNU یکسان است: **یک بسته، یک مجموعه باینری**.

> [!info] `apt-file` به‌طور پیش‌فرض نصب نیست
> ```bash
> sudo apt install apt-file && sudo apt-file update
> apt-file search bin/pstree        # psmisc: /usr/bin/pstree
> apt-file list psmisc | head
> ```
> اولین `apt-file update` حدود ۱۰۰ مگابایت فایل index (فهرست‌های `Contents`) را در `/var/cache/apt/apt-file/` دانلود می‌کند، و با هر `apt update` تازه می‌شوند. روی یک VPS کوچک بعد از استفاده دوباره حذفش کنید — بخش بهداشت دیسک در [[23 - apt - Advanced Package Tool and Disk Hygiene]] را ببینید.

## ۲. درخت وابستگی

`apt` یک **گراف** نگه می‌دارد، نه یک فهرست: `apt` به `libapt-pkg` وابسته است، که به `libc6` وابسته است، که…، و صدها بسته *به‌طور معکوس* به `apt` وابسته‌اند.

```bash
apt-cache depends apt                  # what apt needs (direct children)
apt-cache depends --recurse --no-recommends --no-suggests apt | wc -l   # the whole closure
apt-cache rdepends --installed apt     # who needs apt (reverse)
apt-cache rdepends --installed --installed ssh | head
apt install -s --autoremove <pkg>      # simulate: what would come and go
```

> [!example] خروجی واقعی — دو جهت
> ```text
> $ apt-cache depends apt
> apt
>   Depends: base-passwd
>   Depends: adduser
>   Depends: gpgv
>   Depends: libapt-pkg6.0t64
>   Depends: ubuntu-keyring
>   Depends: libc6
>   ...
>
> $ apt-cache rdepends --installed apt
> apt
> Reverse Depends:
>   apt-utils
>   ubuntu-minimal
>   python3-apt
> ```

| رابطه | معنی | چه کسی استفاده می‌کند |
| -------- | ------- | ------- |
| **Depends** | بدون آن بسته شکسته است | `apt` همیشه این‌ها را نصب می‌کند |
| **Pre-Depends** | باید **قبل از unpack** پیکربندی شود | خود `dpkg` |
| **Recommends** | به‌طور پیش‌فرض نصب می‌شود، با `--no-install-recommends` قابل حذف | چرا یک ابزار «کوچک» ۴۰ بسته می‌کشد |
| **Suggests** | هرگز به‌طور خودکار نصب نمی‌شود | مستندات |
| **Conflicts / Breaks** | نمی‌توانند هم‌زمان باشند | چرا `apt` برای نصب چیزی چیز دیگری را حذف می‌کند |
| **Provides** | یک نام مجازی (`mail-transport-agent`) را تأمین می‌کند | metapackageها |

> [!warning] درخت توضیح‌دهندهٔ تورم بسته‌هاست
> `apt install foo` روی Ubuntu **`Depends`** را **و** **`Recommends`** را می‌کشد. برای یک کانتینر لاغر یا یک VPS ۱ گیگابایتی، یک flag کل درخت را عوض می‌کند:
> ```bash
> sudo apt install --no-install-recommends -y nginx      # tens of MB instead of hundreds
> sudo apt install -s --no-install-recommends foo        # dry run: see the tree first
> ```
> `apt-rdepends` (از بستهٔ `apt-rdepends`) کل درخت بازگشتی را یک‌جا چاپ می‌کند — مفید برای «دقیقاً چه چیزی را دارم با خود می‌کشم».

## ۳. treeهای واقعی: `tree` و `pstree`

### `tree` — درخت دایرکتوری

```bash
sudo apt install tree
tree -L 2 /etc/nginx
tree -d -L 2 .            # directories only
tree -a -L 1              # include dotfiles
tree -h --du -L 1 /var    # human sizes
tree -P '*.go' --prune -L 3 .   # only *.go, prune empty branches
```

```text
$ tree -L 2 project
project
├── cmd
│   └── api
├── go.mod
├── internal
│   ├── config
│   └── store
└── README.md

4 directories, 2 files
```

| گزینه | معنی |
| ------ | ------- |
| `-L n` | عمق |
| `-d` | فقط دایرکتوری‌ها |
| `-a` | نمایش ورودی‌های مخفی |
| `-P pattern` / `-I pattern` | شامل کردن / حذف نام‌ها |
| `--prune` | حذف شاخه‌هایی که پس از `-P` خالی شدند |
| `-h`، `--du` | اندازه‌های خوانا برای انسان، اندازهٔ تراکمی |
| `-f` | چاپ مسیرهای کامل (سازگار با pipe) |

> [!tip] `tree` روی ماشینی که نمی‌توانید چیزی نصب کنید
> `find . -maxdepth 3 | sort` یک فهرست مسیر تخت و مرتب تولید می‌کند که فوراً grep‌شدنی است، و همه‌جا حاضر است — `tree` راحتی است، `find` تضمین ([[14 - find - Searching and Acting on Files]]).

### `pstree` — درخت فرایندها

```bash
pstree                              # the whole forest, compacted
pstree -p | head                    # with PIDs
pstree -u 1234                      # show users owning each process
pstree -aps 1234                    # parents + args of one process (from `ps`/`pgrep`)
pgrep -a nginx && pstree -p $(pgrep -o nginx)
```

```text
$ pstree -p | head -6
systemd(1)─┬─cron(612)───cron(1213)
           ├─dbus-daemon(589)
           ├─sshd(700)───sshd(1450)───bash(1452)───pstree(1500)
           └─systemd-journal(398)
```

> [!info] چرا درخت فرایندها یک درس *مجوزها* است
> `pstree -u` نشان می‌دهد `sshd` به‌عنوان root اجرا می‌شود اما shell زیر آن به‌عنوان **شما** اجرا می‌شود: هر fork می‌تواند دسترسی‌ها را رها کند (`setuid`)، که دقیقاً مکانیزم پشت `sudo`، `su` و بیت setuid در [[25 - Linux Permissions - chmod, chown, stat and Special Bits]] است. یک درخت فرایند زنجیره‌ای از *چه‌کسی چه‌کاری می‌تواند بکند* است.

## ۴. کنار هم گذاشتن همه‌چیز

> [!example] از یک باینری مشکوک به بسته‌اش، و از یک بسته به اثرش
> ```bash
> which nginx                         # /usr/sbin/nginx
> dpkg -S /usr/sbin/nginx             # nginx-core: /usr/sbin/nginx
> dpkg -L nginx-core | head           # what else it shipped
> apt-cache depends nginx-core        # what it needs
> apt-cache rdepends --installed nginx-core   # what would break if you removed it
> ```

| باید بدانم… | دستور |
| --------------- | ------- |
| کدام بسته این فایل را به من داد | `dpkg -S /path` |
| این بسته چه چیزی روی دیسک گذاشت | `dpkg -L pkg` |
| این بسته به چه چیزی نیاز دارد | `apt-cache depends pkg` |
| چه کسی به این بسته نیاز دارد | `apt-cache rdepends --installed pkg` |
| یک نصب *واقعاً* چه می‌کند | `apt install -s pkg` (و `--no-install-recommends`) |
| شکل یک دایرکتوری | `tree` / `find` |
| شکل درخت فرایندها | `pstree -p` |

> [!success] مرور
> سه درخت: **فایل‌ها** (`dpkg -L` / `dpkg -S`، `apt-file` برای نصب‌نشده‌ها)، **وابستگی‌ها** (`apt-cache depends` / `rdepends`، `Depends` در برابر `Recommends`)، و **نقشه‌ها** (`tree`، `pstree`). دو تای اول پایگاه‌دادهٔ `apt` هستند و سومی چشم؛ با هم به «این از کجا آمد» و «اگر حذفش کنم چه چیزی می‌شکند» پاسخ می‌دهند.

---

**قبلی:** [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Who Cannot Log In on Linux]]

#linux/packages/tree
