---
title: vi و vim
lang: fa
dir: rtl
chapter: 19
section: ویرایشگر
tags:
  - linux
  - vim
  - vi
  - editor
created: 2026-11-27
---

> [!abstract] فصل ۱۹ — ویرایشگر
> `vi` روی **هر** ماشین Linux هست، از جمله یک کانتینر ۲۰ مگابایتی که هیچ چیز دیگری در آن نیست. یک ویرایشگر **modal** است: همان کلیدها در حالت‌های *normal*، *insert*، *visual* و *command* معنی‌های متفاوت می‌دهند — و همین است که ده دقیقه اول خصمانه به نظر می‌رسد و بعد ساعت‌ها نجاتتان می‌دهد. این فصل چهار حالت، ۳۰ دستوری که ۹۵٪ کار را پوشش می‌دهند، **تاریخچه** (`undo`، `:earlier`، تاریخچهٔ جستجوی `/`)، `vimrc`ای که متمدنش می‌کند، و مسیر خروج از تلهٔ کلاسیک را می‌دهد.

# ۱۹ — `vi` / `vim`

## ۱. چهار حالت، یک ویرایشگر

```text
                  i  a  o  I  A  O
   ┌────────────┐ ───────────────▶ ┌────────────────┐
   │   NORMAL   │                  │     INSERT     │
   │ (default)  │ ◀─────────────── │  (typing text) │
   └────────────┘        Esc       └────────────────┘
      │      │
  v V Ctrl-V  │ :
      ▼       ▼
 ┌─────────┐ ┌───────────┐
 │ VISUAL  │ │  COMMAND  │   :w  :q  :wq  :q!  :s///  :%s///g
 │ select  │ │  (ex)     │   :e  :set  :!cmd  :earlier
 └─────────┘ └───────────┘
```

| حالت | آن‌جا هستید تا… | ورود با | خروج با |
| ---- | ----------------- | ---------- | ---------- |
| **normal** | جابه‌جا شوید، حذف، کپی، paste کنید | `Esc` | `i a o …` یا `:` |
| **insert** | متن تایپ کنید | `i`، `a`، `o`، `I`، `A`، `O` | `Esc` |
| **visual** | متن انتخاب کنید | `v` (کاراکتر)، `V` (خط)، `Ctrl-V` (بلوک) | `Esc` |
| **command** (ex) | ذخیره، خروج، جایگزینی، اجرای یک shell | `:` | `Enter` |

> [!danger] دنبالهٔ فرار «در vim گیر کرده‌ام»
> ۱. **`Esc`** را بزنید (دو بار، تا مطمئن شوید در حالت normal هستید).
> ۲. **`:q!`** را تایپ کنید و `Enter` — **بدون** ذخیره خارج شوید.
> ۳. اگر می‌گوید *«No write since last change»*، `:q` زده‌اید — `!` برای همین است.
> ۴. `:wq` (یا `ZZ` در حالت normal) ذخیره **و** خروج می‌کند؛ `:x` همان چیز است.
> هر چیزی پیش از `Esc` تایپ کردید تا وقتی بدون ذخیره خارج نشوید از دست نمی‌رود — پس حرکت امن همیشه این است: `Esc`، نگاه کن، سپس تصمیم بگیر.

## ۲. ۳۰ دستوری که ۹۵٪ کار را پوشش می‌دهند

### حرکت (حالت normal)

| کلید | حرکت |
| --- | ----- |
| `h j k l` | چپ، پایین، بالا، راست |
| `w` / `b` | **کلمهٔ** بعدی / قبلی |
| `0` / `^` / `$` | ابتدای خط / اولین کاراکتر غیرفاصله / انتهای خط |
| `gg` / `G` | اولین / آخرین خط |
| `42G` یا `:42` | خط ۴۲ |
| `Ctrl-d` / `Ctrl-u` | نیم‌صفحه پایین / بالا |
| `%` | پرش به براکت منطبق |
| `{` / `}` | پاراگراف قبلی / بعدی (بلوک جداشده با خط خالی) |

