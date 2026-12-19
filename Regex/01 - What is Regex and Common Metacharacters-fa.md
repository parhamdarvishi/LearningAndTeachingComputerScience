---
title: Regex چیست و metacharacterهای رایج
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - regex
  - foundations
  - metacharacters
created: 2026-12-19
---

> [!abstract] فصل ۰۱ — مبانی
> یک **regular expression (regex)** یک زبان کوچک برای توصیف یک **مجموعه از رشته‌ها** است. یک *pattern* می‌نویسید، موتور regex در متن شما می‌گردد و پاسخ می‌دهد: «این بخش مطابقت دارد؟». این یادداشت **پایه** است: این‌که regex واقعاً چیست، چه موتورهایی آن را اجرا می‌کنند، و **metacharacterهایی** که ۹۵٪ مواقع استفاده خواهید کرد.

# ۰۱ — Regex چیست و metacharacterهای رایج

## ۱. regex چه هست — و چه نیست

| regex **هست** | regex **نیست** |
| ------------ | ---------------- |
| یک **pattern** که مجموعه‌ای از رشته‌ها را توصیف می‌کند (`\d{3}` = هر سه رقم) | یک parser — HTML، JSON یا C# را نمی‌فهمد |
| پیمایش سریع و تقریباً خطی وقتی درست استفاده شود | یک برد عملکردی رایگان — الگوهای بد backtrack می‌کنند |
| در **همهٔ** زبان‌ها موجود است: C# `System.Text.RegularExpressions`، Python `re`، Go `regexp` | بایت‌به‌بایت قابل‌حمل — dialectها فرق دارند (`\d`، lookaround، named groupها) |

> [!info] مدل ذهنی
> یک regex **یک‌بار compile** و بعد **بارها run** می‌شود. در C# این `new Regex(pattern)` است؛ در Python `re.compile(pattern)`؛ در Go `regexp.MustCompile(pattern)`. در startup compile کنید، نه داخل یک حلقه.

## ۲. دو چیزی که باید جدا کنید: *چه* و *چه‌قدر*

یک regex **atomها** دارد (چه کاراکتری می‌تواند بیاید) و **quantifierها** (چند بار).

```text
c[ao]ts?\d+
- [ao]  : دقیقاً یک از a یا o
- t     : literal t
- s?    : حرف اختیاری s
- \d+   : یک یا بیشتر رقم
```

آن یک الگو با `cat`، `cats1`، `cot`، `cots2026`، … مطابقت دارد و با چیز دیگری نه.

## ۳. cheat sheet مربوط به metacharacterها

