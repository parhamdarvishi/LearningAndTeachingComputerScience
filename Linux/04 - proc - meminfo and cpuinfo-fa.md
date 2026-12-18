---
title: proc - meminfo و cpuinfo
lang: fa
dir: rtl
chapter: 4
section: جهت‌یابی
tags:
  - linux
  - proc
  - memory
  - cpu
created: 2026-11-27
---

> [!abstract] فصل ۰۴ — جهت‌یابی
> `/proc` یک دایرکتوری روی دیسک نیست — **پنجرهٔ خود kernel به درون خودش** است. `/proc/meminfo` فهرست معتبر حافظه است، `/proc/cpuinfo` می‌گوید kernel چند CPU و cache می‌بیند. این فصل هر دو فایل را فیلد به فیلد می‌خواند، **تک‌خطی‌هایی** که واقعاً لازم دارید را نشان می‌دهد (`free -h`، `lscpu`، `awk`)، و عددی را توضیح می‌دهد که تعیین می‌کند سرور در دردسر است یا نه: **`MemAvailable`**، نه `MemFree`.

# ۰۴ — `/proc/meminfo` و `/proc/cpuinfo`

## ۱. `/proc` چیست

```text
$ ls /proc | head -8
1
1344
1349
137
139
1435
...
```

| ورودی | معنی |
| ----- | ------- |
| `/proc/<pid>/` | یک دایرکتوری **برای هر فرایند در حال اجرا** (`/proc/1/cmdline`، `/proc/self/`) |
| `/proc/meminfo`، `/proc/cpuinfo` | فهرست حافظه و CPU |
| `/proc/loadavg`، `/proc/uptime` | همان اعداد پشت `uptime` |
| `/proc/sys/…` | tunableهای **قابل نوشتن** kernel (`/proc/sys/kernel/hostname`، `vm.swappiness`) |
| `/proc/mounts`، `/proc/filesystems` | چه چیزی mount است، kernel چه چیزی را پشتیبانی می‌کند |

هر فایل **هنگام خواندن** تولید می‌شود، پس `cat /proc/meminfo` دو بار اجرا شده دو snapshot متفاوت می‌دهد — و تقریباً هیچ هزینه‌ای ندارد (بدون I/O دیسک). برای ماشین‌ها، `sysinfo(2)`، `lscpu --json` یا `/sys/class/…` را ترجیح دهید؛ برای انسان، `/proc` حقیقت زمینی است.

```bash
tr '\0' ' ' < /proc/1/cmdline; echo     # /sbin/init   → PID 1's command line
wc -l /proc/meminfo                     # 50           → ~50 fields
```

> [!info] Linux در برابر Unixهای دیگر
> روی Linux، `/proc` یک pseudo-filesystem (`proc`) است. نمی‌توانید با آن مثل دیسک رفتار کنید، و هرگز نباید با عجله دستی درون `/proc/sys` بنویسید — یک echo اشتباه می‌تواند ماشین را از کار بیندازد. `sysctl` و `man 5 proc` برای همین هستند.

## ۲. `/proc/meminfo` — فیلد به فیلد

```text
$ head -3 /proc/meminfo
MemTotal:        7938512 kB
MemFree:         6715184 kB
MemAvailable:    7266508 kB

$ grep -E '^(Buffers|Cached|SwapTotal|SwapFree)' /proc/meminfo
Buffers:           19944 kB
Cached:           728084 kB
SwapTotal:       2097148 kB
SwapFree:        2097148 kB
```

| فیلد | معنی | چطور استفاده کنیم |
| ----- | ------- | ------------- |
| `MemTotal` | کل RAM قابل استفاده (چیزی که kernel رزرو کرده از قبل کم شده) | ظرفیت ماشین |
| `MemFree` | RAM که **اصلاً** استفاده نمی‌شود | **تقریباً بی‌استفاده** — Linux از RAM آزاد به‌عنوان cache استفاده می‌کند |
| `MemAvailable` | تخمینی از RAM قابل استفاده برای یک فرایند جدید **بدون swap** | ⭐ **عددی که باید روی آن alert گرفت** |
| `Buffers` | کش متادیتای block-device | روی kernelهای مدرن کوچک |
| `Cached` | page cache (محتوای فایل‌ها) | قابل استفادهٔ مجدد — وحشت نکنید |
| `SwapTotal` / `SwapFree` | فایل/پارتیشن swap | افتادن `SwapFree` = فشار حافظه |
| `Dirty` | بایت‌هایی که منتظر نوشته‌شدن روی دیسک‌اند | مقدار بزرگ = یک انفجار نوشتن |
| `Slab` / `SReclaimable` | کش‌های شیء kernel | `SReclaimable` قابل بازپس‌گیری است |
| `HugePages_*` | صفحه‌های huge از پیش تخصیص‌یافته | دیتابیس‌ها، JVMها |

> [!warning] «Linux همهٔ RAM من را خورد»
> `MemFree` کوچک + `Cached` بزرگ **عادی و خوب** است: kernel فایل‌ها را cache می‌کند و همان لحظه‌ای که فرایندی به آن نیاز پیدا کند RAM را برمی‌گرداند. حافظه را با `MemAvailable` (یا با `used` در `free -h`) قضاوت کنید، هرگز با `MemFree`.
> پرچم‌های قرمز واقعی این‌ها هستند: `MemAvailable` زیر چند درصد، افتادن سریع `SwapFree`، یا خط‌های `oom-kill` / `Killed process` در `dmesg`.

