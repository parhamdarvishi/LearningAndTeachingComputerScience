---
title: rm، -i و -f - هرگز تصادفی حذف نکن
lang: fa
dir: rtl
chapter: 6
section: فایل‌ها، آرشیوها و درخت
tags:
  - linux
  - rm
  - safety
  - alias
  - trash
created: 2026-11-27
---

> [!abstract] فصل ۰۶ — فایل‌ها، آرشیوها و درخت
> `-i` می‌پرسد، `-f` اجبار می‌کند — و **`-rf` یک تفنگ پر با ضامن باز است**. این فصل هر ترکیب را نقشه‌برداری می‌کند (`-i`، `-I`، `-f`، `-v`، `-rf`)، با خروجی واقعی اثبات می‌کند که **`rm -i` درون یک دایرکتوری نجاتتان نمی‌دهد**، نشان می‌دهد چرا `alias rm='rm -r -f'` بدترین ایدهٔ این پوشه است (خواستنِ *aliasی که جابه‌جایی فایل را مانع حذف دائمی کند*)، و سپس دفاع واقعی را می‌سازد: یک سبد `trash-put`، `mv` به‌جای `rm`، `chattr +i` برای فایل‌هایی که هرگز نباید بمیرند، و «safe delete function» که حتی وقتی aliasها خاموش‌اند کار می‌کند.

# ۰۶ — `-i`، `-f` و هرگز تصادفی حذف نکردن

## ۱. flagها، به‌دقت

| Flag | می‌پرسد؟ | روی فایل ناموجود | روی دایرکتوری | روی فایل write-protected |
| ---- | -------- | ----------------- | -------------- | ------------------------- |
| `rm file` | نه | خطا، exit 1 | `cannot remove … Is a directory` | حذف می‌شود (فقط با `-i` می‌پرسد) |
| `rm -i file` | **بله** | خطا (پرسش هرگز نمایش داده نمی‌شود) | بدون `-r` رد می‌کند | **می‌پرسد** |
| `rm -f file` | **هرگز** | بی‌صدا، exit 0 | بدون `-r` رد می‌کند | بی‌صدا حذف می‌شود |
| `rm -r dir` | نه | — | **کل درخت حذف می‌شود** | حذف می‌شود |
| `rm -ri dir` | **برای هر تک ورودی** | — | برای هر فایل *و* هر دایرکتوری می‌پرسد | می‌پرسد |
| `rm -rf dir` | **هرگز** | بی‌صدا | کل درخت، بدون پرسش | بی‌صدا حذف می‌شود |
| `rm -I …` | یک‌بار، اگر بیش از ۳ فایل | بی‌صدا | بدون `-r` رد می‌کند | — |

> [!quote] تنها جمله‌ای که نیاز دارید
> **`-f` بر `-i` غلبه می‌کند.** رفتار `rm -i -f x` دقیقاً مثل `rm -f x` است: بدون پرسش. پس یک alias از `rm -rf` را نمی‌توان با *اضافه‌کردن* `-i` ایمن کرد — ترتیب مهم نیست، `-f` برنده است (در GNU coreutils، آخرین `-i`/`-f` روی خط فرمان برنده است؛ `-rf` یک کلمه است، پس `-f` ناگزیر آخر است).

```bash
rm -i -f keep.txt      # identical to:  rm -f keep.txt   → no prompt, file gone
```

## ۲. اثبات اینکه `-i` یک کمربند ایمنی نیست

> [!example] دو اجرای واقعی (Ubuntu 24.04، GNU coreutils)
> ```bash
> # 1. A single file: the prompt appears and 'n' saves it
> touch keep.txt
> printf 'n\n' | rm -i keep.txt
> # rm: remove regular empty file 'keep.txt'?
> ls keep.txt
> keep.txt                       ← saved
>
> # 2. A directory: the prompt is drowned by a flood of lines — and the answer runs out
> mkdir -p logs/2026/11 && touch logs/2026/11/a.log logs/2026/11/b.log
> printf 'n\n' | rm -ri logs
> # rm: descend into directory 'logs'?   ← one 'n' for HUNDREDS of questions
> ls -d logs
> logs                           ← saved only because our 'n' matched the first question
> ```