| Meta | معنا | مثال | مطابقت با |
| ---- | ------- | ------- | ------- |
| `.` | **هر** کاراکتر به‌جز newline (پیش‌فرض) | `a.c` | `abc`، `a1c`، `a c` |
| `\d` / `\D` | رقم / غیررقم | `\d{4}` | `2026` |
| `\w` / `\W` | کاراکتر کلمه `[A-Za-z0-9_]` / عکسش | `\w+` | `hello_1` |
| `\s` / `\S` | فضای خالی / غیرفضا | `\s+` | فاصله‌ها، tabها |
| `\b` / `\B` | **مرز** کلمه / نه مرز | `\bcat\b` | `cat`، نه `category` |
| `^` / `$` | شروع / پایان رشته (یا خط با `m`) | `^[ \t]*$` | یک خط خالی |
| `[abc]` | **class** — یکی از این‌ها | `[aeiou]` | `a` |
| `[^abc]` | class منفی | `[^0-9]+` | `abc` |
| `[a-z]` | range داخل یک class | `[A-Za-z0-9]` | یک حرف‌عددی |
| `\` | **escape** کردن کاراکتر بعدی | `\.` | یک نقطهٔ literal |
| `\|` | **alternation** — چپ یا راست | `cat\|dog` | `cat`، `dog` |
| `( )` | **group** (و capture) | `(ab)+` | `abab` |
| `(?: )` | group **غیر-capturing** | `(?:ab)+` | `abab`، بدون capture |
| `*` `+` `?` | ۰+ / ۱+ / ۰ یا ۱ | `\d+` | `123` |
| `{n}` `{n,}` `{n,m}` | دقیق / حداقل / بین | `\d{2,4}` | `12`، `1234` |

> [!warning] نقطه «هر چیزی» نیست
> به‌طور پیش‌فرض `.` با `\n` **مطابقت نمی‌کند**. flag مربوط به *singleline / dotall* را فعال کنید (در بیشتر موتورها `s`، در C# `RegexOptions.Singleline`، در Python `re.S`، در Go `(?s)`) تا مطابقت کند. برعکس، `^` و `$` فقط کل رشته را anchor می‌کنند تا *multiline* (`m`) را فعال کنید.

## ۴. Greedy در برابر lazy — اولین باگ واقعی

Quantifierها **greedy** هستند: `+` تا جای ممکن می‌گیرد و بعد کاراکترها را فقط تا حدی که لازم است پس می‌دهد.

```text
text:    <a><b>
<.*>     ->  <a><b>      (greedy: همه را خورد)
<.*?>    ->  <a>         (lazy:   در اولین بستن می‌ایستد)
```

یک `?` پس از یک quantifier (`*?`، `+?`، `??`، `{n,m}?`) اضافه کنید تا **lazy** شود — «تا حد ممکن کم».

> [!tip] قاعدهٔ سرانگشتی
> از quantifierهای **lazy** استفاده کنید وقتی الگو توسط چیزی محدود شده (`".*?"`، `<.*?>`)، و **greedy** وقتی *آخرین* وقوع را می‌خواهید. اگر هیچ‌کدام درست به نظر نمی‌رسد، احتمالاً به‌جایش `[^"]+` (یک class منفی) لازم دارید — سریع‌تر و قابل‌پیش‌بینی‌تر است.

## ۵. Anchorها، مرزها و تلهٔ «literal escapeشده»

```text
^12\.34$       دقیقاً با "12.34" مطابقت دارد — به \. دقت کنید
\bcat\b        "cat" به‌عنوان یک کلمهٔ کامل؛ نه "category"، نه "concat"
^\s*#         یک خط کامنت در یک فایل config (فاصلهٔ ابتدایی + #)
```

> [!danger] جست‌وجوی یک literal که کاراکترهای regex دارد
> `1.2.3`، `a+b`، `[INFO]`، `C++`، `$100` برای یک موتور regex **literal نیستند**. یا آن‌ها را escape کنید (`1\.2\.3`) یا از helper مربوط به **quote/escape** موتور استفاده کنید: `Regex.Escape` در C#، `re.escape` در Python، `regexp.QuoteMeta` در Go.

## ۶. گروه‌های capture در یک دقیقه

پرانتزها دو کار می‌کنند: **group** و **remember**.

```text
(\d{4})-(\d{2})-(\d{2})      روی 2026-12-16
 group 1 = 2026,  group 2 = 12,  group 3 = 16
```

گروه‌های نام‌دار کد را خوانا می‌کنند — C# `(?<year>\d{4})`، Python `(?P<year>\d{4})`، Go `(?P<year>\d{4})`.

> [!example] همان سه الگو، سه زبان
> ```csharp
> // C#
> var date = new Regex(@"(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})");
> var m = date.Match("2026-12-16");
> Console.WriteLine($"{m.Groups["y"].Value} {m.Groups["m"].Value} {m.Groups["d"].Value}");
> ```
> ```python
> # Python
> import re
> m = re.search(r"(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})", "2026-12-16")
> print(m.group("y"), m.group("m"), m.group("d"))
> ```
> ```go
> // Go
> re := regexp.MustCompile(`(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})`)
> m := re.FindStringSubmatch("2026-12-16")
> // m[1] = "2026", m[2] = "12", m[3] = "16"
> ```

## ۷. Flagهایی که باید بلد باشید

| Flag | C# | Python | Go | اثر |
| ---- | -- | ------ | -- | ------ |
| case-insensitive | `RegexOptions.IgnoreCase` | `re.I` | `(?i)` | `error` = `ERROR` |
| multiline (`^`/`$` به‌ازای هر خط) | `RegexOptions.Multiline` | `re.M` | `(?m)` | `^error` هر خطی را پیدا می‌کند |
| dotall (`.` با `\n` مطابقت می‌کند) | `RegexOptions.Singleline` | `re.S` | `(?s)` | `.` از میان خطوط می‌گذرد |
| نادیده‌گرفتن فاصله و کامنت | `RegexOptions.IgnorePatternWhitespace` | `re.X` | `(?x)` | الگوهای چندخطی خوانا |

> [!tip] regex خوانا، regex قابل‌نگهداری است
> flag مربوط به `x` اجازه می‌دهد یک الگوی طولانی را با کامنت به چند خط تقسیم کنید. یک‌بار با آن flag compile کنید به‌جای debug کردن یک الگوی تک‌خطی ۲۰۰ کاراکتری.

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Regex in CSharp - Regex Class]]

#regex/foundations

