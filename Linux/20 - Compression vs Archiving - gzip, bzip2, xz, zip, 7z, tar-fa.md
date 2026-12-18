---
title: Compression در برابر Archiving - gzip، bzip2، xz، zip، 7z، tar
lang: fa
dir: rtl
chapter: 20
section: فشرده‌سازی و آرشیو
tags:
  - linux
  - tar
  - gzip
  - xz
  - zip
  - archive
created: 2026-11-27
---

> [!abstract] فصل ۲۰ — فشرده‌سازی و آرشیو
> **Compression و archiving دو کار متفاوت هستند.** یک compressor (`gzip`، `bzip2`، `xz`) **یک stream** می‌گیرد و کوچک‌ترش می‌کند؛ یک archiver (`tar`، `zip`، `7z`) **فایل‌های زیاد** را می‌گیرد و در یکی می‌بندد — به‌اختیاری آن بسته را فشرده هم می‌کند. `tar` به‌خودی‌خود هیچ چیزی را فشرده **نمی‌کند**: `tar -czf` = *آرشیو، سپس pipe به gzip*. اشتباه گرفتن این دو دلیل است که آدم‌ها به `file.tar.gz` می‌رسند که واقعاً فقط یک فایل gzip‌شده است، و دلیل اینکه `tar -zxf something.zip` شکست می‌خورد.

# ۲۰ — دو کار متفاوت

## ۱. دو کار، کنار هم

| | **Archiver** | **Compressor** |
| --- | --- | --- |
| ورودی | فایل‌های زیاد، دایرکتوری‌ها، linkها، ownerها، modeها | یک stream بایتی |
| خروجی | یک فایل که یک **درخت فایل‌سیستم** را در خود دارد | یک فایل کوچک‌تر، **بدون ساختار** |
| metadata را نگه می‌دارد | ✅ (tar، zip، 7z) | ❌ |
| ابزارها | `tar`، `zip`، `7z a`، `cpio` | `gzip`، `bzip2`، `xz`، `zstd`، `7z a x.7z` |
| مثال | `tar -cf site.tar site/` | `gzip access.log` |

```text
  site/                       ┌───────────────────────────┐
   ├── index.html   tar  ───▶ │ site.tar                  │  ← many files → ONE file, no compression
   ├── style.css    gzip ───▶ │ site.tar.gz               │  ← …then that ONE file is compressed
   └── app.js       xz   ───▶ │ site.tar.xz               │
                              └───────────────────────────┘

  access.log        gzip ───▶ access.log.gz               ← compression only: one file in, one file out
```

> [!warning] سه سردرگمی که ساعت‌ها هزینه دارد
> ۱. **`tar -czf x.tar.gz file.txt`** — کار می‌کند، اما شما *یک* فایل را آرشیو می‌کنید: نتیجه یک tarball است، نه «یک متن gzip‌شده». اگر فقط فشرده‌سازی می‌خواهید، `gzip file.txt`.
> ۲. **`tar -xzf file.zip`** — `tar` نمی‌تواند zip بخواند. `tar: This does not look like a tar archive`. از `unzip` استفاده کنید.
> ۳. **`gzip -d site.tar.xz`** — نه. `gzip` فقط streamهای gzip را می‌خواند؛ `.xz` به `unxz`/`xz -d` نیاز دارد. ابزار را با **پسوند** هم‌خوان کنید، و هر جا ممکن است اجازه دهید `tar -xf` خودکار تشخیص دهد.

## ۲. compressorها، اندازه‌گیری‌شده

اعداد واقعی از فایل تست این فصل — log مربوط به `seq 1 200000` (۱ ۲۸۸ ۸۹۵ بایت متن بسیار تکراری)، روی Ubuntu 24.04:

```text
$ ls -l app.log app.log.gz app.log.bz2 app.log.xz | awk '{printf "%-12s %9s\n", $9, $5}'
app.log        1288895
app.log.bz2     255637
app.log.gz      428480
app.log.xz       47552
```