> [!danger] تلهٔ تعاملی در زندگی واقعی
> `rm -ri old-project/` را تایپ می‌کنید، ترمینال چهل پرسش می‌پرسد، یک `y` برای یک زیرشاخه **همه‌چیز داخلش را** بدون پرسش دیگری حذف می‌کند، و اگر `y` را نگه دارید (یا کیبورد تکرار کند) به همهٔ آن‌ها پاسخ داده‌اید. حالت تعاملی یک **سرعت‌گیر** است، نه یک نردهٔ محافظ. `-I` همان flagی است که مردم واقعاً منظورش هستند:
> ```bash
> rm -I *.log      # prompts exactly ONCE: "remove 37 arguments?" — then deletes them all
> ```

| Flag | برای چه بهتر است | چون |
| ---- | ---------- | ------- |
| `-i` | یک یا دو فایلی که خودتان نام‌بردید | پرسش دربارهٔ *همان* فایل است |
| `-I` | globها (`rm -I *.log`، `rm -rI build/`) | یک تأیید، سپس کار انبوه |
| `-f` | **فقط scriptها**، روی مسیرهایی که خودتان ساخته‌اید | هرگز روی مسیری که یک انسان تایپ کرده |

> [!warning] `rm` هرگز دربارهٔ دایرکتوری‌ها نمی‌پرسد
> `rm dir` با *«Is a directory»* شکست می‌خورد — خبر خوب. همان لحظه که `-r` اضافه می‌کنید، آن محافظت از بین می‌رود. هیچ حالت «بازگشتی اما محتاط» وجود ندارد؛ به همین دلیل runbookهای production از یک روش دو مرحله‌ای استفاده می‌کنند: اول `ls -R dir`، دوم `rm -r dir` — در **دو دستور جداگانه**، هرگز با `&&` به مسیری که همین حالا نگاهش نکرده‌اید وصل نشده.

## ۳. آناتومی فجایع

| دستور | واقعاً چه شد |
| ------- | ---------------------- |
| `rm -rf /` | `rm` مدرن رد می‌کند (`--preserve-root` پیش‌فرض است) — اما `rm -rf /*` **محافظت‌شده نیست** و به `/bin /boot /etc …` بسط می‌یابد |
| `rm -rf $DIR/` وقتی `DIR` خالی است | به `rm -rf /` (محافظت‌شده) یا `rm -rf *` در cwd اشتباه تبدیل می‌شود |
| `rm -rf "$DIR/"` وقتی `DIR=/home/me/src ` (فاصلهٔ انتهایی) | `/home/me/src` را حذف می‌کند **و** مسیری با فاصلهٔ انتهایی را مسلح می‌کند |
| `rm -rf ~/project /etc/nginx` (فاصلهٔ اضافه) | دو هدف: پروژه *و* config مربوط به nginx |
| `cd` شکست خورد، script ادامه یافت | `rm -rf build/*` در `$HOME` اجرا می‌شود |
| `find . -name '*.log' -delete` بدون `-name` | همه‌چیز را حذف می‌کند |

> [!danger] ستارهٔ نقل‌قول‌شده
> `rm -rf '*'` فایلی با نام واقعی `*` را حذف می‌کند (اگر وجود داشته باشد) و هیچ چیز دیگری — نقل‌قول تک جلوی بسط glob را می‌گیرد. `rm -rf *` **هر چیزی در دایرکتوری فعلی** را حذف می‌کند. یک جفت نقل‌قول تفاوت بین هیچ و همه‌چیز است:
> ```text
> $ rm -rf '*'; ls
> f1  f2  ...        ← still there (the glob never expanded)
> ```

