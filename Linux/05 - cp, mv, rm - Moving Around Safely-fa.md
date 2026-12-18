---
title: cp، mv، rm - جابه‌جایی امن
lang: fa
dir: rtl
chapter: 5
section: فایل‌ها، آرشیوها و درخت
tags:
  - linux
  - cp
  - mv
  - rm
  - coreutils
created: 2026-11-27
---

> [!abstract] فصل ۰۵ — فایل‌ها، آرشیوها و درخت
> سه دستوری که فایل‌سیستم را تغییر می‌دهند، و مدل ذهنی پشت آن‌ها. `cp` **کپی می‌کند** (inode جدید، همان بایت‌ها)، `mv` **تغییر نام یا جابه‌جا می‌کند** (inode معمولاً همان می‌ماند — و همین است که atomic و آنی است)، `rm` **نام را unlink می‌کند** و بلوک‌ها را فقط وقتی آخرین link رفت آزاد می‌کند. وقتی این مدل inode روشن شد، flagها دیگر جادو نیستند: `-i`، `-f`، `-n`، `-r`، `-u`، `-a`، `-t`، `-v`.

# ۰۵ — `cp`، `mv`، `rm`

## ۱. یک فایل‌سیستم، سه فعل

```text
                    a.txt ──────────┐
                                     ▼
   directory entry  ──►  inode 42 ──►  data blocks  ("hello")
   (name + inum)
```

| دستور | چه بر سر inode می‌آید | اثر روی داده | سرعت |
| ------- | ------------------------- | -------------- | ----- |
| `cp a.txt b.txt` | یک **inode جدید** برای `b.txt` تخصیص می‌یابد | داده کپی می‌شود | به اندازهٔ بایت‌های کپی‌شده |
| `mv a.txt b.txt` (همان fs) | **همان inode**، ورودی دایرکتوری تغییر نام می‌دهد | چیزی جابه‌جا نمی‌شود | آنی، atomic |
| `mv a.txt /other/fs/` | کپی ساخته می‌شود، سپس اصل unlink می‌شود | بایت‌ها کپی می‌شوند | کند |
| `rm a.txt` | **شمارندهٔ link کم می‌شود**؛ در صفر، inode و بلوک‌ها آزاد می‌شوند | داده به فضای قابل استفاده تبدیل می‌شود | آنی |

> [!info] دو نتیجه که همه‌چیز دیگر را توضیح می‌دهند
> ۱. **`mv` درون یک فایل‌سیستم هرگز در قطع برق داده از دست نمی‌دهد** — این یک rename است. `mv` بین فایل‌سیستم‌ها کپی + حذف است، پس *می‌تواند* در نیمه‌راه قطع شود (به همین دلیل `rsync` برای جابه‌جایی‌های بزرگ وجود دارد).
> ۲. **`rm` خرد نمی‌کند.** بلوک‌ها فقط آزاد علامت می‌خورند؛ چیزی بازنویسی نمی‌شود. «بازیابی پس از `rm`» یعنی «**همین حالا** نوشتن روی دیسک را متوقف کن» — ببینید [[06 - rm, -i and -f - How Never to Delete by Accident]] و عادت `trash-put`.

> [!tip] Hard link در برابر soft link در یک خط
> `ln a.txt hard.txt` → یک **نام دوم برای inode 42** (`ls -l` شمارندهٔ link `2` را نشان می‌دهد)؛ حذف `a.txt` داده را از طریق `hard.txt` در دسترس می‌گذارد. `ln -s a.txt soft.txt` → یک فایل کوچک که *رشتهٔ* `a.txt` را در خود دارد؛ `a.txt` را حذف کنید و `soft.txt` آویزان می‌شود (قرمز در `ls --color`).

## ۲. `cp` — کپی

```text
cp [OPTION]... [-T] SOURCE DEST
cp [OPTION]... SOURCE... DIRECTORY
cp [OPTION]... -t DIRECTORY SOURCE...
```

```bash
cp report.txt report.bak            # file → new file
cp report.txt docs/                 # file → existing directory (keeps the name)
cp a.txt b.txt docs/                # several files → directory
cp -t docs/ a.txt b.txt             # same, "target first" form (safe with -exec)
cp -r project project-backup        # directory → directory (see chapter 07)
```

