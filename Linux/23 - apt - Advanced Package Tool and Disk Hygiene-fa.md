---
title: apt - Advanced Package Tool و بهداشت دیسک
lang: fa
dir: rtl
chapter: 23
section: تهیهٔ نرم‌افزار
tags:
  - linux
  - apt
  - sources.list
  - docker
  - disk
created: 2026-11-27
---

> [!abstract] فصل ۲۳ — تهیهٔ نرم‌افزار
> `apt` یک **کش + حل‌کننده + دانلودر** روی `dpkg` است. تقریباً هر پرسش «پیشرفته» دربارهٔ آن یکی از سه است: *بسته‌ها را از کجا می‌گیرد* (`/etc/apt/sources.list` و `sources.list.d/`)، *چرا دیسکم پر است* (`/var/lib/apt/lists` و `/var/cache/apt/archives`)، یا *کدام طعم Docker را نصب می‌کنم* (`docker-ce` در برابر `docker-ee` در برابر `docker.io`). این فصل هر سه را با اعداد اندازه‌گیری‌شده از یک ماشین واقعی ۸ گیگابایتی پاسخ می‌دهد.

# ۲۳ — `apt`، سه دایرکتوری، و Docker

## ۱. هر دستور واقعاً چه می‌کند

| دستور | انجام می‌دهد | اثر روی دیسک |
| ------- | ---- | ----------- |
| `apt update` | **indexهای بسته** (`Packages`، `InRelease`) را در `/var/lib/apt/lists/` دانلود می‌کند | بزرگ می‌شود؛ چیزی **نصب نمی‌کند** |
| `apt upgrade` | نسخه‌های تازه‌تر نصب‌شده‌ها را نصب می‌کند، **هرگز حذف نمی‌کند** | `.deb` را در `/var/cache/apt/archives/` دانلود می‌کند |
| `apt full-upgrade` | مثل upgrade، اما برای حل تعارض **ممکن است حذف کند** | — |
| `apt install pkg` | حل‌کننده + دانلود + `dpkg -i` | هر دو کش |
| `apt remove pkg` | حذف نصب، نگه داشتن config در `/etc` | — |
| `apt purge pkg` | حذف نصب **و** حذف config | — |
| `apt autoremove` | حذف بسته‌هایی که کسی دیگر لازم ندارد | فضا آزاد می‌کند |
| `apt clean` / `apt-get clean` | **حذف همهٔ `.deb`ها** در `archives/` | فضا آزاد می‌کند |
| `apt autoclean` | حذف فقط `.deb`هایی که دیگر قابل دانلود نیستند | فضا آزاد می‌کند، ایمن |
| `apt -f install` | تعمیر وابستگی‌های شکسته (فصل ۲۲) | — |
| `apt list --upgradable` | چه چیزی `upgrade` تغییر می‌دهد | — |
| `apt show pkg` / `apt-cache policy pkg` | metadata / **کدام مخزن و نسخه برنده است** | — |

```text
$ apt-cache policy nginx
nginx:
  Installed: 1.24.0-2ubuntu7.1
  Candidate: 1.24.0-2ubuntu7.1
  Version table:
 *** 1.24.0-2ubuntu7.1 500
        500 http://archive.ubuntu.com/ubuntu noble-updates/main amd64 Packages
        100 /var/lib/dpkg/status
```

> [!tip] `apt-cache policy` ابزار debugging برای «چرا نسخهٔ قدیمی را نصب می‌کند» است
> **candidate** (چیزی که `apt install` انتخاب می‌کند) و هر منبعی که بسته را ارائه می‌دهد را با یک **priority** چاپ می‌کند (`500` = مخزن عادی، `100` = فقط نصب‌شده، `1001` = pin‌شده/`Pin-Priority`). اگر یک مخزن vendor زیر مخزن توزیع پنهان شده، همین صفحه است که می‌گوید چرا — و `apt-mark hold` / یک `Pin-Priority` رفعش می‌کند.

## ۲. `sources.list` — بسته‌ها از کجا می‌آیند

چیدمان مدرن روی Ubuntu 24.04 **یک فایل برای هر منبع** در `/etc/apt/sources.list.d/` است، با قالب deb822 (همان قالبی که [[Docker/11 - Docker on Linux]] برای Docker تولید می‌کند):