> [!example] سه idiomatic دفاعی که در هر script کار می‌کند
> ```bash
> # 1. fail early, never run rm on an empty variable
> : "${BUILD_DIR:?refusing to delete an empty path}"
> rm -rf -- "$BUILD_DIR"
>
> # 2. work on a path you just proved
> [ -d "$BUILD_DIR" ] && [ -n "$(ls -A "$BUILD_DIR")" ] && rm -rf -- "$BUILD_DIR"
>
> # 3. dry run first — print what would be deleted
> find . -name '*.tmp' -print          # look at the list…
> find . -name '*.tmp' -delete         # …then delete
> ```
> `--` در `rm -rf -- "$dir"` می‌گوید *«پایان گزینه‌ها»*، تا دایرکتوری‌ای به نام `-rf` یا `--no-preserve-root` هرگز به‌عنوان flag خوانده نشود.

## ۴. `alias rm='rm -r -f'` — و چرا عکس آن چیزی است که می‌خواهید

درخواست در یادداشت‌های منبع همان reflexی است که هر admin دارد: *«alias `rm -r -f` تا جابه‌جایی‌ها مانع حذف دائمی شوند»*. دو مشکل با آن، و سپس نسخهٔ درست.

| نسخه | اثر |
| ------- | ------ |
| `alias rm='rm -r -f'` | ⛔ **بدترین گزینهٔ فایل**: هر `rm x` حالا بازگشتی و اجباری حذف می‌کند، `rm *.bak` به `rm -rf *.bak` تبدیل می‌شود، و یک typo در یک دایرکتوری کل آن را می‌خورد. ابزار را *مخرب‌تر* می‌کند و پرسش‌ها را حذف می‌کند. |
| `alias rm='rm -i'` | ✅ برای shell تعاملی یک کاربر خوب است: هر حذف می‌پرسد. نقطه‌ضعف: درون دایرکتوری‌ها (`-r`) اعمال نمی‌شود و در scriptها هم اعمال نمی‌شود. |
| `alias mv='mv -i'` + عادت *«به‌جای حذف به پوشهٔ trash منتقل کن»* | ✅✅ پاسخ واقعی به «جابه‌جایی مانع حذف دائمی می‌شود»: شما هیچ‌وقت حذف نمی‌کنید، **جابه‌جا می‌کنید**. چیزی برای بازیابی نیست، چیزی برای حسرت نیست. |

> [!example] عادت: جابه‌جا کن، حذف نکن
> ```bash
> # ~/.bashrc — an undo-able "delete"
> mkdir -p ~/trash
> del() { mv -v -- "$@" ~/trash/; }          # a FUNCTION, not an alias
> alias d='del'
> ```
> ```bash
> $ touch old-config.yml
> $ del old-config.yml
> renamed 'old-config.yml' -> '/home/parham/trash/old-config.yml'
> ```
> بازیابی `mv ~/trash/old-config.yml .` است — بدون `extundelete`، بدون وحشت. پوشه را ماهی یک بار عمداً خالی کنید: `ls ~/trash` سپس `rm -r ~/trash/*`.

> [!tip] `trash-put` نسخهٔ بسته‌بندی‌شدهٔ همین ایده است
> ```bash
> sudo apt install trash-cli
> trash-put report.txt        # → ~/.local/share/Trash/files/
> trash-list                  # what is in the basket
> trash-restore               # interactive restore
> trash-empty 30              # empty everything older than 30 days
> ```
> از spec مربوط به XDG Trash پیروی می‌کند، پس file managerهای دسکتاپ همان سبد را می‌بینند. `gio trash file` بدون بستهٔ اضافه روی سیستم‌های مبتنی بر GNOME همان کار را می‌کند.

