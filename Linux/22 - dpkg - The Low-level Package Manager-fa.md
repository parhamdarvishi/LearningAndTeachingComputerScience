---
title: dpkg - مدیر بستهٔ سطح پایین
lang: fa
dir: rtl
chapter: 22
section: تهیهٔ نرم‌افزار
tags:
  - linux
  - dpkg
  - deb
  - packages
created: 2026-11-27
---

> [!abstract] فصل ۲۲ — تهیهٔ نرم‌افزار
> **`apt` front-end است؛ `dpkg` موتور است.** `dpkg` می‌داند چطور یک `.deb` را باز کند، scriptهایش را اجرا کند و پایگاه‌داده را در `/var/lib/dpkg` نگه دارد — اما از مخزن‌ها، وابستگی‌ها یا نسخه‌ها **چیزی نمی‌داند**. همین تقسیم کار هر پیام `dpkg: dependency problems prevent configuration of …`، reflex مربوط به `dpkg --configure -a`، و اینکه چرا پاسخ تقریباً هر خطای `dpkg` همان `sudo apt -f install` است را توضیح می‌دهد.

# ۲۲ — `dpkg`

## ۱. تقسیم کار

```text
                ┌─────────────────────────────────────────────┐
   repositories │  apt / apt-get                              │
   (sources)    │  resolve dependencies, download .deb files   │
                └───────────────────┬─────────────────────────┘
                                    │ dpkg -i  (one file at a time)
                                    ▼
                ┌─────────────────────────────────────────────┐
                │  dpkg                                       │
                │  unpack, run preinst/postinst, register in   │
                │  /var/lib/dpkg, honor Conflicts/Replaces     │
                └─────────────────────────────────────────────┘
```

| `dpkg` | `apt` |
| ------ | ----- |
| روی **فایل‌ها** کار می‌کند: `dpkg -i foo.deb` | روی **نام‌ها** کار می‌کند: `apt install foo` |
| **بدون** حل وابستگی | وابستگی‌ها را حل و دانلود می‌کند |
| **بدون** پیگیری upgrade | نسخه‌ها و مخزن‌ها را می‌شناسد |
| **پایگاه‌داده**: `/var/lib/dpkg/status` | یک کلاینت + یک کش از آن پایگاه‌داده |
| به ازای هر بسته، آفلاین | آنلاین، چندبسته‌ای، transactional |

| مسیر | محتوا |
| ---- | -------- |
| `/var/lib/dpkg/status` | پایگاه‌داده: هر بستهٔ نصب‌شده، وضعیت و نسخهٔ آن |
| `/var/lib/dpkg/info/<pkg>.list` | **فایل‌هایی** که بسته نصب کرد |
| `/var/lib/dpkg/info/<pkg>.md5sums` | checksumهای آن فایل‌ها |
| `/var/lib/dpkg/info/<pkg>.{preinst,postinst,prerm,postrm}` | scriptهای maintainer |
| `/var/lib/dpkg/available` | (قدیمی) بسته‌های شناخته‌شده |
| `/var/lib/dpkg/lock-frontend` | قفلی که «Could not get lock» را می‌سازد |
| `/var/cache/apt/archives/*.deb` | فایل‌های `.deb` دانلودشده (فصل ۲۳) |

> [!warning] هرگز `/var/lib/dpkg/status` را حذف نکنید
> آن فایل **همان** حافظهٔ سیستم از چیزی است که نصب شده. حذفش `dpkg -l` را خالی می‌کند و `apt` می‌خواهد همه‌چیز را دوباره نصب کند. تعمیر پشتیبانی‌شده `dpkg --configure -a`، `apt -f install`، یا بازگرداندن از `/var/backups/dpkg.status.0` است.

## ۲. دستورها

```bash
# install a .deb you already have
sudo dpkg -i ./thing_1.2.3_amd64.deb
sudo apt -f install                  # ← the step that fixes whatever dpkg complained about

# is it installed?  which version?
dpkg -l thing                        # ii  thing  1.2.3  amd64  …
dpkg -l | grep -c '^ii'              # how many packages are installed
dpkg -s thing                        # the full status stanza (Version, Depends, Installed-Size)
dpkg -L thing                        # files the package owns
dpkg -S /usr/bin/thing               # which package owns this file

# what is inside a .deb before you install it?
dpkg -I ./thing.deb                  # the control file (metadata)
dpkg -c ./thing.deb                  # the file list
dpkg-deb -x ./thing.deb /tmp/x       # unpack it somewhere harmless and read it

# remove / purge
sudo dpkg -r thing                   # remove, keep config files
sudo dpkg -P thing                   # purge, remove config too  (apt purge is the same)
sudo dpkg --configure -a             # finish the half-configured installs
sudo dpkg --audit                    # what is broken?

# mark a package as held (freeze upgrades)
sudo apt-mark hold thing
sudo apt-mark unhold thing
```

| Flag | معنی |
| ---- | ------- |
| `-i file.deb` | نصب (`--install`) |
| `-r pkg` | حذف، نگه داشتن config (`--remove`) |
| `-P pkg` | purge، حذف config (`--purge`) |
| `-l [pattern]` | فهرست نصب‌شده‌ها (ستون وضعیت `ii`/`rc`/`iU`) |
| `-s pkg` | وضعیت یک بسته |
| `-L pkg` | فهرست فایل‌ها |
| `-S path` | جستجوی اینکه کدام بسته مالک مسیر است |
| `-I file.deb` | اطلاعات دربارهٔ یک `.deb` |
| `-c file.deb` | محتوای یک `.deb` |
| `-C` | audit: بسته‌های نیمه‌پیکربندی/نیمه‌نصب |
| `--get-selections` / `--set-selections` | export/import مجموعهٔ نصب‌شده |