```bash
# /etc/apt/sources.list.d/ubuntu.sources
Types: deb
URIs: http://archive.ubuntu.com/ubuntu/
Suites: noble noble-updates noble-backports
Components: main restricted universe multiverse
Signed-By: /usr/share/keyrings/ubuntu-archive-keyring.gpg

Types: deb
URIs: http://security.ubuntu.com/ubuntu/
Suites: noble-security
Components: main restricted universe multiverse
Signed-By: /usr/share/keyrings/ubuntu-archive-keyring.gpg
```

| فیلد | معنی | مقدار اشتباه → |
| ----- | ------- | ------------- |
| `Types:` | `deb` (باینری)، `deb-src` (سورس) | بدون بسته / دانلود درخت سورس |
| `URIs:` | URL پایهٔ mirror | `404` / `Could not connect` |
| `Suites:` | **codename** (`noble`، `jammy`، `bookworm`) | `Release file … is not valid yet` / عدم تطابق بسته |
| `Components:` | `main restricted universe multiverse` | بسته‌های گمشده، `Unable to locate package` |
| `Signed-By:` | فایل کلیدی که باید مخزن را امضا کند | `NO_PUBKEY …` |

```bash
# the old one-line format still works (and is still the only one in older guides)
# /etc/apt/sources.list
deb http://archive.ubuntu.com/ubuntu noble main restricted universe multiverse
deb http://archive.ubuntu.com/ubuntu noble-updates main restricted universe multiverse
deb http://security.ubuntu.com/ubuntu noble-security main restricted universe multiverse
deb http://archive.ubuntu.com/ubuntu noble-backports main restricted universe multiverse
```

| کار | دستور |
| ---- | ------- |
| دیدن codename | `. /etc/os-release && echo $VERSION_CODENAME` |
| سوییچ به یک mirror محلی (فصل ۱۰) | `sudo sed -i 's|http://archive.ubuntu.com|http://ir.ubuntu.ir|' /etc/apt/sources.list.d/*.sources` **[verify]** mirror زنده است |
| اضافه کردن مخزن vendor | یک فایل `*.sources` + `curl … -o /etc/apt/keyrings/vendor.asc` |
| دیدن آنچه apt *فکر می‌کند* | `apt-get indextargets`، `apt-cache policy` |
| مخزنی که 404 می‌دهد | `sudo apt update` برای هر URL یک `Err:` چاپ می‌کند — فقط همان خط را درست کنید |

> [!danger] `NO_PUBKEY` یک مشکل keyring است، نه یک مشکل شبکه
> `The following signatures couldn't be verified because the public key is not available: NO_PUBKEY ABCD1234` یعنی apt دانلود کرد ولی نمی‌تواند به مخزن *اعتماد* کند. رفع: کلید vendor را به `/etc/apt/keyrings/` بیاورید، `chmod a+r`، و `Signed-By:` را به آن اشاره دهید. با `--allow-unauthenticated` رفعش **نکنید** — این یعنی خاموش‌کردن کل مدل امنیتی.

## ۳. سه دایرکتوری — و چرا یک VPS کوچک از دیسک کم می‌آورد

اندازه‌گیری‌شده روی یک Ubuntu 24.04 تازه با یک فهرست مخزن عادی:

```text
$ du -sh /var/lib/apt/lists /var/cache/apt/archives /var/cache/apt
209M    /var/lib/apt/lists
29M     /var/cache/apt/archives
113M    /var/cache/apt
```

| دایرکتوری | نگه می‌دارد | چه وقت بزرگ می‌شود | حذف ایمن است؟ | راه درست |
| --------- | ----- | ---------- | --------------- | ----------- |
| `/var/lib/apt/lists/` | **indexهای بسته** (`Packages`، `Sources`، `InRelease`) — **۲۰۹ MB** این‌جا | هر `apt update` | ✅ بله — کش خالص است، `apt update` بازسازی‌اش می‌کند | `sudo rm -rf /var/lib/apt/lists/*` **یا** `sudo apt clean` (apt مدرن listها را هم تمیز می‌کند) |
| `/var/cache/apt/archives/` | فایل‌های `.deb` دانلودشده — ۲۹ MB این‌جا | هر `install`/`upgrade` | ✅ بله — بسته‌ها از قبل نصب شده‌اند | `sudo apt clean` (همه) / `sudo apt autoclean` (فقط کهنه‌ها) |
| `/var/cache/apt/` | parent مربوط به `archives/` + `pkgcache.bin` و غیره | — | ⚠️ فقط زیردایرکتوری‌هایش | `apt clean` |
| `/var/lib/dpkg/` | **پایگاه‌دادهٔ بسته‌های نصب‌شده** (فصل ۲۲) | هر نصب | ⛔ **هرگز** | `dpkg --configure -a`، `apt -f install` |

