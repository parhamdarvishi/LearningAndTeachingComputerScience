---
title: Hostname و IP ایستا در برابر پویا
lang: fa
dir: rtl
chapter: 1
section: جهت‌یابی
tags:
  - linux
  - hostname
  - networking
  - hosts
created: 2026-11-27
---

> [!abstract] فصل ۰۱ — جهت‌یابی
> **hostname** نامی است که این ماشین روی شبکه برای خودش به‌کار می‌برد. آن را با `hostname`، `/proc/sys/kernel/hostname` و `hostnamectl` می‌خوانید؛ با `hostnamectl set-hostname` به‌طور دائمی تغییرش می‌دهید و **همچنین** `/etc/hosts` را هم‌زمان به‌روز می‌کنید تا `sudo` از گلایه‌کردن دست بردارد. همین فصل **IP ایستا در برابر IP پویا (DHCP)** را توضیح می‌دهد، چون روی یک VPS تازه اولین چیزی است که تعیین می‌کند آیا نشست SSH شما از reboot جان سالم به در می‌برد یا نه.

# ۰۱ — Hostname و IP ایستا در برابر پویا

## ۱. hostname در واقع چیست

hostname یک **برچسب برای این ماشین** است که در kernel ذخیره می‌شود و تقریباً همه‌چیز آن را می‌خواند: prompt پوسته، mail، logها، `sshd` هنگام loginهای ناموفق، نام کانتینرهای Docker، monitoring. روی یک Linux مدرن سه سطح نام‌گذاری وجود دارد:

| سطح | مثال | از کجا می‌آید | دامنه |
| ----- | ------- | ------------------- | ----- |
| **static hostname** | `web01` | `/etc/hostname` | از reboot جان سالم به در می‌برد، توسط admin تنظیم می‌شود |
| **transient hostname** | `web01` | kernel (`/proc/sys/kernel/hostname`) | چیزی که kernel *همین حالا* استفاده می‌کند؛ DHCP می‌تواند آن را تنظیم کند |
| **pretty hostname** | `Web 01 — Tehran` | `hostnamectl set-hostname --pretty` | خوانا برای انسان، می‌تواند فاصله و UTF-8 داشته باشد |
| **FQDN** | `web01.example.com` | hostname **+** یک خط `domain` به‌همراه یک ورودی متناظر در `/etc/hosts` | کاملاً qualified — چیزی که گواهی‌های TLS و سرورهای mail نیاز دارند |

> [!info] تلهٔ FQDN
> اگر `/etc/hosts` هیچ خطی برای نگاشت IP این ماشین به FQDN خودش نداشته باشد، `hostname -f` شکست می‌خورد. همان شکست ریشهٔ پیام کلاسیک `sudo: unable to resolve host <name>` است، و همچنین سرویس‌هایی که هنگام boot کند بالا می‌آیند چون منتظر timeout های DNS می‌مانند.

## ۲. خواندن hostname

```bash
hostname                # web01
hostname -s             # web01             → نام کوتاه (قبل از اولین نقطه)
hostname -f             # web01.example.com  → FQDN (به /etc/hosts یا DNS نیاز دارد)
hostname -d             # example.com        → بخش دامنه
hostname -I             # 10.0.0.12 172.17.0.1 → همهٔ آدرس‌های IP، بدون loopback
hostname -i             # 127.0.1.1           ← تقریباً همیشه گمراه‌کننده، پایین را ببینید
uname -n                # web01             → دیدگاه kernel (همان `hostname`)
cat /proc/sys/kernel/hostname   # web01      → فایلی که kernel می‌خواند
```

> [!warning] روی Debian/Ubuntu، `hostname -i` دروغ می‌گوید
> `hostname -i` هر چیزی را برمی‌گرداند که `/etc/hosts` آن *نام* را به آن resolve می‌کند. نصب‌کنندهٔ Ubuntu خط `127.0.1.1  web01` را در `/etc/hosts` می‌نویسد، پس `hostname -i` حتی روی ماشینی با IP عمومی `127.0.1.1` را چاپ می‌کند. وقتی واقعاً آدرس‌ها را می‌خواهید از `hostname -I` (حرف **I** بزرگ) یا `ip -4 addr` استفاده کنید.

## ۳. تغییر دادن آن — دنباله‌ای که `sudo` را هرگز نمی‌شکند

> [!example] رویهٔ کامل و درست
> ```bash
> # 1. name the machine (writes /etc/hostname and sets the live hostname)
> sudo hostnamectl set-hostname web01
>
> # 2. put the new name next to the IP in /etc/hosts  ← the step everybody forgets
> #    127.0.1.1   web01.example.com web01
> sudo sed -i 's/^127\.0\.1\.1.*/127.0.1.1\tweb01.example.com web01/' /etc/hosts
>
> # 3. verify all three views
> hostnamectl            # Static / Transient / Pretty hostnames
> hostname -f            # must not print an error
> ```

```text
$ hostnamectl
 Static hostname: web01
       Icon name: computer-vm
         Chassis: vm
  Virtualization: kvm
Operating System: Ubuntu 24.04.1 LTS
          Kernel: Linux 6.8.0-45-generic
    Architecture: x86-64
```

