---
title: Copy بازگشتی و راستی‌آزمایی - cp -r، diff -r، rsync
lang: fa
dir: rtl
chapter: 7
section: فایل‌ها، آرشیوها و درخت
tags:
  - linux
  - cp
  - rsync
  - backup
created: 2026-11-27
---

> [!abstract] فصل ۰۷ — فایل‌ها، آرشیوها و درخت
> کپی‌کردن یک **دایرکتوری** همان‌جایی است که `cp` شروع می‌کند آدم‌ها را غافلگیر کند: `-r` به‌تنهایی یک کپی وفادار *نیست* (بدون timestamp، بدون owner، بدون link، بدون xattr)، اسلش انتهایی تغییر می‌دهد *چه چیزی* کپی می‌شود، و یک درخت ۲۰۰ گیگابایتی به قابلیت از سرگیری نیاز دارد که `cp` اصلاً ندارد. این فصل `cp -r` در برابر `cp -a`، `-t`، `-u`، `--reflink`، قاعدهٔ اسلش انتهایی، **راستی‌آزمایی** با `diff -r`، و اینکه کی `cp` را رها کنید و به `rsync` یا `tar` سراغ دهید را پوشش می‌دهد.

# ۰۷ — کپی بازگشتی، و چطور بدانیم کار کرد

## ۱. `cp -r` در برابر `cp -a` — یکی نیستند

```bash
cp -r project project-copy          # copies the tree…
cp -a project project-backup        # …and keeps it identical
```

| چه چیزی حفظ می‌شود | `cp -r` | `cp -a` (= `-dR --preserve=all`) |
| ----------------- | ------- | -------------------------------- |
| محتوای فایل | ✅ | ✅ |
| زیر‌دایرکتوری‌ها | ✅ | ✅ |
| **mode / مجوزها** | ❌ فایل‌های جدید **mode مبدأ را با `umask` شما ماسک‌شده** می‌گیرند | ✅ عیناً |
| **owner و group** | ❌ *شما* می‌شوید | ✅ (برای owner غریبه root لازم است) |
| **timestampها** | ❌ «هم‌اکنون» | ✅ mtime/atime |
| **symlinkها** | ❌ **دنبال می‌شوند** — به‌عنوان فایل واقعی کپی می‌شوند | ✅ به‌عنوان link کپی می‌شوند (`-d`) |
| **hard linkها** | ❌ به‌عنوان فایل‌های جداگانه تکرار می‌شوند | ✅ بازسازی می‌شوند (`--preserve=links`) |
| ACLها، xattrها، SELinux context | ❌ | ✅ (`--preserve=all`) |

> [!danger] `cp -r` symlinkها را دنبال می‌کند — دو راه که این آسیب می‌زند
> ۱. **انفجار حجم**: دایرکتوری‌ای که یک symlink به `/` یا به یک درخت عظیم دارد *کل هدف* را کپی می‌کند، و `cp -r dirs/ backup/` می‌تواند حلقه بزند (`cp: cannot copy cyclic symbolic link`).
> ۲. **از دست رفتن هویت**: یک web root کپی‌شده که owner آن حالا **کاربر شما** است بی‌صدا برای `www-data` خوانا نمی‌شود — باگ کلاسیک «سایت قبل از اینکه جابه‌جا کنم کار می‌کرد» ([[25 - Linux Permissions - chmod, chown, stat and Special Bits]]).
> از `cp -a` استفاده کنید (یا `cp -rL` **فقط** وقتی واقعاً می‌خواهید linkها به فایل تبدیل شوند)، و `cp -rP` اگر باید بازگشتی بمانید ولی linkها را link نگه دارید.

> [!example] تفاوت واقعی، در چهار خط
> ```bash
> touch src.txt && chmod 640 src.txt
> mkdir -p d && cp src.txt d/
> cp -r d d-r && cp -a d d-a
> stat -c '%a %U %n' src.txt d/src.txt d-r/src.txt d-a/src.txt
> # 640 parham src.txt
> # 640 parham d/src.txt
> # 640 parham d-r/src.txt      ← same here only because umask is 022; a 755 file or a setgid dir differs
> ```
> آزمون قابل اعتماد روی **timestampها** و **linkها** است، نه mode: `cp -r` همه‌چیز را با *هم‌اکنون* مهر می‌زند و symlink را به کپی تبدیل می‌کند؛ `cp -a` هر دو را نگه می‌دارد.