| گزینه | معنی | چه وقت استفاده کنیم |
| ------ | ------- | ----------- |
| `-i` | **تعاملی** — پیش از بازنویسی بپرس | پیش‌فرض امن |
| `-n` | **no-clobber** — هرگز بازنویسی نکن | scriptهای idempotent |
| `-f` | force (اگر مقصد باز نشد unlink کن) | *نه* «همیشه بی‌صدا بازنویسی کن» |
| `-u` / `--update` | فقط اگر مبدأ **تازه‌تر** باشد (یا مقصد نباشد) کپی کن | کپی‌های incremental |
| `-r` / `-R` | بازگشتی، برای دایرکتوری‌ها | فصل ۰۷ |
| `-a` | **archive** = `-dR --preserve=all` (mode، owner، timestampها، linkها، xattrها) | backupها |
| `-p` | حفظ mode، ownership، timestampها | «شبیه همان قبلی نگه دار» |
| `-v` | **verbose** — هر کپی را چاپ کن | فصل ۱۲ |
| `-l` | **hard-link** به‌جای کپی بایت‌ها | snapshotهای deduplicate‌شده |
| `--reflink=auto` | clone copy-on-write هر جایی که fs پشتیبانی کند (btrfs، xfs) | کپی‌های بزرگ آنی |
| `-T` | `DEST` را یک **فایل** در نظر بگیر، هرگز یک دایرکتوری | «کپی *با همین نام*» |

> [!warning] تلهٔ دایرکتوری مقصد
> `cp a.txt b.txt` با **دو** فایل ساده: `cp` فایل `a.txt` را *روی* `b.txt` می‌نویسد. هیچ هشداری نیست مگر اینکه `b.txt` تازه‌تر یا readonly باشد، و هیچ undo وجود ندارد. هر داستان «config خودم را نابود کردم» از این‌جا شروع می‌شود.
> دفاع‌ها، به ترتیب افزایش قدرت: `alias cp='cp -i'`، `cp -n`، یا `cp --no-clobber` در scriptها.

> [!example] `cp` با و بدون `-i`، در یک shell
> ```bash
> echo hello > a.txt; echo important > b.txt
> printf 'n\n' | cp -i a.txt b.txt       # cp: overwrite 'b.txt'?   → we answer n
> cat b.txt                              # important      ← survived
> printf 'y\n' | cp -i a.txt b.txt       # cp: overwrite 'b.txt'?   → we answer y
> cat b.txt                              # hello          ← gone
> ```

> [!danger] `cp` بی‌صدا بیت `+x` و owner را حذف می‌کند
> یک `cp` ساده فایل را با هویت **شما** و `umask` **شما** می‌سازد، پس یک باینری setuid کپی‌شده بیت `s` خود را از دست می‌دهد و یک script کپی‌شده ممکن است `+x` را از دست بدهد. وقتی کپی باید مثل اصل رفتار کند از `cp -p` (یا `-a`) استفاده کنید — این دلیل شمارهٔ ۱ است که یک systemd unit یا script «کپی‌شده» دیگر اجرا نمی‌شود. ببینید [[25 - Linux Permissions - chmod, chown, stat and Special Bits]].

## ۳. `mv` — جابه‌جا کردن یا تغییر نام

```text
mv [OPTION]... [-T] SOURCE DEST
mv [OPTION]... SOURCE... DIRECTORY
mv [OPTION]... -t DIRECTORY SOURCE...
```

```bash
mv notes.txt notes-2026.txt        # rename in place
mv notes.txt archive/              # move into a directory
mv archive/ old-archive            # rename a directory — instant, same inode
mv -v *.log /mnt/backup/logs/      # move many, and say so
```

| گزینه | معنی | نکته |
| ------ | ------- | ---- |
| `-i` | پیش از بازنویسی بپرس | آخرین مورد در `-i -f` برنده است |
| `-f` | force: بدون پرسش بازنویسی کن | **`-f` بر `-i` غلبه می‌کند** |
| `-n` | هرگز فایل موجود را بازنویسی نکن | **`-n` بر همه چیز غلبه می‌کند** |
| `-v` | چاپ `renamed 'a' -> 'b'` | خروجی واقعی پایین |
| `-t DIR` | اول دایرکتوری مقصد | `mv -t /tmp a b c` |
| `-u` | فقط اگر تازه‌تر باشد / نباشد | جابه‌جایی‌های incremental |
| `-T` | مقصد را فایل در نظر بگیر، نه دایرکتوری | `mv -T dir1 dir2` اگر `dir2` موجود و غیرخالی باشد شکست می‌خورد |