| دستور | دامنه | از reboot جان سالم به در می‌برد؟ |
| ------- | ----- | ---------------- |
| `hostname web01` | فقط transient (syscall) | ❌ |
| `echo web01 \| sudo tee /etc/hostname` | static | ✅ اما kernel زنده نام قدیمی را نگه می‌دارد |
| `sudo hostnamectl set-hostname web01` | static **و** زنده | ✅ |
| ویرایش `/etc/hosts` | resolve نام | ✅ (خود فایل) |

> [!tip] چرا `hostnamectl` و نه `/etc/hostname`
> `hostnamectl` واسط systemd است: نام را اعتبارسنجی می‌کند، `/etc/hostname` را می‌نویسد، به kernel خبر می‌دهد و رویدادی منتشر می‌کند که سرویس‌های دیگر به آن گوش می‌دهند. نوشتن دستی فایل، kernel در حال اجرا را تا reboot روی نام قدیمی رها می‌کند.

## ۴. آدرس‌های IP ایستا در برابر پویا

hostname می‌گوید *کی* هستید؛ IP می‌گوید *کجا* هستید. نحوهٔ اختصاص IP، نحوهٔ کار کردن با ماشین را تغییر می‌دهد.

| | **IP ایستا** | **IP پویا (DHCP)** |
| --- | --- | --- |
| چه کسی اختصاص می‌دهد | شما / ارائه‌دهندهٔ میزبانی، ثابت | یک سرور DHCP، به‌عنوان یک **lease** |
| در طول زمان تغییر می‌کند | هرگز | با پایان lease، اتصال مجدد، reboot |
| کجا پیکربندی می‌شود | `/etc/netplan/*.yaml` (Ubuntu)، `/etc/sysconfig/network-scripts/` (RHEL)، `/etc/network/interfaces` (Debian کلاسیک)، یا پنل ارائه‌دهنده | همان فایل با `dhcp4: true` — چیزی بیشتر نه |
| رکوردهای DNS | یک A record برای همیشه به آن اشاره می‌کند | به dynamic DNS (DDNS) نیاز دارد |
| کاربرد معمول | **VPS، web، mail، VPN** | LAN خانه / دفتر، Wi-Fi لپ‌تاپ |
| حالت خرابی | یک gateway اشتباه (یا یک typo در tab) در reboot بعدی ماشین را از شبکه خارج می‌کند | IP تغییر می‌کند و پیکربندی SSH، گواهی‌ها یا قواعد firewall شما کهنه می‌شوند |

> [!example] Netplan — ایستا در برابر پویا روی Ubuntu Server
> ```yaml
> # /etc/netplan/50-cloud-init.yaml  → STATIC
> network:
>   version: 2
>   ethernets:
>     ens18:
>       addresses: [203.0.113.12/24]
>       routes:
>         - to: default
>           via: 203.0.113.1
>       nameservers:
>         addresses: [1.1.1.1, 8.8.8.8]
> ```
> ```yaml
> # /etc/netplan/50-cloud-init.yaml  → DYNAMIC (DHCP)
> network:
>   version: 2
>   ethernets:
>     ens18:
>       dhcp4: true
> ```
> ```bash
> sudo netplan try     # 120-second trial — reverts automatically if you lose the box
> sudo netplan apply
> ```

> [!danger] هرگز `netplan apply` را از طریق SSH و بدون `netplan try` اجرا نکنید
> indentation اشتباه در YAML برای Netplan خطای syntax نیست — می‌تواند default route را بی‌صدا حذف کند، و نشست SSH دقیقاً همان چیزی است که ناپدید می‌شود. `netplan try` ۱۲۰ ثانیه صبر می‌کند و اگر تأیید نکنید برمی‌گردد.

> [!info] واقعیت‌سنجی VPS
> روی یک VPS، **ارائه‌دهنده** یک IP عمومی ایستا اختصاص می‌دهد؛ چیزی که *پویا به نظر می‌رسد* این است که آدرس عمومی روی hypervisor زندگی می‌کند و VM یک آدرس خصوصی می‌بیند (NAT). به همین دلیل `hostname -I` می‌تواند روی سروری که با `203.0.113.12` به آن می‌رسید `10.x.x.x` نشان دهد. با `ip -br a` و `ip route` بررسی کنید، و پیش از «تعمیر» شبکه‌ها، پنل ارائه‌دهنده را بخوانید.

## ۵. در یک خط بدانید کجا هستید

```bash
hostnamectl --static; ip -br a; ip route | head -1; whoami
# web01
# lo     UNKNOWN        127.0.0.1/8 ::1/128
# ens18  UP             10.0.0.12/24 fe80::...
# default via 10.0.0.1 dev ens18 proto static
# parham
```

> [!success] مرور
> - `hostname` / `hostname -f` / `hostnamectl` نام را می‌خوانند؛ `hostnamectl set-hostname` آن را می‌نویسد **و** kernel را هم‌گام نگه می‌دارد — سپس `/etc/hosts` را درست کنید تا `sudo` خوشحال بماند.
> - برای آدرس‌ها `hostname -I`؛ `hostname -i` یک lookup در `/etc/hosts` است که لباس مبدل پوشیده.
> - **IP ایستا** = آدرسی که مالک آن هستید (هر VPS)؛ **DHCP** = یک lease که مالکش نیستید. تغییرات شبکه را با `netplan try` آزمایش کنید، هرگز با `apply`.

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - man and the Help System]]

#linux/network/hostname