## ۲. قاعدهٔ اسلش انتهایی

```text
cp -r project  backup/        →  backup/project/…          (copies the directory itself)
cp -r project/ backup/        →  backup/…                  (copies the *contents*)
cp -r project/. backup/       →  backup/…  + dotfiles      ✅
```

| تایپ می‌کنید | نتیجه در `backup/` |
| -------- | ------------------- |
| `cp -r project backup/` | `backup/project/` |
| `cp -r project/. backup/` | **محتوای** `project`، از جمله `.env`، `.git` |
| `cp -r project/* backup/` | محتوا ولی **بدون dotfileها** ⚠️ |
| `cp -r project backup/sub` (وجود ندارد) | `backup/sub/` *خودش* کپی `project` می‌شود (تغییر نام‌یافته!) |

> [!warning] تلهٔ «کپی تغییریافته»
> `cp -r project dest` که `dest` وجود **ندارد**، `dest` را به‌عنوان کپی `project` می‌سازد. اگر انتظار `dest/project` داشتید، `dest/` می‌گیرید. از `cp -rT project dest` استفاده کنید تا «DEST را یک *فایل* در نظر بگیر (خود کپی)» را اجبار کنید و بلند شکست بخورد به‌جای حدس‌زدن.

## ۳. flagهایی که `cp` را برای دایرکتوری‌ها قابل استفاده می‌کنند

| Flag | چرا برای یک درخت مهم است |
| ---- | ------------------------- |
| `-a` | تنها flag «کپی وفادار» |
| `-u` | **فقط چیزی که تازه‌تر است** را کپی کن — یک backup incremental آدم‌فقیر |
| `-l` | به‌جای تکرار، فایل‌ها را hard-link کن → snapshotهای آنی و بی‌فضا روی همان دیسک |
| `--reflink=auto` | clone copy-on-write روی btrfs/xfs — آنی، بی‌فضا، بعداً مستقل |
| `-t DIR` | اول دایرکتوری مقصد: `cp -a -t backup src1 src2` — امن درون `find -exec` |
| `-v` | هر فایل را فهرست کن ([[12 - Verbose Mode - -v Everywhere, watch and pv]]) |
| `-x` / `--one-file-system` | وارد دیسک‌های mountشده نشو |
| `--no-target-directory` (`-T`) | فرم «با همین نام» |

> [!tip] `-l` و `--reflink=auto` snapshotهای رایگان‌اند — با یک شرط
> `cp -al current/ snapshots/2026-11-27/` در میلی‌ثانیه یک snapshot کاملاً شبیه‌کامل می‌سازد و تقریباً هیچ فضایی نمی‌گیرد. اما این یک backup **نیست**: ویرایش درجای یک فایل از طریق snapshot همان inode را ویرایش می‌کند. snapshotهای واقعی copy-on-write به reflinkهای btrfs/xfs نیاز دارند. هرگز یک «snapshot» از جنس hard-link را به فرایندی که فایل‌ها را درجا ویرایش می‌کند وصل نکنید.

## ۴. راستی‌آزمایی کپی — `diff -r`، `stat`، checksumها

کپی‌ای که راستی‌آزمایی نکردید یک امید است، نه یک backup.

```bash
diff -r project project-copy            # nothing printed + exit 0  → identical content
diff -r project project-copy | head -20 # what differs, and where
```

| بررسی | دستور | چه چیزی را می‌گیرد |
| ----- | ------- | ------- |
| محتوا | `diff -r a b` (exit **0** = یکسان) | یک فایل بریده‌شده یا جاافتاده |
| خلاصهٔ محتوا + metadata | `diff -r --brief a b` | فقط نام‌های متفاوت |
| بایت‌به‌بایت | `diff -rq <(cd a && find . -type f -exec md5sum {} + \| sort) <(cd b && find . -type f -exec md5sum {} + \| sort)` | فایلی با همان اندازه ولی بایت‌های متفاوت |
| metadata | `stat -c '%n %a %U:%G %y' a/f b/f` | مجوز/owner/timestampهای ازدست‌رفته (شکست `cp -r`) |
| حجم کل | `du -sb a b` | یک زیردرخت جاافتاده |
| شمارش | `find a -type f \| wc -l`، همان برای `b` | فایل‌های بی‌صدا جاافتاده |