| ابزار فشرده‌سازی | پسوند | اندازه این‌جا | نسبت | زمان | حافظه | بهترین برای |
| ---------------- | ------ | --------- | ----- | ---- | ------ | -------- |
| *(هیچ)* | — | 1 288 895 | 1× | — | — | دادهٔ از قبل فشرده (`.jpg`، `.mp4`، `.zip`) |
| **`gzip`** | `.gz` | 428 480 | ~3× | سریع‌ترین | ناچیز | logها، HTTP، `tar.gz`، «به‌قدر کافی خوب، همین حالا» |
| **`bzip2`** | `.bz2` | 255 637 | ~5× | کند | کوچک | قدیمی؛ امروز کمتر پاسخ درست است |
| **`xz`** | `.xz` | 47 552 | ~27× | کندترین | ~۱۰۰× اندازهٔ dict | releaseها، `tar.xz`، «یک بار ارسال کن، ۱۰⁶ بار دانلود» |
| **`zstd`** | `.zst` | ~55–70 k | ~20× | تقریباً به سریع‌بودن gzip | قابل تنظیم | پیش‌فرض مدرن: `zstd -19`، `tar --zstd` |
| **`zip`** | `.zip` | شبیه gzip | Windows/Explorer-friendly | به بستهٔ `zip` نیاز دارد | سازگاری با ویندوز |
| **`7z`** | `.7z` | معمولاً کوچک‌ترین | LZMA2 | به `p7zip-full` نیاز دارد | «کوچک‌ترین ممکن»، گذرواژه + AES-256 |

```bash
xz -l app.log.xz
# Strms  Blocks   Compressed Uncompressed  Ratio  Check   Filename
#     1       1     46.4 KiB   1258.7 KiB  0.037  CRC64   app.log.xz

gzip -l app.log.gz
#          compressed        uncompressed  ratio uncompressed_name
#              428480             1288895  66.8% app.log
```

> [!info] این نسبت‌ها را با احتیاط بخوانید
> فایل تست *از نظر ریاضی تکراری* است (`1\n2\n3\n…`)، پس ۲۷× مربوط به `xz` بهترین حالت است، نه میانگین. روی متن واقعی ترکیبی انتظار gzip ≈ 3–4×، xz ≈ 5–8× داشته باشید، و روی دادهٔ از قبل فشرده (`.png`، `.zip`، `.gz`، `.mp4`) انتظار **≈ 1×** — compressor CPU خرج می‌کند و هیچ چیزی به دست نمی‌آورد. هرگز یک `.jpg` را `gzip` نکنید.
> مصالحه همان مثلث کلاسیک است: **اندازه ↔ سرعت ↔ CPU/RAM**. `xz` برندهٔ اندازه، `zstd` برندهٔ سرعت/اندازه، `gzip` برندهٔ همه‌جاحضوری.

> [!tip] `gzip` اصل را حذف می‌کند — `-k` نگهش می‌دارد
> ```bash
> gzip access.log          # → access.log.gz, and access.log is GONE
> gzip -k access.log       # → keeps access.log too (the flag every tutorial forgets)
> gzip -d access.log.gz    # decompress; = gunzip
> gunzip -c x.gz > y       # decompress to a different name
> zcat x.gz | less         # read a .gz without unpacking it
> gzip -9 file             # max compression (default is -6), -1 is fastest
> ```
> فایل‌ها به‌طور قراردادی `file.gz` نام می‌گیرند، و نام به‌علاوهٔ timestamp ذخیره‌شده درون stream همان راهی است که `gunzip` نام را بازمی‌گرداند.

## ۳. `bzip2`، `xz`، `zstd` — همان ایده، مصالحه‌های متفاوت

```bash
bzip2 -k app.log            # .bz2   (rarely worth it today)
bunzip2 app.log.bz2
bzcat app.log.bz2 | head

xz -k app.log               # .xz    (the smallest)
xz -9e -k app.log           # extreme preset: slowest and best
unxz app.log.xz
xzcat app.log.xz | tail

zstd -19 -k app.log         # .zst   (modern: fast AND small)
unzstd app.log.zst
```