```bash
free -h
#                total        used        free      shared  buff/cache   available
# Mem:           7.6Gi       656Mi       6.4Gi       2.7Mi       772Mi       6.9Gi
# Swap:          2.0Gi          0B       2.0Gi

# the same MemTotal in MiB, straight from /proc
awk '/MemTotal/ {printf "MemTotal = %.1f MiB\n", $2/1024}' /proc/meminfo
# MemTotal = 7752.5 MiB
```

| دستور | نشان می‌دهد | چه وقت |
| ------- | ----- | ---- |
| `free -h` | total / used / free / buff-cache / available | استفادهٔ روزمره |
| `free -m -s 2` | همان، هر ۲ ثانیه تازه می‌شود | دیدن یک leak |
| `awk … /proc/meminfo` | یک فیلد دقیق، قابل scriptنویسی | scriptهای monitoring |
| `vmstat 1` | حافظه **و** نرخ paging | تفکیک «cache» از «فشار» |
| `ps -eo pid,rss,comm --sort=-rss \| head` | بزرگ‌ترین مصرف‌کنندگان RSS | یافتن hog |

> [!info] KiB همان kB نیست
> هر مقدار در `/proc/meminfo` بر حسب **KiB** (۱۰۲۴ بایت) است، هرچند suffix می‌گوید `kB`. برای MiB بر ۱۰۲۴ تقسیم کنید، برای GiB بر ۱۰۲۴².

## ۳. `/proc/cpuinfo` — واقعاً چند CPU دارم

```text
$ grep -m1 -E '^(processor|model name)' /proc/cpuinfo
processor   : 0
model name  : 13th Gen Intel(R) Core(TM) i7-13650HX

$ grep -c '^processor' /proc/cpuinfo      # number of "CPUs" the kernel reports
20
```

| فیلد (x86) | معنی |
| ----------- | ------- |
| `processor` | شناسهٔ CPU منطقی — **این خط‌ها را بشمارید** تا CPUهای قابل زمان‌بندی را بگیرید |
| `model name` | نام بازاریابی CPU |
| `cpu cores` | هسته‌های فیزیکی **به ازای هر socket** |
| `siblings` ÷ `cpu cores` | بیشتر از ۱ یعنی hyper-threading (SMT) روشن است |
| `cpu MHz` | کلاک فعلی (یا اسمی) — **متغیر**، نه یک مشخصه |
| `cache size` | کش سطح آخر |
| `flags` | ویژگی‌های CPU: `vmx`/`svm` (مجازی‌سازی)، `avx2`، `aes`، … |

```bash
grep -c '^processor' /proc/cpuinfo        # 20  → 10 cores × 2 threads
lscpu | head -14
# Architecture:        x86_64
# CPU(s):              20
# Thread(s) per core:  2
# Core(s) per socket:  10
# Socket(s):           1
# Model name:          13th Gen Intel(R) Core(TM) i7-13650HX
```

> [!warning] «CPU(s): 20» ≠ ۲۰ هستهٔ واقعی
> `nproc`، `grep -c processor` و `CPU(s)` مربوط به `lscpu` همگی CPUهای **منطقی** را می‌شمارند. با SMT/hyper-threading این ۲ برابر هسته‌های فیزیکی است. برای اندازه‌گیری یک worker pool، CPUهای منطقی معمولاً درست‌اند؛ برای licensing یک دیتابیس ممکن است به هسته‌های فیزیکی نیاز داشته باشید.

> [!danger] در یک کانتینر یا VM فقط چیزی را می‌بینید که kernel به آن داده شده
> روی یک VPS، اعداد در `/proc` اندازهٔ **guest** هستند، نه host — و درون یک کانتینر بعضی ابزارها هنوز تعداد CPU *host* را نشان می‌دهند، که باعث می‌شود یک کانتینر روی یک برش ۲هسته‌ای ۶۴ worker موازی درخواست کند و بعد thrash کند. در کانتینرها به‌جای آن محدودیت cgroup را بررسی کنید:
> ```bash
> cat /sys/fs/cgroup/cpu.max                 # cgroup v2:  "200000 100000" = 2 CPUs
> cat /sys/fs/cgroup/cpu/cpu.cfs_quota_us    # cgroup v1
> ```

## ۴. دستورالعمل

> [!example] یک health check سه‌خطی برای هر ماشین Linux
> ```bash
> uptime                 # load average … and how long it has been up
> free -h                # is it memory, or is it cache?
> lscpu | head -6        # how big is this machine really?
> ```
> ```text
> 13:03:35 up 2 days,  4:11,  1 user,  load average: 0.42, 0.55, 0.61
>                total        used        free      shared  buff/cache   available
> Mem:           7.6Gi       656Mi       6.4Gi       2.7Mi       772Mi       6.9Gi
> CPU(s):         20
> ```
> Load average **taskهای runnable + uninterruptible** را می‌شمارد، پس آن را با `nproc` مقایسه کنید، نه با 1.0: یک load با مقدار `20` روی ماشین ۲۰هسته‌ای اشباع است، همان `20` روی ماشین ۲هسته‌ای یک آتش‌سوزی است.

> [!success] مرور
> `/proc` = واسط kernel، هنگام خواندن تولید می‌شود. `meminfo`: روی **`MemAvailable`** alert بدهید، `MemFree` را نادیده بگیرید، KiB را به یاد داشته باشید. `cpuinfo`: خط‌های `processor` را برای CPUهای منطقی بشمارید؛ روی VPS و کانتینرها محدودیت cgroup را هم بررسی کنید. `free -h` و `lscpu` فقط چهره‌های دوستانه روی همین دو فایل‌اند.

---

**قبلی:** [[03 - watch and wc]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - cp, mv, rm - Moving Around Safely]]

#linux/system/proc
