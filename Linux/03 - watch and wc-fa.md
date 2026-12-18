---
title: watch و wc
lang: fa
dir: rtl
chapter: 3
section: جهت‌یابی
tags:
  - linux
  - watch
  - wc
  - monitoring
created: 2026-11-27
---

> [!abstract] فصل ۰۳ — جهت‌یابی
> دو دستور که به دو پرسش پاسخ می‌دهند: «**همین حالا چه خبر است**» و «**چقدر از آن وجود دارد**». `watch` هر ۲ ثانیه یک دستور را دوباره اجرا می‌کند و تفاوت‌ها را روی صفحه نشان می‌دهد — سریع‌ترین راه برای دیدن بزرگ‌شدن یک فایل، خالی‌شدن یک صف یا از کار افتادن یک سرور. `wc` **خط‌ها، کلمه‌ها و بایت‌های** یک فایل *یا یک stream* را می‌شمارد — و همین است که باعث می‌شود `wc -l` در انتهای نیمی از pipelineهایی که می‌نویسید قرار بگیرد.

# ۰۳ — watch و wc

## ۱. `watch` — دوباره و دوباره اجرا کن

```text
watch [options] COMMAND
```

`watch` دستور `COMMAND` را **از طریق `sh -c`** و به‌طور پیش‌فرض هر ۲ ثانیه اجرا می‌کند و خروجی را تمام‌صفحه، همراه با یک سرصفحه، رسم می‌کند:

```text
Every 2.0s: date +%T -d "next year"                ubuntu: Fri Nov 27 13:03:35 2026
```

| گزینه | کاری که می‌کند | مثال |
| ------ | ------------ | ------- |
| `-n <sec>` | فاصلهٔ زمانی (کسر هم مجاز است) | `watch -n0.5 'df -h /'` |
| `-d` | **تفاوت‌ها** با اجرای قبلی را برجسته می‌کند | `watch -d 'lsblk'` |
| `-d=cumulative` | برجسته‌سازی را هرگز پاک نمی‌کند | `watch -d=cumulative …` |
| `-t` | بدون سرصفحه (صفحهٔ تمیز) | `watch -t 'date'` |
| `-g` | **با تغییر خروجی خارج می‌شود** («چرخ‌دنده») | حلقه‌های `until-free` |
| `-e` | در خطا توقف می‌کند، اگر دستور شکست بخورد متوقف می‌شود | `watch -e 'curl -sf…'` |
| `-x` | دستور را **بدون** `sh -c` اجرا می‌کند (بدون pipeline یا glob — اما بدون دردسر نقل‌قول) | `watch -x date` |
| `-p` | زمان‌بندی دقیق (هم‌ترازی با فاصله) | benchmarking |

> [!warning] همیشه دستور را نقل‌قول کنید
> دستور `watch` فرمان را به `sh -c` می‌سپارد، پس `watch ls -l` تصادفاً کار می‌کند، اما `watch df -h | grep sda` باعث می‌شود **پوستهٔ خودتان** خروجی صفحهٔ `watch` را به `grep` بفرستد — و نتیجه بی‌معنی می‌شود. کل pipeline را داخل نقل‌قول تک بنویسید:
> ```bash
> watch 'df -h | grep sda'          # ✅ the pipeline is re-run by watch
> watch "ps -eo %cpu,cmd --sort=-%cpu | head -6"   # ✅ double quotes = your shell fills in variables first
> ```
> نقل‌قول تک = عیناً همان‌طور که هست (متغیرها برای بسط‌یافتن توسط `watch` باقی می‌مانند). نقل‌قول دوبل = پوستهٔ شما متغیرها را همین حالا بسط می‌دهد. آگاهانه انتخاب کنید.

> [!example] پنج تک‌خطی `watch` که ارزش حفظ‌کردن دارند
> ```bash
> watch -n1 'ls -l app.log'                       # is the log growing?
> watch -d 'free -m'                              # memory pressure, highlighted
> watch -n5 'docker ps --format "{{.Names}}\t{{.Status}}"'   # container flapping
> watch -n2 'ss -tn state established | wc -l'    # live connection count
> watch -g 'test -f /tmp/job.done'                # EXITS the moment the file appears
> ```
> `watch -g` همان primitive پشت scriptهای «صبر کن تا deploy تمام شود» است: همان لحظه‌ای که خروجی تغییر کند متوقف می‌شود، تا خط بعدی script شما دقیقاً همان موقع اجرا شود.

