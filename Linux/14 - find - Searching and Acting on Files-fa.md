---
title: find - جستجو و اعمال روی فایل‌ها
lang: fa
dir: rtl
chapter: 14
section: خواندن خروجی
tags:
  - linux
  - find
  - search
  - xargs
created: 2026-11-27
---

> [!abstract] فصل ۱۴ — خواندن خروجی
> `find` یک درخت دایرکتوری را می‌پیماید و برای هر فایل یک **expression** ارزیابی می‌کند. همین تک‌ایده کل ابزار را توضیح می‌دهد: تست‌ها (`-name`، `-type`، `-size`، `-mtime`، `-perm`) با `-a` (and، پیش‌فرض)، `-o` (or) و `!` (not) زنجیر می‌شوند؛ actionها (`-print`، `-ls`، `-delete`، `-exec`) روی آنچه تطابق یافت آتش می‌کنند. گرامر expression را یک بار یاد بگیرید و «فایل‌های قدیمی‌تر از ۷ روز، بزرگ‌تر از 1M، که در `.git` نیستند را پیدا و حذف کن» به یک خط خوانا تبدیل می‌شود — بدون هیچ `rm` تا وقتی فهرست را چاپ کرده‌اید.

# ۱۴ — `find`

## ۱. گرامر

```text
find <where> <expression>

find  .                       -name '*.log'   -mtime +7   -type f   -delete
      └ path(s)               └ test          └ test      └ test    └ action
```

| مفهوم | پیش‌فرض | نکته |
| ------- | ------- | ----- |
| زنجیرکردن تست‌ها | **`-a`** (AND) | `-name '*.log' -mtime +7` = هر دو باید برقرار باشد |
| OR | `-o` | نیاز به پرانتز: `\( -name '*.log' -o -name '*.tmp' \)` |
| NOT | `!` یا `-not` | `! -path './.git/*'` |
| actionها | `-print` | action ضمنی اگر هیچ‌کدام را ندهید |
| ارزیابی | short-circuit، **چپ به راست** | یک action true برمی‌گرداند، پس `-delete` بقیه را متوقف می‌کند |

> [!warning] `find` همان `ls` نیست
> `ls *.log` **توسط shell فقط در دایرکتوری فعلی** بسط می‌یابد. `find` درخت را می‌پیماید، globهای shell را نادیده می‌گیرد (الگوها متعلق به خود `find` هستند، و باید **نقل‌قول** شوند تا shell شما بسطشان ندهد)، و می‌تواند *بر اساس metadata* جستجو کند — همین آن را ابزاری متفاوت می‌کند، نه جایگزینی.

## ۲. تست‌هایی که واقعاً استفاده می‌کنید

| تست | معنی | مثال |
| ---- | ------- | ------- |
| `-name 'pat'` | نام فایل، حساس به حروف، glob با `*?[]` | `-name '*.go'` |
| `-iname 'pat'` | **غیر**حساس به حروف | `-iname 'readme*'` |
| `-path 'pat'` | کل مسیر، `*` با `/` تطابق می‌یابد | `-path '*/.git/*'` |
| `-regex 're'` | یک regex **emacs** روی کل مسیر | `-regex '.*\.\(go\|cs\)'` |
| `-type f` | فایل معمولی (`d` دایرکتوری، `l` link، `s` socket، `p` fifo) | `-type l` |
| `-size +10M` | **بزرگ‌تر** از ۱۰ MiB (`-10M` کوچک‌تر، `10M` دقیقاً) | `-size +1G` |
| `-mtime -7` | تغییر‌یافته در **۷ روز گذشته** (`+7` = قدیمی‌تر) | `-mtime +30` |
| `-mmin -15` | تغییر‌یافته در **۱۵ دقیقهٔ** گذشته | triage حادثه |
| `-newer ref.txt` | تغییر‌یافته **پس از** یک فایل مرجع | کار incremental |
| `-user u` / `-group g` | متعلق به | یافتن بازمانده‌ها بعد از offboarding |
| `-perm -u+x` | **حداقل** این بیت‌ها | `-perm -4000` (setuid) |
| `-perm 644` | **دقیقاً** این بیت‌ها | audit |
| `-empty` | فایل یا دایرکتوری خالی | پاک‌سازی |
| `-maxdepth N` / `-mindepth N` | محدود کردن پیمایش (**باید پیش از** تست‌ها بیاید) | `-maxdepth 1` = «مثل ls» |
| `-xdev` | از فایل‌سیستم‌ها عبور نکن | هرگز وارد `/proc` یا یک mount نشو |
| `-links +1` | بیش از یک hard link | یافتن inodeهای تکراری |