> [!example] دستورالعمل راستی‌آزمایی ۳۰ثانیه‌ای
> ```bash
> diff -r src dst && echo "content OK"                  # 1. content
> du -sb src dst                                        # 2. same size (±block rounding)
> find src -type f | wc -l; find dst -type f | wc -l    # 3. same file count
> stat -c '%a %U:%G' src/x dst/x                        # 4. same mode/owner on a sample
> ```
> `diff -r` محتوا را مقایسه می‌کند اما مجوزها و ownership را **نادیده می‌گیرد** — که دقیقاً دلیل وجود مرحلهٔ ۴ است. همین دلیل این است که `cp -r` «کار می‌کند» و بعد سرویس بالا نمی‌آید.

> [!warning] `diff -r` timestampهایی که عمداً تغییر دادید را گزارش می‌دهد
> *محتوا* را مقایسه می‌کند، پس یک `touch` به‌تنهایی نشان داده نمی‌شود؛ اما اگر فایل‌ها را ویرایش کردید diffهای unified را چاپ می‌کند — روی درخت‌های بزرگ به `head` یا `--brief` pipe کنید، و هرگز در حلقه روی باینری‌های چند گیگابایتی اجرا نکنید.

## ۵. وقتی `cp` ابزار اشتباه است: `rsync` و `tar`

| نیاز | ابزار | چرا |
| ---- | ---- | --- |
| کپی ۲۰۰ گیگ و زنده ماندن از قطع اتصال SSH | **`rsync`** | قابل از سرگیری، بهینه در پهنای باند، incremental |
| کپی از طریق SSH بدون mount | `rsync -av -e ssh` | یک دستور، بدون نیاز به NFS |
| آینه‌کردن یک درخت و حذف چیزهایی که ناپدید شدند | `rsync -a --delete` | `cp` مفهومی به‌نام «فایل اضافه را حذف کن» ندارد |
| یک فایل تک‌نقطه‌ای برای «کپی به فلش USB» | `tar -C parent -czf tree.tgz tree` ([[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]]) | owner، mode، link را نگه می‌دارد و یک فایل برای راستی‌آزمایی |
| snapshot از یک سیستم در حال اجرا | `rsync`/`btrfs snapshot`/LVM | `cp` روی درخت زنده نتیجه‌ای ناسازگار می‌دهد |

```bash
# rsync is cp -a that can be interrupted and resumed
rsync -aHAX --info=progress2 src/ user@host:/srv/dst/
#    -a archive  -H hard links  -A ACLs  -X xattrs
#    --delete → make dst an exact mirror (⚠️ deletes! dry-run with -n first)

rsync -aHAX --delete --dry-run src/ dst/   # 1. look
rsync -aHAX --delete src/ dst/             # 2. commit
```

> [!danger] `rsync` و اسلش‌های انتهایی حتی از `cp` هم بدتر گاز می‌گیرند
> `rsync -a src dst/` می‌سازد `dst/src/…`؛ `rsync -a src/ dst/` `dst/` را با *محتوا* پر می‌کند. و `--delete` در **مقصد** حذف می‌کند — به مسیر اشتباه با یک بسط `~` نشانه بگیرید و یک home directory را حذف کرده‌اید. همیشه اول `--dry-run`؛ `--delete-delay` به‌علاوهٔ `--backup` یک شانس دوم می‌دهد.

> [!success] مرور
> `cp -r` کپی می‌کند ولی حفظ نمی‌کند — **`cp -a` کپی دایرکتوری است**. مراقب اسلش انتهایی و `-T` باشید. با `diff -r` + شمارش فایل + `stat` روی یک نمونه راستی‌آزمایی کنید. بالای چند گیگابایت، روی شبکه، یا وقتی به «این را یکسان کن» نیاز دارید، به `rsync -aHAX` (اول dry run) یا یک آرشیو `tar` سوییچ کنید.

---

**قبلی:** [[06 - rm, -i and -f - How Never to Delete by Accident]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]]

#linux/files/recursive-copy