> [!warning] یک alias یک سیاست نیست
> aliasها فقط در shell **تعاملی** زندگی می‌کنند (`.bashrc`)، و bash غیرتعاملی `expand_aliases` را **خاموش** دارد. یک `deploy.sh` که `rm -rf $DIR` را صدا می‌زند هرگز alias شما را نمی‌بیند. اگر محافظتی باید برای scriptها برقرار بماند، از یک **function که با `export -f` صادر شده**، یک script wrapper روی `PATH`، یا `-I`/`--`/`${VAR:?}` درون خود script استفاده کنید — مثل §۳.

```bash
# prove it yourself
bash -c 'alias rm="rm -i"; shopt expand_aliases'   # → expand_aliases  off
bash -c 'rm(){ command rm -i "$@"; }; touch z.txt; printf "n\n" | rm z.txt; ls z.txt'
# rm: remove regular empty file 'z.txt'?   →  z.txt   (a FUNCTION survives)
```

## ۵. آخرین خط دفاع: فایل را غیرقابل‌حذف کنید

`chattr +i` صفت **immutable** را روی inode تنظیم می‌کند. حتی `root` هم نمی‌تواند تا وقتی flag پاک نشده `rm`، `mv` یا چیزی به آن append کند — و همین آن را ابزار درست برای فایل‌های کلاس `/etc/shadow`، نشانگرهای backup، و «فایلی که شب جمعه هرگز نباید از دست بدهی» می‌کند.

```bash
sudo chattr +i important.conf     # lock
lsattr important.conf             # ----i---------e------- important.conf
sudo rm -f important.conf         # rm: cannot remove 'important.conf': Operation not permitted
sudo chattr -i important.conf     # unlock
sudo rm important.conf            # now it works
```

> [!warning] به فایل‌سیستم وابسته است، و به root بودن
> `chattr` به فایل‌سیستم **ext4 / xfs / btrfs** و به `CAP_LINUX_IMMUTABLE` نیاز دارد. روی tmpfs و vfat `Operation not supported` برمی‌گرداند، و روی **درایوهای WSL / Windows** (`/mnt/c`) یا برای کاربر عادی `Operation not permitted`. روی دیسک‌های واقعی Linux، به‌عنوان root استفاده کنید، و پیش از اعتماد با `lsattr` بررسی کنید.
> صفت‌های مرتبط: `+a` (فقط append — می‌توان به logها نوشت، هرگز قطعشان کرد)، `+A` (بدون به‌روزرسانی atime)، `+s` (حذف امن هر جا پشتیبانی شود).

## ۶. جدول تصمیم

| موقعیت | استفاده |
| --------- | --- |
| «فکر می‌کنم این آشغال است» | `trash-put x` **یا** `mv x ~/trash/` |
| «مطمئنم، یک فایل است که خودم نام‌بردم» | `rm -i x` |
| «این glob را حذف کن، بررسی‌اش کردم» | `rm -I *.log` |
| «این دایرکتوری build را حذف کن» | `ls -R build/` → `rm -r build/` (دو دستور) |
| «درون یک script» | `rm -rf -- "${DIR:?}"`، هرگز `$DIR/*` |
| «این هرگز نباید حذف شود» | `chattr +i` |
| «همین حالا هر چه حذف کردم را بازیابی کن» | نوشتن را متوقف کن، unmount کن، `testdisk` / `extundelete` — و دفعهٔ بعد `trash-put` |

> [!success] مرور
> `-f` بر `-i` می‌چربد؛ `-i` برای دایرکتوری‌ها بی‌فایده است (به همین دلیل `-I` وجود دارد)؛ `-rf` یک اقدام عمدی است، نه پیش‌فرض. یک alias `rm='rm -r -f'` تله است، یک alias `rm='rm -i'` یک سرعت‌گیر است، و **جابه‌جایی به trash به‌علاوهٔ `chattr +i` برای فایل دست‌نخورده** سیستم ایمنی واقعی است. هر script `${VAR:?}`، `--`، و یک dry run با `-print` پیش از `-delete` می‌گیرد.

---

**قبلی:** [[05 - cp, mv, rm - Moving Around Safely]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]]

#linux/files/safety