| کار | دستور |
| ---- | ------- |
| فشرده‌سازی، نگه داشتن اصل | `xz -k f`، `gzip -k f`، `zstd -k f` |
| از حالت فشرده درآوردن | `gunzip f.gz`، `bunzip2 f.bz2`، `unxz f.xz`، `unzstd f.zst` |
| خواندن بدون unpack | `zcat`، `bzcat`، `xzcat`، `zstdcat` |
| تست یکپارچگی | `gzip -t f.gz`، `bzip2 -t f.bz2`، `xz -t f.xz` |
| فهرست نسبت | `gzip -l`، `xz -l`، `zstd -l` |
| فشرده‌سازی یک **stream** | `… \| gzip > f.gz` (آن‌گاه اصل نیست تا حذف شود) |
| حداکثر / سریع | `-9` / `-1` (gzip)، `-9e` (xz)، `-19` / `-1` (zstd) |

> [!warning] هرگز فایلی را به نام خودش pipe نکنید
> `gzip < f > f.gz` خوب است. `gzip < f > f` فایل `f` را نابود می‌کند (فصل ۱۱: shell اول قطع می‌کند). و `gzip` روی یک **دایرکتوری** با *«is a directory — ignored»* شکست می‌خورد — همان لحظه‌ای است که به `tar` نیاز دارید.

## ۴. `zip` و `7z` — آرشیوهایی که فشرده هم می‌کنند

`zip` همان قالبی است که هر ماشین ویندوزی از جعبه بازش می‌کند، و یک archiver + compressor در یک دستور است.

```bash
sudo apt install zip unzip p7zip-full
zip -r site.zip site/                  # -r = recursive (without it: "zip error: Nothing to do")
unzip -l site.zip                      # list contents
unzip site.zip                         # extract here
unzip site.zip -d /tmp/site            # extract there
zip -e secure.zip secret.txt           # password (ZipCrypto — weak!)
zip -r -s 100m big.zip folder/         # split into 100 MB parts
zip -T site.zip                        # test the archive's CRC
```

```bash
7z a site.7z site/                     # create (a = add)
7z l site.7z                           # list
7z x site.7z                           # extract, keeping the paths (x)
7z e site.7z                           # extract "flat", ignoring folders (e)
7z a -p -mhe=on secure.7z secret.txt   # password + ENCRYPTED headers (AES-256)
```

| ویژگی | `zip` | `7z` | `tar.gz` |
| ------- | ----- | ---- | -------- |
| Windows Explorer بازش می‌کند | ✅ | ❌ (نیاز به 7-Zip) | ❌ |
| owner/mode/symlinkهای Unix را نگه می‌دارد | ⚠️ جزئی | ✅ | ✅ |
| رمزنگاری قوی | ❌ | ✅ AES-256 | ❌ (از `gpg`) |
| اندازه | شبیه gzip | معمولاً کوچک‌ترین | شبیه gzip |
| stream به `stdout` | ❌ | ⚠️ محدود | ✅ |

> [!danger] `zip -e` رمزنگاری واقعی نیست
> `zip -e` کلاسیک از **ZipCrypto** استفاده می‌کند که شکسته است — یک حملهٔ known-plaintext در چند دقیقه بازیابی‌اش می‌کند. اگر آرشیو از یک شبکهٔ نامعتبر عبور می‌کند، `7z a -p -mhe=on` (AES-256، و `-mhe=on` *نام‌ها* را هم پنهان می‌کند) یا tarball را با `gpg --symmetric` / `age` رمزنگاری کنید. هرگز گذرواژه را روی خط فرمان نگذارید که `ps` و تاریخچهٔ shell ببینند.
> به یک همکار ویندوزی **`.zip`** بدهید؛ به یک سرور **`.tar.gz`**.

## ۵. `tar` — archiver

`tar` = **T**ape **Ar**chive. یک درخت را در یک stream می‌بندد و هرگز فشرده نمی‌کند مگر بخواهید.

```text
tar [operation][options] archive [files…]

tar -c   -z   -f  site.tar.gz   site/
    │    │    │   │              └ what to archive
    │    │    │   └ the archive name (must be right after -f)
    │    │    └ gzip the result
    │    └ ──── create
    └ operation
```