> [!example] خروجی واقعی — `mv -v` و `mv -i`
> ```bash
> ls > list.txt
> mv -v list.txt report.txt
> # renamed 'list.txt' -> 'report.txt'
>
> echo other > report.txt
> printf 'n\n' | mv -i sample.txt report.txt
> # mv: overwrite 'report.txt'?
> ls sample.txt report.txt        # both still there
> sample.txt  report.txt
> ```

> [!warning] `mv` یک backup *نیست*، و `mv dir/* target/` فایل‌های مخفی را پنهان می‌کند
> - `mv important.txt /tmp/` از دید کاربر یک حذف است؛ اگر جابه‌جایی از فایل‌سیستم‌ها عبور کند و دیسک پر شود، `mv` یک فایل **ناقص** باقی می‌گذارد.
> - بسط glob فایل‌های مخفی را رد می‌کند: `mv src/* dst/` فایل `a.txt` را جابه‌جا می‌کند ولی `.env` / `.gitignore` را نه. وقتی فایل‌های مخفی مهم‌اند از `mv src/. dst/` یا `rsync -a src/ dst/` استفاده کنید.

## ۴. `rm` — حذف

به‌تنهایی `rm` امن‌ترینِ این سه است از نظر *فهمیدن* و خطرناک‌ترین از نظر *استفاده*:

| گزینه | معنی |
| ------ | ------- |
| *(هیچ)* | **فایل‌ها** را حذف می‌کند؛ دایرکتوری‌ها را رد می‌کند |
| `-i` | برای **هر** فایل می‌پرسد (از جمله داخل دایرکتوری‌ها!) |
| `-f` | **force**: فایل‌های ناموجود را نادیده بگیر، هرگز نپرس، `-i` را نادیده بگیر |
| `-r` / `-R` | بازگشتی — بهون دایرکتوری‌ها برو |
| `-d` | دایرکتوری‌های **خالی** را حذف کن (مثل `rmdir`) |
| `-v` | برای هر مورد `removed 'x'` را چاپ کن |
| `--one-file-system` | با `-r`: وارد فایل‌سیستم‌های mountشده نشو |

```bash
rm report.bak               # one file
rm a.txt b.txt *.log        # several files / a glob
rm -r old-project/          # the whole tree
rm -rf build/               # the whole tree, no questions
rmdir empty-dir             # only if empty (fails otherwise — a safety feature)
```

> [!danger] `rm` سبد ندارد، undo ندارد، و به‌طور پیش‌فرض «مطمئنی؟» نمی‌پرسد
> سه خطی که یک حرفه را نابود می‌کنند این‌ها هستند: `rm -rf /`، اجرای `rm -rf *` در دایرکتوری اشتباه، و `rm -rf $DIR/*` وقتی `$DIR` خالی بود. فهرست کامل دفاع‌ها — `-i`، `-I`، aliasها، `trash-put`، `chattr +i` و عادت «به‌جای حذف، جابه‌جا کن» — کل فصل بعدی است: [[06 - rm, -i and -f - How Never to Delete by Accident]].

## ۵. جعبه‌ابزار ایمنی در یک جدول

| می‌خواهید | دستور | چرا |
| -------- | ------- | --- |
| محافظت پیش‌فرض برای کاربرتان | `alias rm='rm -i'`، `alias cp='cp -i'`، `alias mv='mv -i'` | یک ضربه‌کلید بین شما و یک اشتباه |
| محافظت **درون scriptها** | `rm -I` یا یک alias فقط-تعاملی با یک function guard | فصل ۰۶ را ببینید |
| حذف قابل بازیابی | `trash-put file` | فایل به `~/.local/share/Trash` می‌رود |
| آرشیو به‌جای حذف | `mv old/ ~/trash/2026-11-27-old/` | عادتی که نجاتتان می‌دهد |
| یک فایل محافظت‌شده | `sudo chattr +i file` | حتی `rm -f` هم شکست می‌خورد |

> [!success] مرور
> `cp` تکرار می‌کند (inode جدید)، `mv` تغییر نام می‌دهد (همان inode، atomic روی یک فایل‌سیستم)، `rm` unlink می‌کند (و خرد نمی‌کند). بازنویسی بی‌صدای `cp` و سکوت `rm` دربارهٔ دایرکتوری‌ها دو خطر واقعی هستند؛ `-i`، `-n`، `-p`/`-a` و یک عادت `trash` هر دو را خنثی می‌کنند.

---

**قبلی:** [[04 - proc - meminfo and cpuinfo]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - rm, -i and -f - How Never to Delete by Accident]]

#linux/files/copy-move-delete