> [!danger] یک VPS ۲۵ گیگابایتی با ۸ گیگ خالی معمولاً همین سه عدد است
> روی یک VPS minimal قاعده این است:
> ```bash
> sudo apt update && sudo apt install --no-install-recommends -y <pkg>   # 1. small install
> sudo apt autoremove -y                                                 # 2. drop orphans
> sudo apt autoclean                                                      # 3. obsolete .debs
> sudo apt clean                                                          # 4. every .deb
> ```
> ترتیب مهم است: `autoremove` **قبل از** `clean`، وگرنه `.deb`ی را که همین حالا لازم دارید حذف می‌کنید و دو بار دانلود می‌کنید. و هرگز `apt clean` را *بین* `apt download` و نصبی که آفلاین انجام می‌دهید اجرا نکنید.

> [!warning] ایمیج‌های Docker مصرف‌کنندهٔ بزرگ دیگر هستند
> در CI/Dockerfileها، `rm -rf /var/lib/apt/lists/*` در **همان لایهٔ `RUN`** که `apt-get install` را دارد، ترفند استاندارد است — چون حذف آن در یک لایهٔ بعدی ایمیج را کوچک نمی‌کند (لایهٔ قبلی هنوز بایت‌ها را حمل می‌کند):
> ```dockerfile
> RUN apt-get update && apt-get install -y --no-install-recommends curl \
>  && rm -rf /var/lib/apt/lists/*
> ```
> روی یک VPS طولانی‌مدت همان ۲۰۹ MB بی‌صدا انباشته می‌شود. `sudo du -sh /var/* | sort -h | tail -5` آن را در یک دستور پیدا می‌کند.

> [!tip] کش‌های دیگری که بی‌صدا رشد می‌کنند
> | کش | دستور کوتاه‌کردن | اندازه روی یک ماشین شلوغ |
> | ----- | --------------- | ------------------ |
> | journal مربوط به systemd | `sudo journalctl --vacuum-size=200M` | گیگابایت‌ها |
> | Docker | `docker system prune -a`، `docker builder prune` | گیگابایت‌ها |
> | snap | `sudo snap set system refresh.retain=2` | صدها MB |
> | logها | config مربوط به `logrotate` در `/etc/logrotate.d/` | — |
> | kernelهای قدیمی | `sudo apt autoremove` (همین کار را می‌کند) | ~۵۰۰ MB هر کدام |

## ۴. `docker-ce` در برابر `docker-ee` در برابر `docker.io`

مطالب منبع «نصب docker-ce و docker-ee» را می‌خواهد. آن‌ها سه محصول متفاوت پشت نام‌های شبیه هم هستند:

| | **`docker.io`** (بستهٔ توزیع) | **`docker-ce`** (Docker Community Edition) | **Docker EE / Mirantis** (سازمانی) |
| --- | --- | --- | --- |
| منبع | مخزن‌های Ubuntu/Debian | `download.docker.com` (مخزن رسمی) | قرارداد تجاری |
| نسخه | هر چه توزیع یخ زده (اغلب ۱–۲ سال عقب) | جاری، ماهانه | buildهای پشتیبانی‌شده/اعتبارسنجی‌شده |
| ابزار اضافه | ممکن است plugin مربوط به buildx/compose نداشته باشد | `docker-buildx-plugin`، `docker-compose-plugin` بسته‌های جدا | مجموعهٔ کامل + پشتیبانی |
| پشتیبانی | فقط به‌روزرسانی‌های امنیتی توزیع | جامعه | **SLA پرداختی، گواهی‌شده**، Mirantis Container Runtime |
| هزینه | رایگان | رایگان | **اشتراک** |
| بهترین برای | یک VM سریع، یک آزمایشگاه | سرورها، CI، هر چیزی که نگه می‌دارید | شرکت‌های تحت‌نظارتی که به قرارداد vendor نیاز دارند |