```text
$ dpkg -l nginx | tail -1
ii  nginx  1.24.0-2ubuntu7.1  all  small, powerful, scalable web/proxy server
││
│└─ i = installed … c = config files remain (removed but not purged) … U = unpacked but not configured
└─── desired state: i install, h hold, r remove, p purge
```

> [!tip] خواندن ستون وضعیت بیشتر debugging مربوط به `dpkg` است
> `ii` = نصب مطلوب / واقعاً نصب‌شده. `rc` = حذف‌شده، فایل‌های config عقب مانده‌اند (به همین دلیل یک نصب مجدد config قدیمی‌اش را «به یاد می‌آورد»). `iU` یا `iF` = نیمه‌پیکربندی / نیمه‌نصب → `sudo dpkg --configure -a`، سپس `sudo apt -f install`.

## ۳. سه خطای `dpkg` و پاسخ‌های واقعی‌شان

| پیام | چه شد | رفع |
| ------- | ------------- | --- |
| `dpkg: dependency problems prevent configuration of X` | فایل `.deb` به بسته‌هایی نیاز دارد که نصب نیستند؛ `dpkg` نمی‌تواند بیاوردشان | `sudo apt -f install` (یا `apt install -f`) |
| `dpkg: error processing archive … (--unpack)` + `trying to overwrite '/usr/lib/…', which is also in package Y` | دو بسته یک فایل را می‌فرستند | پیدا کردن مالک (`dpkg -S /usr/lib/…`)، سپس حذف/جایگزینی صریح یکی، یا `apt install` جفت درست |
| `Sub-process /usr/bin/dpkg returned an error code (1)` | یک **maintainer script** شکست خورد (postinst) | *بالای* آن خط را بخوانید — خطای خود script است؛ اغلب config در `/etc/…`، یک کاربر ناموجود، یا سرویسی که بالا نمی‌آید |
| `Could not get lock /var/lib/dpkg/lock-frontend` | یک apt/dpkg/unattended-upgrade دیگر در حال اجراست | صبر کنید، یا پیدایش کنید: `ps aux \| grep -E 'apt\|dpkg'`؛ قفل را `rm` **نکنید** |
| `is not installed, cannot remove` + `rc` در `-l` | فایل‌های config عقب مانده‌اند | `sudo dpkg -P pkg` / `sudo apt purge pkg` |
| `file has unexpected size` / `Hash Sum mismatch` | دانلود خراب یا proxyshده | `sudo apt clean && sudo apt update --fix-missing` |

> [!danger] «فایل قفل را همین‌جوری پاک کن»
> `rm /var/lib/dpkg/lock-frontend` وقتی یک `apt` دیگر در حال اجراست به دو نویسنده اجازه می‌دهد پایگاه‌داده را خراب کنند — دقیقاً همان سناریویی که `apt` می‌خواهد جلویش را بگیرد. اگر چیزی در حال اجرا نیست (`ps` می‌گوید) و قفل کهنه است، دستور *درست* `sudo dpkg --configure -a` است؛ اگر باید، `sudo fuser -k /var/lib/dpkg/lock-frontend` صاحب قفل را می‌کشد، که دست‌کم قابل‌مشاهده است.

> [!example] نصب امن یک `.deb` شخص ثالث
> ```bash
> wget -O thing.deb https://vendor.example.com/thing_1.2.3_amd64.deb
> dpkg -I thing.deb | head -20         # who made it, what does it depend on?
> dpkg -c thing.deb | head             # what paths will it write?
> sha256sum thing.deb                  # compare with the vendor's published value
> sudo apt install ./thing.deb         # ← prefer this over dpkg -i:
> #                                       apt resolves the dependencies, THEN calls dpkg
> sudo apt-mark hold thing             # stop `apt upgrade` from replacing a vendor build
> ```
> `apt install ./file.deb` (به `./` دقت کنید) راه مدرن است: همان نتیجهٔ `dpkg -i` به‌علاوهٔ حل وابستگی به‌علاوهٔ دانلود. `dpkg -i` برای وقتی است که آفلاین هستید و همهٔ وابستگی‌ها را از قبل cache دارید.

> [!warning] `apt-mark hold` راهی است که بستهٔ pin‌شده‌تان نگه می‌دارد
> بدون hold، `apt upgrade` بعدی بستهٔ vendor را به‌عنوان نسخهٔ کهنه‌ای از یک بستهٔ مخزن می‌بیند و «upgrade»اش می‌کند — و بی‌صدا fix شما را برمی‌گرداند. `apt-mark hold` همان چیزی است که یک نصب دستی را واقعاً ماندگار می‌کند، و `apt-mark showhold` فهرست یخ‌زده‌ها را می‌دهد (که همچنین اولین چیزی است که وقتی سرور از به‌روزرسانی سرباز می‌زند باید بررسی کرد).

> [!success] مرور
> `dpkg` = unpack + پایگاه‌داده، `apt` = حل وابستگی + مخزن. `-i` برای نصب، `-l/-s/-L/-S` برای بازرسی، `-r` در برابر `-P` برای حذف در برابر purge، `--configure -a` بعد از crash، `apt -f install` برای گلایه‌های وابستگی، `apt install ./x.deb` به‌جای `dpkg -i`، و `apt-mark hold` برای اینکه بماند.

---

**قبلی:** [[21 - wget - Downloading Files]] · **فهرست:** [[00 - Index]] · **بعدی:** [[23 - apt - Advanced Package Tool and Disk Hygiene]]

#linux/packages/dpkg