| Operation | معنی |
| --------- | ------- |
| `-c` / `--create` | **c**reate یک آرشیو جدید |
| `-x` / `--extract` | e**x**tract |
| `-t` / `--list` | lis**t** محتوا (چیزی را تغییر نمی‌دهد) |
| `-r` / `--append` | append فایل‌ها به یک `.tar` ساده |
| `-u` / `--update` | فقط فایل‌های تازه‌تر را append کن |
| `-d` / `--diff` | مقایسهٔ آرشیو با فایل‌سیستم |

| گزینهٔ فشرده‌سازی | پسوند | نکته |
| ------------------ | ------ | ---- |
| *(هیچ)* | `.tar` | سریع‌ترین، و می‌توانید با `-r`/`-u` در آن چیزی اضافه کنید |
| `-z` / `--gzip` | `.tar.gz`، `.tgz` | پیش‌فرض جهانی |
| `-j` / `--bzip2` | `.tar.bz2`، `.tbz2` | کندتر از gzip، نسبت بهتر |
| `-J` / `--xz` | `.tar.xz`، `.txz` | کندترین، کوچک‌ترین (برای releaseها) |
| `--zstd` | `.tar.zst` | گزینهٔ مدرن سریع‌تر |
| `-a` / `--auto-compress` | از **نام** | `tar -caf x.tar.zst dir/` با پسوند zstd را انتخاب می‌کند |

| گزینهٔ مفید | معنی |
| ------------- | ------- |
| `-v` | verbose: هر فایل را فهرست کن (**stderr**، فصل ۱۲) |
| `-f file` | فایل آرشیو (همیشه استفاده کنید، و همیشه **آخر در گروه flag**) |
| `-C dir` | `chdir` قبل از عمل — `tar -xf a.tar -C /opt` |
| `-p` | حفظ مجوزها هنگام استخراج (پیش‌فرض root) |
| `--numeric-owner` | ذخیره/بازگردانی uid/gid عددی — برای کانتینرها و restore بین ماشین‌ها |
| `--exclude='*.log'` | پرش از الگوها (آن را **پیش از** فهرست فایل بگذارید) |
| `--exclude-from=file` | پرش از فهرستی از الگوها |
| `-T filelist` | گرفتن فهرست فایل از یک فایل (یا `-T -` از stdin) |
| `-X file` | فایل فهرست exlude |
| `--strip-components=N` | حذف N بخش اول مسیر هنگام استخراج |
| `--overwrite` / `-k` | بازنویسی / **نگه‌داشتن** فایل‌های موجود |
| `--totals` | چاپ اندازهٔ پردازش‌شده |
| `--checkpoint=.1000` | هر ۱۰۰۰ رکورد یک نقطه چاپ کن — یک نوار پیشرفت |
| `-P` | اجازهٔ مسیرهای مطلق (⚠️ فقط وقتی واقعاً منظورتان است) |

> [!example] هشت دستور `tar` که واقعاً تایپ می‌کنید
> ```bash
> tar -czf site-2026-11-27.tar.gz site/                 # 1. archive + gzip
> tar -tzf site-2026-11-27.tar.gz | head                # 2. list, before extracting!
> tar -tzf site-2026-11-27.tar.gz | wc -l               # 3. how many entries
> tar -xzf site-2026-11-27.tar.gz -C /var/www/          # 4. extract into a directory
> tar -xzf site.tar.gz --strip-components=1 -C /var/www # 5. extract WITHOUT the "site/" prefix
> tar -czf backup.tgz --exclude='node_modules' --exclude='*.log' src/   # 6. with exclusions
> tar -czf - src/ | ssh user@host 'cat > /srv/backup.tgz'               # 7. stream over SSH
> tar -cJf release.tar.xz --numeric-owner release/      # 8. smallest, container-safe
> ```

```text
$ tar -tzvf site.tar.gz
drwxr-xr-x parham/parham       0 2026-11-27 13:09 site/
-rw-r--r-- parham/parham    1024 2026-11-27 13:09 site/index.html
-rw-r--r-- parham/parham     512 2026-11-27 13:09 site/app.js
#  mode    owner/group   size date             name
```