> [!tip] تلهٔ اندازه
> `-size` **بلوک‌های ۵۱۲ بایتیِ گردشده به بالا** را می‌شمارد مگر یک واحد اضافه کنید. `-size +10` یعنی «بیش از ۱۰×۵۱۲ بایت»؛ `-size +10M` یعنی همان که فکر می‌کنید. و `+`/`-` روی اندازهٔ *گردشده* اعمال می‌شود، پس `-size -1k` فقط فایل‌های تقریباً خالی را تطبیق می‌دهد.

## ۳. actionها: `-print`، `-ls`، `-exec`، `-delete`

| Action | چه می‌کند | نکته |
| ------ | ------------ | ----- |
| `-print` | مسیر را چاپ کن (پیش‌فرض) | وقتی از `-o` استفاده می‌کنید، `-print` را صریح اضافه کنید |
| `-print0` | با جداکنندهٔ `NUL` چاپ کن | برای `xargs -0` با نام‌های عجیب **لازم** است |
| `-ls` | خط `ls -dils` هر تطابق | اندازه، inode، mode، date — عالی برای auditها |
| `-exec cmd {} \;` | `cmd` را **یک بار به ازای هر فایل** اجرا کن | `{}` = مسیر؛ `;` باید escape شود |
| `-exec cmd {} +` | `cmd` را با **مسیرهای زیاد یک‌جا** اجرا کن | بسیار سریع‌تر؛ `{}` باید آخر باشد |
| `-delete` | ورودی‌های تطابق‌یافته را حذف کن | دلالت بر `-depth`؛ **اول با `-print` تست کن** |
| `-quit` | پس از اولین تطابق متوقف شو | `find . -name x -print -quit` |
| `-printf` | خروجی سفارشی (`%p %s %TY-%Tm-%Td\n`) | برای گزارش‌ها و CSV |

```bash
find /var/log -name '*.gz' -ls                        # an audit listing
find . -type f -name '*.go' -exec wc -l {} + | tail -1   # one wc call for all files
find . -type f -name '*.tmp' -exec rm -v {} \;        # one rm per file (slow but explicit)
find . -type f -name '*.tmp' -print0 | xargs -0 rm -v # null-safe + batched
find . -type f -newer last-run.txt -printf '%TY-%Tm-%Td %p\n' | sort
```

> [!danger] `-exec rm {} \;` در برابر `-exec rm {} +`
> `{} +` **مسیرهای زیاد** را به یک `rm` می‌دهد — سریع، و با `--` در جلو درست. `{} \;` برای هر فایل یک فرایند spawn می‌کند — کندتر، اما هر فراخوانی مستقل است، پس دقیقاً می‌بینید کدام فایل شکست خورد. در هر دو حالت اگر مسیرها می‌توانند با `-` شروع شوند، `--` را پیش از `{}` بگذارید، و *همیشه* همان expression را اول با `-print` اجرا کنید.