### ویرایش

| کلید | کار |
| --- | ------ |
| `i` / `a` | درج قبل / بعد از cursor |
| `I` / `A` | درج در ابتدای خط / انتهای خط |
| `o` / `O` | باز کردن خط جدید پایین / بالا |
| `x` / `X` | حذف کاراکتر زیر / قبل از cursor |
| `dd` / `5dd` | حذف خط / پنج خط |
| `dw` / `d$` | حذف کلمه / تا انتهای خط |
| `yy` / `5yy` | yank (کپی) خط / پنج خط |
| `p` / `P` | paste بعد / قبل |
| `u` / `Ctrl-r` | **undo** / **redo** |
| `.` | **تکرار آخرین تغییر** — بهترین کلید در vim |
| `r` / `R` | جایگزینی یک کاراکتر / حالت جایگزینی |
| `cw` | تغییر کلمه (حذف + درج) |
| `>>` / `<<` | indent / unindent خط |
| `J` | join کردن خط بعدی |
| `~` | تغییر case یک کاراکتر |
| `guu` / `gUU` | کل خط کوچک / بزرگ |
| `>>` با visual | indent کردن یک انتخاب |

> [!tip] `[count] + [operator] + [motion]` کل زبان است
> `3dd` = حذف ۳ خط، `d2w` = حذف ۲ کلمه، `y$` = کپی تا انتهای خط، `caw` = تغییر یک کلمه، `5>>` = indent ۵ خط، `d}` = حذف تا پاراگراف بعدی. الگو را یاد بگیرید، نه دستورها را: **count · verb · target**.
> و `.` آخرین تغییر را هر جای دیگر تکرار می‌کند — یک typo را یک بار درست کنید، سپس `n` (تطابق بعدی) و `.` (تکرار) در صد خط.

## ۳. جستجو، جایگزینی، و حالت command

| دستور | انجام می‌دهد |
| ------- | ---- |
| `/word` `Enter` | جستجوی رو به جلو (`n` بعدی، `N` قبلی) |
| `?word` `Enter` | جستجوی رو به عقب |
| `*` | جستجوی کلمهٔ زیر cursor |
| `:s/old/new/` | جایگزینی اولین مورد در این **خط** |
| `:%s/old/new/g` | جایگزینی **هر** مورد در فایل |
| `:%s/old/new/gc` | …و **تأیید** هر کدام |
| `:1,20s/old/new/g` | فقط خط‌های ۱–۲۰ |
| `:'<,'>s/old/new/g` | فقط انتخاب visual |
| `:w` / `:w file` | ذخیره / ذخیره به‌عنوان |
| `:q` / `:q!` / `:wq` / `:x` / `ZZ` | خروج / خروج اجباری / نوشتن+خروج |
| `:e!` | بازخوانی فایل، دور ریختن تغییرات |
| `:set nu` / `:set nonu` | شماره‌های خط روشن / خاموش |
| `:set ff=unix` | تبدیل CRLF → LF (فصل ۱۷) |
| `:!cmd` | اجرای یک دستور shell |
| `:r !cmd` | **درج** خروجی دستور زیر cursor |

```text
:%s/http:\/\//https:\/\//g        ← escape the slashes, or use another delimiter
:%s#http://#https://#g            ← same thing, readable
```

## ۴. تاریخچه — بخشی که مطالب منبع دربارهٔ آن می‌پرسد

`vim` **شش** تاریخچه دارد، و همان‌ها آن را به یک نشست تبدیل می‌کنند، نه یک دفترچهٔ یادداشت.

