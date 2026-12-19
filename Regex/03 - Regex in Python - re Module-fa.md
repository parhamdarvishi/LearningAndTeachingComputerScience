---
title: Regex در Python — ماژول re
lang: fa
dir: rtl
chapter: 3
section: زبان‌ها
tags:
  - regex
  - python
created: 2026-12-19
---

> [!abstract] فصل ۰۳ — زبان‌ها
> regex در Python در ماژول استاندارد **`re`** زندگی می‌کند. idiomها کمی با .NET فرق دارند: **raw stringها** (`r"…"`)، توابع سطح-ماژول که از یک cache داخلی استفاده می‌کنند، `re.compile` برای مسیرهای hot، **`match` در برابر `search`**، و تفاوت ظریف بین `re.match` (anchored در ابتدا) و `re.search` (هر جا).

# ۰۳ — Regex در Python

## ۱. raw stringها — همیشه

```python
import re

pattern = r"\d+"          # ✓ raw string: بک‌اسلش به موتور regex می‌رسد
pattern = "\\d+"          # همان چیز، ولی خواناتر نیست
```

> [!warning] `"\d"` در یک رشتهٔ معمولی
> در رشته‌های غیر-raw، Python اول escapeها را تفسیر می‌کند: `"\n"` یک newline است، `"\b"` یک backspace. `r"\b"` همان مرز کلمهٔ regex است که می‌خواستید. برای **هر** الگو از `r"…"` استفاده کنید.

## ۲. نقشهٔ توابع

| تابع | برمی‌گرداند | رفتار |
| -------- | ------- | --------- |
| `re.search(p, s)` | `Match` یا `None` | اولین مطابقت **در هر جا** |
| `re.match(p, s)` | `Match` یا `None` | مطابقت **در ابتدا** (مثل `^p`) |
| `re.fullmatch(p, s)` | `Match` یا `None` | **کل** رشته باید مطابقت کند |
| `re.findall(p, s)` | list از `str` / tuple | همهٔ مطابقت‌های غیرهم‌پوشان |
| `re.finditer(p, s)` | iterator از `Match` | همهٔ مطابقت‌ها با موقعیت |
| `re.sub(p, repl, s)` | `str` | جایگزینی |
| `re.split(p, s)` | list | تقسیم بر اساس مطابقت‌ها |
| `re.compile(p, flags)` | `Pattern` | شیء compileشده — دوباره استفاده کنید |

```python
text = "Contact: parham@example.com, orders@shop.org"

re.search(r"[\w.+-]+@[\w.-]+", text).group()      # 'parham@example.com'
re.match(r"Contact", text).group()                # 'Contact'
re.fullmatch(r"\d{4}-\d{2}-\d{2}", "2026-12-16")  # Match (کل رشته)
re.findall(r"\d+", "a1 b22 c333")                 # ['1', '22', '333']
re.sub(r"\d+", "#", "a1 b22")                     # 'a# b#'
re.split(r"\s*,\s*", "a, b ,c")                   # ['a', 'b', 'c']
```

> [!info] `match()` anchored است، `search()` نه
> این تک‌سورپرایز رایج‌ترین است. `re.match(r"\d", "abc1")` مقدار `None` است؛ `re.search(r"\d", "abc1")` یک `Match`. اگر «شروع با» مدنظرتان بود، از `re.match` یا `^` استفاده کنید.

## ۳. شیءهای Match — group، groups، groupdict، start

```python
m = re.search(r"(?P<user>\w+)@(?P<host>[\w.]+)", "parham@example.com")
m.group()        # 'parham@example.com'   (پیش‌فرض: group 0)
m.group("user")  # 'parham'
m.group(1)       # 'parham'  — فرم positional
m.groups()       # ('parham', 'example.com')
m.groupdict()    # {'user': 'parham', 'host': 'example.com'}
m.start(), m.end(), m.span()   # 0 18 (0, 18)
```

گروه‌های نام‌دار در Python به‌صورت **`(?P<name>…)`** هستند (حرف P برای Python)؛ .NET و Go از `(?<name>…)` استفاده می‌کنند.

```python
for m in re.finditer(r"[\w.+-]+@[\w.-]+", text):
    print(m.start(), m.group())
```

> [!tip] `findall` و گروه‌ها
> وقتی الگو **یک** گروه دارد، `findall` همان گروه را برمی‌گرداند؛ با **دو یا بیشتر** tuple برمی‌گرداند:
> `re.findall(r"(\w)(\d+)", "a1 b22")` → `[('a', '1'), ('b', '22')]`
> وقتی هم کل تطبیق *و* هم گروه‌ها را می‌خواهید، از `finditer` استفاده کنید.

## ۴. Flagها — فرم‌های کوتاه