> [!tip] `watch` یک logger نیست
> هدفش *چشم انسان روی صفحه* است، نه تاریخچه. برای تاریخچه از `sar`، `vmstat 1`، `top -b -n1 > snapshot.txt` در یک حلقه، یا یک سیستم metrics واقعی استفاده کنید. بستن ترمینال `watch` را متوقف می‌کند.

## ۲. `wc` — شمردن خط‌ها، کلمه‌ها، بایت‌ها

```text
wc [OPTION]... [FILE]...
      11       37      213  poem.txt
     lines    words   bytes  file
```

| گزینه | می‌شمارد |
| ------ | ------ |
| *(هیچ)* | خط‌ها، **کلمه‌ها**، بایت/کاراکترها |
| `-l` | **خط‌ها** (کاراکترهای newline — نه «ردیف‌ها»، پایین را ببینید) |
| `-w` | کلمه‌ها (توالی‌های بدون فاصله) |
| `-c` | بایت‌ها |
| `-m` | کاراکترها (برای UTF-8 با `-c` فرق دارد: `é` ۲ بایت، ۱ کاراکتر است) |
| `-L` | طول بلندترین خط |

```bash
wc -l access.log                 # 120394 access.log
wc -l *.log                      # per file + a `total` line
wc -l < access.log               # 120394          ← the NUMBER ONLY, no filename
tail -n +2 data.csv | wc -l      # rows without the header
ps -e --no-headers | wc -l       # how many processes
find . -type f -name '*.go' -print0 | xargs -0 wc -l | tail -1
```

> [!danger] `wc -l` خط‌های جدید را می‌شمارد، نه خط‌ها را
> فایلی که خط آخرش **newline انتهایی ندارد** یکی کمتر شمرده می‌شود. و `wc -l somefile` چاپ می‌کند `120394 somefile`، پس در script از فرم redirect استفاده کنید — `$(wc -l < file)` — وگرنه محاسبهٔ حسابی‌تان یک نام فایل چسبیده به عدد می‌گیرد:
> ```bash
> n=$(wc -l < access.log)         # 120394    ✅
> n=$(wc -l access.log)           # "120394 access.log"  → $(( n + 1 )) explodes
> ```

> [!info] چرا `wc -l` در انتهای pipelineها می‌آید
> چون `wc` وقتی فایلی داده نشود از **stdin** می‌خواند، پایانی طبیعی برای هر pipeline است: `grep … | wc -l`، `sort -u … | wc -l`، `find … | wc -l`. ضمناً ارزان است — یک پاس، حافظهٔ ثابت — و همین است که روی فایل‌های بسیار بزرگ‌تر از RAM هم دوام می‌آورد.
> شمارش فقط به اندازهٔ pipeline صادق است: `find … | wc -l` *مسیرها* را می‌شمارد و نام فایلی که خط جدید داشته باشد آن را خراب می‌کند. وقتی نام فایل‌ها قابل‌اعتماد نیستند از `-print0 | tr -cd '\0' | wc -c` استفاده کنید (به [[14 - find - Searching and Acting on Files]] نگاه کنید).

> [!example] `watch` + `wc` با هم — مانیتور کلاسیک رشد لاگ
> ```bash
> watch -n1 'wc -l access.log'
> # Every 1.0s: wc -l access.log
> #   120394 access.log
> #   120512 access.log       ← grew by 118 lines in a second
> ```
> با `tail` ترکیب کنید ([[13 - less, head and tail]]) تا ببینید *چه چیزی* دارد می‌رسد:
> ```bash
> watch -n1 'tail -n 3 access.log'
> ```

> [!success] مرور
> `watch` = *دوباره اجرا کن و diff را نشان بده* (`-n`، `-d`، `-g`، `-t`)؛ همیشه دستوری که باید اجرا کند را نقل‌قول کنید. `wc` = *بشمار* (`-l` خط‌ها، `-w` کلمه‌ها، `-c` بایت‌ها، `-m` کاراکترها)؛ در scriptها از `wc -l < file` استفاده کنید، و یادتان باشد که خط‌های جدید را می‌شمارد، نه ردیف‌ها.

---

**قبلی:** [[02 - man and the Help System]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - proc - meminfo and cpuinfo]]

#linux/monitoring/watch
