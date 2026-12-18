---
title: wget - دانلود فایل‌ها
lang: fa
dir: rtl
chapter: 21
section: تهیهٔ نرم‌افزار
tags:
  - linux
  - wget
  - download
  - http
created: 2026-11-27
---

> [!abstract] فصل ۲۱ — تهیهٔ نرم‌افزار
> `wget` **فایل‌ها را از URLها** با قابلیت از سرگیری، retry، بازگشت و بدون وابستگی به چیزی جز libc دانلود می‌کند (حتی روی ایمیج‌های minimal هم هست، برخلاف `curl`). همان ابزاری است که tarball مربوط به Go و کلید GPG مربوط به Docker را آورد، و ابزاری که روی یک لینک با ۳٪ افت بستهٔ network اجرا می‌گذارید چون `-c` و `-t 0` دارد. این فصل flagهای ارزش دانستن، `--spider` به‌عنوان link checker، آینه‌کردن یک سایت، و مسیر proxy از فصل ۱۰ را پوشش می‌دهد.

# ۲۱ — `wget`

## ۱. شکل

```text
wget [options] URL...
```

```bash
wget https://go.dev/dl/go1.23.4.linux-amd64.tar.gz
# --2026-11-27 13:10:02--  https://go.dev/dl/go1.23.4.linux-amd64.tar.gz
# Length: 68178442 (65M) [application/octet-stream]
# Saving to: 'go1.23.4.linux-amd64.tar.gz'
#
# go1.23.4.linux-amd64.tar.gz   100%[============================>]  65.02M  9.87MB/s   in 7.1s
#
# 2026-11-27 13:10:09 (9.87 MB/s) - 'go1.23.4.linux-amd64.tar.gz' saved [68178442/68178442]
```

| Flag | معنی | چرا مهم است |
| ---- | ------- | ------------ |
| `-O file` | ذخیره **با این نام** (یا `-O -` → stdout) | نام‌هایی که از یک redirect می‌آیند |
| `-c` | **ادامه** دادن یک دانلود ناقص | flagی که یک دانلود ۳ گیگابایتی را نجات می‌دهد |
| `-P dir` | ذخیره **درون** یک دایرکتوری | `-P /opt/src` |
| `-q` / `-nv` | سکوت / کم‌حرف | cron و scriptها |
| `-t N` / `-t 0` | تلاش‌ها (`0` = برای همیشه) | لینک‌های نامطمئن |
| `-T N` / `--timeout=N` | timeout شبکه بر حسب ثانیه | هر چیزی پشت یک لینک کند |
| `-4` / `-6` | اجبار IPv4 / IPv6 | یک مسیر IPv6 شکسته |
| `--no-check-certificate` | پرش از بررسی TLS | ⚠️ فقط آخرین راه‌حل |
| `--spider` | بررسی اینکه URL وجود دارد، بدون دانلود | link checking، مانیتورینگ |
| `-i file` | خواندن URLها از یک فایل | دسته‌ای |
| `-r -l N -np` | بازگشتی، عمق، بدون parent | آینه‌کردن سایت |
| `-m` | آینه (`-r -N -l inf --no-remove-listing`) | backup یک سایت ایستا |
| `-N` | timestamping: فقط تازه‌ترها | syncهای incremental |
| `--limit-rate=500k` | سقف پهنای باند | دفتر را اشباع نکنید |
| `--user=` / `--password=` | احراز هویت HTTP basic | ⚠️ در `ps` دیده می‌شود — از `.netrc` استفاده کنید |
| `--header='…'` | اضافه‌کردن یک header (مثلاً یک token) | APIها |
| `--post-data=` | POST به‌جای GET | form postهای ساده |
| `--progress=bar:force` | اجبار نوار پیشرفت | وقتی خروجی redirect شده |

> [!tip] ترکیب ۴-flag برای «دانلود یک فایل بزرگ روی یک لینک بد»
> ```bash
> wget -c -t 0 -T 30 --limit-rate=2m -P /opt/downloads \
>      https://example.com/big.iso
> ```
> `-c` از سر می‌گیرد، `-t 0` برای همیشه تلاش می‌کند، `-T 30` روی یک socket مرده تسلیم می‌شود به‌جای معلق‌ماندن، `--limit-rate` لینک را برای بقیه چیزها قابل استفاده نگه می‌دارد. Ctrl-C و دوباره اجرای **همان** دستور برای از سرگیری.

## ۲. آنچه دانلود کردید را راستی‌آزمایی کنید

دانلودی که «تمام شد» فایلی نیست که بتوانید اعتمادش کنید، و حتی فایلی نیست که سالم باشد.

```bash
wget -q https://example.com/app.tar.gz
wget -q https://example.com/app.tar.gz.sha256
sha256sum -c app.tar.gz.sha256        # app.tar.gz: OK
sha256sum app.tar.gz | cut -d' ' -f1  # compare with the published value
file app.tar.gz                       # gzip compressed data / tar archive … — or HTML!
tar -tzf app.tar.gz > /dev/null && echo "archive is valid"
```