```bash
# ── docker-ce, the official repo (the full sequence is in Docker/11)
sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
printf 'Types: deb\nURIs: https://download.docker.com/linux/ubuntu\nSuites: %s\nComponents: stable\nArchitectures: %s\nSigned-By: /etc/apt/keyrings/docker.asc\n' \
  "$(. /etc/os-release && echo "$VERSION_CODENAME")" "$(dpkg --print-architecture)" \
  | sudo tee /etc/apt/sources.list.d/docker.sources
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# ── docker.io, the distro package (10 seconds, older version)
sudo apt install -y docker.io

# ── verify
sudo systemctl status docker
sudo docker run --rm hello-world
```

| بسته | چیست |
| ------- | ---------- |
| `docker-ce` | **daemon** (`dockerd`) |
| `docker-ce-cli` | کلاینت `docker` |
| `containerd.io` | supervisor مربوط به container runtime |
| `docker-buildx-plugin` | `docker buildx` |
| `docker-compose-plugin` | `docker compose` (v2) |
| `docker-ce-rootless-extras` | حالت rootless |

> [!warning] هرگز دو منبع را روی یک ماشین قاطی نکنید
> نصب `docker-ce` روی ماشینی که از قبل `docker.io` دارد *«trying to overwrite … which is also in package docker.io»* را می‌سازد (فصل ۲۲). یکی را انتخاب کنید، دیگری را purge کنید:
> ```bash
> sudo apt purge -y docker.io docker-doc docker-compose containerd runc
> sudo apt autoremove -y
> ```
> بعد از آن، `docker-ce` مالکیت `/usr/bin/docker` را تمیز دارد.

> [!info] `docker.io` «سایت Docker» نیست
> نام بستهٔ `docker.io` متعلق به Ubuntu است؛ **URL** `download.docker.com` متعلق به Docker Inc. است. بستهٔ `docker.io` همچنین هیچ ربطی به namespace مربوط به *registry* با نام `docker.io` ندارد. سه کاربرد بی‌ربط از یک رشته — منبع رایج سردرگمی در logهای CI.

> [!tip] `ce`ی که روی یک شبکهٔ تحریم‌شده می‌خواهید (فصل ۱۰)
> `download.docker.com` یکی از میزبان‌هایی است که ممکن است از ایران در دسترس نباشد. دو گزینه که همان نتیجهٔ نهایی را می‌دهند:
> ۱. **Tunnel**: `sudo -E apt -o Acquire::https::Proxy="http://127.0.0.1:3128" install docker-ce …` (فصل ۱۰، §۳ — و یادتان باشد `sudo` محیط را حذف می‌کند).
> ۲. **Mirror**: یک Docker registry mirror محلی / یک فایل `.sources` که به یک mirror قابل دسترس اشاره می‌کند **[verify]**، یا بستهٔ `docker.io` توزیع اگر نسخه قابل قبول است.
> هر جا ممکن است Docker را **روی VPS** نصب کنید (جایی که `download.docker.com` در دسترس است) — همان نسخه‌ای است که کانتینرهای شما را اجرا می‌کند.

> [!success] مرور
> `apt update` `/var/lib/apt/lists` را پر می‌کند (≈۲۰۹ MB این‌جا)، `install` `/var/cache/apt/archives` را (≈۲۹ MB)، و فقط `apt clean`/`autoclean`/`autoremove` آن را برمی‌گردانند. منابع در `sources.list.d/*.sources` (deb822) یا `sources.list` زندگی می‌کنند؛ `NO_PUBKEY` یک تعمیر keyring است، هرگز `--allow-unauthenticated`. و `docker.io` ≠ `docker-ce` ≠ Docker EE: بستهٔ توزیع، مخزن رسمی جامعه، سازمانی پرداختی — هرگز دوتایشان روی یک host.

---

**قبلی:** [[22 - dpkg - The Low-level Package Manager]] · **فهرست:** [[00 - Index]] · **بعدی:** [[24 - Users and Groups in Linux]]

#linux/packages/apt