> [!tip] `-f` باید آخر باشد، و بقیه می‌توانند ادغام شوند
> `tar czf x.tgz dir/` (بدون خط تیره) فرم قدیمی است و روی GNU **و** BSD tar کار می‌کند. `tar -cfz x.tgz dir/` یک باگ است: `-f` حریصانه `z` را به‌عنوان *نام آرشیو* می‌گیرد. عادت `tar -czf <name> <what>` را نگه دارید و هرگز به آن نمی‌خورید.
> `tar -cvf` فهرست فایلش را به **stderr** می‌نویسد (فصل ۱۲)، پس `tar -cvf a.tar d/ > log` یک log خالی می‌دهد — از `2> log` یا `2>&1` استفاده کنید.

## ۶. استخراج امن — `tar` همان zip-slip کلاسیک است

> [!danger] `sudo tar -xzf something.tar.gz -C /` **هر چه داخلش است** را به‌عنوان root باز می‌کند
> یک tarball می‌تواند `../../etc/shadow`، مسیرهای مطلق (`/etc/cron.d/x`)، یا یک دایرکتوری به نام `..` داشته باشد. tar مدرن GNU `/` ابتدایی را حذف می‌کند و `..` را به‌طور پیش‌فرض رد می‌کند — اما هر tarballی این کار را نمی‌کند، و نه برای هر مسیری. آیین:
> ```bash
> mkdir -p /tmp/unpack && cd /tmp/unpack
> tar -tzf /path/archive.tar.gz | head -30          # 1. LOOK at the paths
> tar -tzf /path/archive.tar.gz | grep -E '^/|\.\./'  # 2. any absolute or parent paths? STOP
> tar -xzf /path/archive.tar.gz                     # 3. extract inside /tmp/unpack
> sudo cp -a /tmp/unpack/release/. /opt/release/    # 4. copy only what you reviewed
> ```
> `tar -xzf` روی آرشیوی که از «یک فروم» دانلود کرده‌اید همان تصمیم اعتماد `curl … | bash` است (فصل ۲۱).

## ۷. انتخاب قالب

| موقعیت | قالب / دستور |
| --------- | ---------------- |
| backup سرور، بازیابی‌شده توسط یک sysadmin | `tar -czf backup-$(date +%F).tar.gz -C /var/www site/` |
| artifact یک release برای هزاران دانلود | `tar -cJf release.tar.xz` (اندازه مهم است، کم دانلود می‌شود) |
| یک فایل برای یک کاربر ویندوزی | `zip -r site.zip site/` (فصل ۲۵، WinSCP) |
| آرشیوی که گذرواژه لازم دارد | `7z a -p -mhe=on` |
| logی که ۶ ماه نگه داشته می‌شود | `gzip -9` (فقط فشرده‌سازی، بدون درخت) |
| یک کپی یک‌باره به فلش USB با مجوزهای دست‌نخورده | `tar -caf /media/usb/site.tgz site/` |
| یک stream به ماشین دیگر | `tar -czf - src/ \| ssh host 'cat > backup.tgz'` |
| چیزی که بعداً در آن `-r` (append) کنید | `.tar` ساده |

> [!success] مرور
> **Archive ≠ compress.** `tar` یک درخت (owner، mode، link) را می‌بندد و فقط با `-z/-j/-J/--zstd` فشرده می‌کند؛ `gzip/bzip2/xz/zstd` **یک stream** را فشرده می‌کنند؛ `zip/7z` هر دو را انجام می‌دهند و با ویندوز حرف می‌زنند. اندازه‌گیری‌شده: gzip ≈ 3×، bzip2 ≈ 5×، xz ≈ 27× روی log تست — با هزینه‌های CPU/RAM بسیار متفاوت. `tar -tzf` پیش از `-xzf`، `-f` آخر، `--exclude` پیش از فهرست فایل، `-k` روی `gzip`، و هرگز `zip -e` برای رمزهای واقعی.

---

**قبلی:** [[19 - vi and vim]] · **فهرست:** [[00 - Index]] · **بعدی:** [[21 - wget - Downloading Files]]

#linux/archive/compression