> [!example] `-delete` خطرناک‌ترین action است — خودتان را مستحقش کنید
> ```bash
> # 1. look
> find /tmp -maxdepth 1 -type f -name '*.log' -mtime +7 -print
> # 2. count
> find /tmp -maxdepth 1 -type f -name '*.log' -mtime +7 -print | wc -l
> # 3. delete — same expression, `-print` swapped for `-delete`
> find /tmp -maxdepth 1 -type f -name '*.log' -mtime +7 -delete
> ```
> یک `-name` فراموش‌شده مرحلهٔ ۳ را به «هر فایل قدیمی‌تر از ۷ روز را حذف کن» تبدیل می‌کند. `-delete` همچنین دایرکتوری‌های غیرخالی را رد می‌کند مگر `-depth` برقرار باشد — این یک ویژگی است.

## ۴. جستجوهای عملی

```bash
# code search, ignoring VCS and build output
find . -type f \( -name '*.cs' -o -name '*.csproj' \) \
       -not -path '*/bin/*' -not -path '*/obj/*' -not -path './.git/*' -print

# everything big on the disk (the first thing to run when df is full)
sudo find / -xdev -type f -size +200M -printf '%s\t%p\n' 2>/dev/null | sort -rn | head

# setuid/setgid binaries — a standard security audit
sudo find / -xdev -type f -perm -4000 -ls 2>/dev/null

# world-writable files (another audit; see chapter 25)
sudo find /var/www -type f -perm -o+w -ls 2>/dev/null

# modified in the last 15 minutes (what did the deploy touch?)
find /etc -type f -mmin -15 -ls

# empty directories (after a messy rm)
find . -type d -empty -print

# follow symlinks (careful: can leave the tree / loop)
find -L . -samefile /etc/passwd 2>/dev/null
```

> [!info] `find` در برابر `ls -R` در برابر `grep -r` در برابر `ripgrep` در برابر `locate`
> | ابزار | جستجو در | سرعت |
> | ---- | -------- | ----- |
> | `find` | **نام‌ها + metadata** در یک درخت | کل درخت را می‌پیماید |
> | `ls -R` | نام‌ها، برای انسان‌ها | درخت را می‌پیماید، بدون فیلتر |
> | `grep -r` | **محتوا** | می‌پیماید + هر فایل را می‌خواند |
> | `rg` (ripgrep) | محتوا، VCS-aware | بسیار سریع‌تر، `.gitignore` را نادیده می‌گیرد |
> | `locate` / `plocate` | نام‌ها، از یک **پایگاه‌دادهٔ** از پیش ساخته‌شده | آنی، اما کهنه تا `updatedb` |
> بهترین ترکیب: `locate` برای حدس، `find` برای تأیید، `rg` برای خواندن.

> [!warning] سه چیز که اشتباه پیش می‌رود
> ۱. **الگوهای بدون نقل‌قول**: `find . -name *.log` به shell اجازه می‌دهد `*.log` را در دایرکتوری *فعلی* بسط دهد → `find: paths must precede expression`. همیشه نقل‌قول: `-name '*.log'`.
> ۲. **`-maxdepth` بعد از تست‌ها**: `find . -name x -maxdepth 1` هشدار می‌دهد و عجیب رفتار می‌کند — گزینه‌ها **پیش از** تست‌ها می‌آیند.
> ۳. **`find /` بدون `-xdev`**: `/proc`، `/sys` و هر mount را می‌پیماید، خطاهای دسترسی تولید می‌کند و برای همیشه طول می‌کشد. `-xdev` به‌علاوهٔ `-prune` برای آنچه نمی‌خواهید:
>    ```bash
>    find / -xdev \( -path /proc -o -path /sys \) -prune -o -type f -name '*.conf' -print
>    ```

> [!success] مرور
> `find <where> <expression>`؛ تست‌ها به‌طور پیش‌فرض AND (`-a`)، OR با `-o`، معکوس با `!`، همه نقل‌قول‌شده. `-maxdepth`/`-xdev` **پیش از** تست‌ها، `-print0` + `xargs -0` برای actionها، `-exec {} +` هنگام batching، و آیین `-print → wc -l → -delete` پیش از هر چیز مخرب.

---

**قبلی:** [[13 - less, head and tail]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - tr - Translating and Deleting Characters]]

#linux/text/find