| Flag | کوتاه | اثر |
| ---- | ----- | ------ |
| `re.IGNORECASE` | `re.I` | case-insensitive |
| `re.MULTILINE` | `re.M` | `^`/`$` به‌ازای هر خط |
| `re.DOTALL` | `re.S` | `.` با `\n` مطابقت می‌کند |
| `re.VERBOSE` | `re.X` | نادیده‌گرفتن فاصله + کامنت‌های `#` |
| `re.ASCII` | `re.A` | `\w`، `\d`، `\s` فقط ASCII (وگرنه پیش‌فرض Unicode) |

```python
re.search(r"^error", "Line1\nERROR here", re.I | re.M)   # Match
re.search(r"^a.b$", "a\nb", re.S)                        # Match
```

> [!warning] Python 3 به‌طور پیش‌فرض Unicode است
> `\d` با ارقام عربی-هندی مطابقت می‌کند، `\w` با حروف فارسی، `\s` با بیش از `[ \t\n]`. اگر دادهٔ ASCII پردازش می‌کنید و classهای ASCII می‌خواهید، `re.ASCII` (`re.A`) بدهید یا از classهای صریح `[0-9]`، `[A-Za-z0-9_]` استفاده کنید.

## ۵. compile — و چرا باید

```python
EMAIL = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", re.I)

EMAIL.search(text)
EMAIL.findall(text)
EMAIL.sub("…", text)
```

> [!info] cache
> `re.search(r"…", s)` دروناً ۵۱۲ الگوی آخر را cache می‌کند، پس توابع سطح-ماژول برای اسکریپت‌ها خوب‌اند. برای **کد کتابخانه‌ای و حلقه‌ها**، `re.compile` قصد را صریح می‌کند و از جست‌وجوی cache پرهیز.

## ۶. Replace با گروه‌ها و توابع

```python
# backreferenceهای positional با \1 … \9 و نام‌دار با \g<name>
re.sub(r"(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})", r"\g<d>/\g<m>/\g<y>", "2026-12-16")
# → '16/12/2026'

re.sub(r"(\w)(\d)", r"\2\1", "a1")        # '1a'

# یک تابع Match می‌گیرد و جایگزین را برمی‌گرداند
re.sub(r"\d+", lambda m: str(int(m.group()) * 2), "a1 b22")   # 'a2 b44'
```

> [!warning] `\1` در replacement هم کار می‌کند — اما `\g<1>` بدون ابهام است
> `\1` به‌عنوان backreference خوانده می‌شود؛ `\g<1>` (یا `\g<name>`) وقتی کاراکتر بعدی رقم باشد جان سالم به در می‌برد. هر وقت گروه با متنی دنبال می‌شود از `\g<…>` استفاده کنید.

## ۷. Lookaround، بدون conditional و جزئیات «بدون possessive»

```python
# lookahead: 4..8 کاراکتر، حداقل یک رقم
pwd = re.compile(r"^(?=.*\d)[A-Za-z\d]{4,8}$")
bool(pwd.match("abcd1"))     # True
bool(pwd.match("abcdef"))    # False

# lookbehind: فقط عرض ثابت
re.search(r"(?<=@)\w+", "parham@example.com").group()   # 'example.com'

# negative lookahead: کلمه‌ای که «ing» بعدش نیست
re.findall(r"\b\w+\b(?!ing)", "do doing read reading")
```

> [!info] Python group اتمی / quantifier possessive ندارد
> `(?>…)` و `*+` (و همچنین lookbehind با عرض متغیر و `timeout=`) در `re` استاندارد **نیستند**. آن‌ها در ماژول شخص‌سوم `regex` هستند: `pip install regex` سپس `import regex as re` — یک superset کامل. وقتی باید در برابر catastrophic backtracking دفاع کنید از آن استفاده کنید.

## ۸. جایی که regex ابزار اشتباه است

- **HTML/JSON/XML** — از `html.parser`، `BeautifulSoup`، `json.loads`، `xml.etree.ElementTree` استفاده کنید.
- **پارس کردن عدد، مسیر، تاریخ** — `datetime.strptime`، `pathlib`، `int()` امن‌ترند.
- **Catastrophic backtracking** — Python روی `re` **هیچ timeoutی ندارد**. الگویی مثل `^(a+)+$` روی `"aaaa…a!"` **مفسر را آویزان می‌کند** (GIL بدترش می‌کند). `re` را فقط با الگوهای محتاطانه استفاده کنید، یا `regex` با `timeout=`.

> [!success] خلاصهٔ فصل
> `re` به شما `search`/`match`/`fullmatch`، `findall`/`finditer`، `sub`/`split`، `compile`، گروه‌های نام‌دار `(?P<name>…)`، lookaround و flagها را می‌دهد. یادتان باشد: raw stringها، `match` anchored است، Unicode به‌طور پیش‌فرض، و هیچ timeout داخلی نیست.

---

**قبلی:** [[02 - Regex in CSharp - Regex Class]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Regex in Go - regexp Package]]

#regex/languages/python