> [!warning] HTMLی که شبیه یک دانلود است
> یک صفحهٔ ۴۰۴، یک redirect مربوط به login یا یک captive portal با خوشحالی به‌عنوان `app.tar.gz` ذخیره می‌شود — `wget` «موفق شد»، فایل ۲ کیلوبایت HTML است. `file`، اندازه در خط آخر خروجی `wget`، و checksum سه بررسی هستند. شکست `tar -tzf` با *«not in gzip format»* نشانهٔ معمول است.
> چون URLهای TLS در راه‌اندازی ماشین مطالب منبع هم عادی هستند (Go، کلید Docker)، الگو همیشه این است: **دانلود → checksum → `file` → استخراج** (`tar -C /usr/local -xzf …`، فصل ۲۰).

## ۳. `wget` در برابر `curl`

| | **`wget`** | **`curl`** |
| --- | --- | --- |
| نصب‌شده روی یک ایمیج minimal | اغلب ✅ | اغلب ❌ |
| کار پیش‌فرض | ذخیره به فایل | نوشتن به **stdout** |
| بازگشتی / آینه | ✅ `-m`، `-r` | ❌ |
| از سرگیری دانلود | ✅ `-c` | ✅ `-C -` |
| تلاش برای همیشه | ✅ `-t 0` | `--retry` (بی‌پایان نیست) |
| متدهای HTTP، headerها، بدنهٔ JSON | ⚠️ پایه | ✅ درجه‌یک |
| فرستادن به ابزاری دیگر | `-O -` | بومی (stdout) |
| سرعت | همان | همان |

```bash
# the same job, both ways
wget -O app.json https://api.example.com/apps/42
curl -sS -o app.json https://api.example.com/apps/42

# the checksum of the Docker installer script, then run it (chapter 10/23)
curl -fsSL https://get.docker.com -o get-docker.sh
sh ./get-docker.sh --dry-run          # read it before you run it
```

> [!danger] `wget … | sh` و `curl … | bash`
> اجرای هر چه سرور برگرداند، به‌عنوان کاربر یا root شما، یک کانال remote-code-execution بدون هیچ بررسی یکپارچگی است. آیین امن‌تر: **دانلود**، بخوانید (`less get-docker.sh`)، اگر پروژه checksum/امضا منتشر می‌کند راستی‌آزمایی کنید، سپس اجرا کنید. روی یک شبکهٔ تحریم‌شده/آینه‌ای (فصل ۱۰) این حتی مهم‌تر است، چون mirror طرف اضافه‌ای است که خودتان انتخابش نکرده‌اید.

## ۴. `--spider` و آینه‌ها

```bash
# is the URL alive? (HEAD only, no body)
wget --spider -S https://archive.ubuntu.com/ubuntu/ 2>&1 | head -5

# a tiny link checker
while read -r url; do
    wget -q --spider --timeout=5 "$url" && echo "OK   $url" || echo "DEAD $url"
done < urls.txt

# mirror a static documentation site (respect the site's robots.txt and terms!)
wget -m -np -nH --cut-dirs=2 --limit-rate=1m \
     https://docs.example.com/guide/ -P /srv/docs
```

| flag آینه | اثر |
| ----------- | ------ |
| `-m` | آینه = `-r -N -l inf --no-remove-listing` |
| `-np` | no-parent: هرگز از URL شروع بالاتر نرو |
| `-nH` | بدون دایرکتوری host (دایرکتوری `docs.example.com/` را نساز) |
| `--cut-dirs=2` | حذف دو بخش اول مسیر |
| `-k` | تبدیل linkها برای مشاهدهٔ محلی |
| `-p` | دانلود ملزومات صفحه (تصاویر، CSS) |

> [!info] `wget` و tunnel از فصل ۱۰
> `wget` proxyهای **HTTP** را با `http_proxy` / `https_proxy` می‌فهمد، نه SOCKS:
> ```bash
> export https_proxy=http://127.0.0.1:3128
> wget -q -O go.tgz https://go.dev/dl/go1.23.4.linux-amd64.tar.gz
> # or inline, without touching the environment
> wget -e use_proxy=yes -e https_proxy=127.0.0.1:3128 -O go.tgz https://go.dev/dl/go1.23.4.linux-amd64.tar.gz
> ```
> برای راه‌اندازی فقط-SOCKS، یک پورت proxy HTTP را با `ssh -L` بفرستید (فصل ۱۰، §۳) و آن را به `wget` بدهید.

> [!success] مرور
> `wget URL` برای ذخیره، `-O` برای نام‌گذاری، `-c -t 0 -T` برای لینک‌های بد، `-P` برای مکان، `--spider` برای بررسی، `-m -np -nH` برای آینه، `--limit-rate` برای مؤدب‌بودن. سپس پیش از استخراج **راستی‌آزمایی** (`file`، اندازه، `sha256sum -c`) — و هرگز دانلودی که نخوانده‌اید را `| sh` نکنید.

---

**قبلی:** [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]] · **فهرست:** [[00 - Index]] · **بعدی:** [[22 - dpkg - The Low-level Package Manager]]

#linux/packages/wget