| تاریخچه | کجا | چطور استفاده شود |
| ------- | ----- | ------------- |
| **undo tree** | `u`، `Ctrl-r` | `u` عقب، `Ctrl-r` جلو |
| **سفر در زمان** | `:earlier 10m`، `:later 30s`، `:earlier 5` | پرش به فایل همان‌طور که ده دقیقه / پنج تغییر پیش بود |
| **undo پایدار** | `set undofile` | undo پس از بستن فایل زنده می‌ماند (`~/.vim/undodir`) |
| **تاریخچهٔ جستجو** | `/` سپس `↑`/`↓` | استفادهٔ مجدد از الگوهای قبلی |
| **تاریخچهٔ دستور** | `:` سپس `↑` → `q:` | `q:` بافری از همهٔ دستورهای `:` گذشته را باز می‌کند — یکی را ویرایش و دوباره اجرا کنید |
| **registerها** | `"1p`، `":0p` | تاریخچهٔ yank/delete، یک register به ازای هر `dd` |
| **`viminfo` / `shada`** | `~/.viminfo`، `~/.local/state/nvim/shada` | markها، registerها و تاریخچه در بین نشست‌ها |

```vim
" the three lines that make history actually useful
set undofile                 " persistent undo
set undodir=~/.vim/undodir   " …stored here (mkdir it once)
set viminfo='100,<100,s10,h  " remember 100 files, 100 lines of registers
```

> [!warning] فایل swap تور ایمنی شماست، نه یک مزاحم
> `E325: ATTENTION — Found a swap file` یعنی vim **هنوز همان فایل را جای دیگری ویرایش می‌کند** (یا crash کرد). `.file.swp` را کورکورانه حذف **نکنید**. گزینه‌های پیشنهادی `Open Read-Only`، `Edit anyway`، `Recover`، `Quit` هستند. **`R`ecover** را انتخاب کنید، سپس `:w`، سپس فایل swap را حذف کنید. همین راهی است که کار ذخیره‌نشده‌تان را بعد از قطع SSH برمی‌گردانید — فصل crash recovery هر داستان «vim نجاتم داد».

## ۵. یک `.vimrc` که ارزش تایپ‌کردن دارد

```vim
set nocompatible            " vi compatibility OFF — this must be first
syntax on
set number relativenumber   " absolute + relative line numbers (jump with 5j)
set mouse=a                 " scroll and click in a terminal
set smartcase ignorecase    " /error finds Error too, /Error is exact
set incsearch hlsearch      " search as you type, highlight all hits
set expandtab tabstop=4 shiftwidth=4   " spaces, 4 wide
set autoindent
set wrap linebreak
set undofile                " history across sessions
set clipboard=unnamedplus   " yank to the system clipboard (needs vim-gtk/vim-x11)
set backspace=indent,eol,start
set wildmenu                " tab-completion for :commands and files
```

| پرسش `vi`-در-برابر-`vim` | |
| --------------------------- | --- |
| `/usr/bin/vi` روی Debian/Ubuntu | اغلب symlink به `vim.basic` (یا به `nvi` روی بعضی BSDها) |
| `vim.tiny` | build مینیمال: بدون syntax highlight، بدون `+clipboard`، بدون `:earlier` |
| `sudo apt install vim` | build تقریباً کامل؛ `vim-nox` یا `vim-gtk3` `+python3`، `+clipboard` را اضافه می‌کنند |
| «`vi` روی سرور من `vim` نیست» | `update-alternatives --config vi`، یا فقط `vim` را صریح اجرا کنید |
| `:help` | راهنمای **کامل** — `:help :earlier`، `:help registers`، `:help undofile` |

> [!success] مرور
> چهار حالت (`Esc` خانه است)، **count · verb · target** (`3dd`، `d2w`، `%s/a/b/gc`)، `.` برای تکرار، `u` / `Ctrl-r` برای undo، `:earlier 10m` برای سفر در زمان، `:wq` / `:q!` برای خروج، و یک `.vimrc` با `nocompatible`، `number`، `expandtab`، `undofile`. از `E325` با **`Recover`** نجات پیدا کنید، هرگز با حذف اول فایل swap.

---

**قبلی:** [[18 - grep and Regular Expressions]] · **فهرست:** [[00 - Index]] · **بعدی:** [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]]

#linux/editor/vim
