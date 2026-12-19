---
title: Cheat Sheet و Gotchaها
lang: fa
dir: rtl
chapter: 6
section: مرجع
tags:
  - regex
  - cheatsheet
  - gotchas
created: 2026-12-19
---

> [!abstract] فصل ۰۶ — مرجع
> یک صفحه برای نگاه کردن وسط کار: جدول tokenها، **همان کار در سه زبان کنار هم**، و **gotchaهایی** که همه را گاز می‌گیرند. این را به‌عنوان مرجع سریع بعد از خواندن فصل‌های ۰۱–۰۵ استفاده کنید.

# ۰۶ — Cheat Sheet و Gotchaها

## ۱. Tokenها در یک جدول

| Token | معنا | Token | معنا |
| ----- | ------- | ----- | ------- |
| `.` | هر کاراکتر (نه `\n`) | `\b` | مرز کلمه |
| `\d` `\D` | رقم / غیررقم | `\B` | نه مرز |
| `\w` `\W` | کاراکتر کلمه / نه کلمه | `^` `$` | شروع / پایان |
| `\s` `\S` | فضای خالی / نه | `\|` | alternation |
| `[abc]` | class | `( … )` | گروه capture |
| `[^abc]` | class منفی | `(?: … )` | گروه غیر-capturing |
| `[a-z]` | range | `(?= … )` | lookahead |
| `*` | ۰ یا بیشتر (greedy) | `(?! … )` | lookahead منفی |
| `+` | ۱ یا بیشتر (greedy) | `(?<= … )` | lookbehind |
| `?` | ۰ یا ۱ | `(?<! … )` | lookbehind منفی |
| `*?` `+?` | نسخه‌های lazy | `(?<name> … )` | گروه نام‌دار (.NET، Go) |
| `{n}` `{n,}` `{n,m}` | شمارش‌ها | `(?P<name> … )` | گروه نام‌دار (Python، Go) |

## ۲. همان پنج کار در C#، Python و Go

### (a) پیدا کردن همهٔ تطبیق‌ها

```csharp
foreach (Match m in Regex.Matches(text, @"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"))
    Console.WriteLine(m.Value);
```
```python
for m in re.finditer(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", text):
    print(m.group())
```
```go
re := regexp.MustCompile(`[\w.+-]+@[\w-]+(?:\.[\w-]+)+`)
for _, s := range re.FindAllString(text, -1) { fmt.Println(s) }
```

### (b) اولین تطبیق با گروه‌های نام‌دار

```csharp
var m = Regex.Match("2026-12-16", @"(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})");
Console.WriteLine($"{m.Groups["y"].Value}/{m.Groups["m"].Value}/{m.Groups["d"].Value}");
```
```python
m = re.search(r"(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})", "2026-12-16")
print(m.group("y"), m.group("m"), m.group("d"))
```
```go
re := regexp.MustCompile(`(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})`)
m := re.FindStringSubmatch("2026-12-16")     // m[1], m[2], m[3]
```

### (c) جایگزینی با یک backreference

| زبان | کد |
| -------- | ---- |
| C# | `Regex.Replace(s, @"(\w)(\d)", "$2$1")` |
| Python | `re.sub(r"(\w)(\d)", r"\2\1", s)` |
| Go | `regexp.MustCompile("(\\w)(\\d)").ReplaceAllString(s, "${2}${1}")` |

### (d) اعتبارسنجی کل رشته

| زبان | کد |
| -------- | ---- |
| C# | `Regex.IsMatch(s, @"^\d{4}-\d{2}-\d{2}$")` |
| Python | `re.fullmatch(r"\d{4}-\d{2}-\d{2}", s) is not None` |
| Go | `regexp.MustCompile("^\\d{4}-\\d{2}-\\d{2}$").MatchString(s)` |

> [!info] تطبیق کامل همان الگو با `^…$` است
> `^…$` صریح قابل‌حمل است — و در .NET `$` همچنین **قبل از یک newline انتهایی** مطابقت می‌کند! وقتی منظورتان *قطعاً پایان* است از `\z` (`\Z` در Python) یا `\z` در Go استفاده کنید، یا در Python از `re.fullmatch`.

## ۳. همان کار، کنار هم: «شمارهٔ موبایل ۱۱ رقمی»

| گام | C# | Python | Go |
| ---- | -- | ------ | -- |
| compile | `var r = new Regex(@"^09\d{9}$");` | `r = re.compile(r"^09\d{9}$")` | `r := regexp.MustCompile("^09\\d{9}$")` |
| تست | `r.IsMatch(s)` | `bool(r.match(s))` | `r.MatchString(s)` |
| static یک‌بار | `Regex.IsMatch(s, @"^09\d{9}$")` | `re.fullmatch(r"09\d{9}", s)` | `regexp.MustCompile("^09\\d{9}$").MatchString(s)` |

## ۴. Gotchaها — فهرستی که بعدازظهرتان را نجات می‌دهد

| # | Gotcha | راه‌حل |
| - | ------ | --- |
| 1 | `.` با `\n` مطابقت نمی‌کند | *dotall* را فعال کنید (`RegexOptions.Singleline` / `re.S` / `(?s)`) |
| 2 | `^`/`$` فقط کل رشته را anchor می‌کنند | *multiline* را فعال کنید (`RegexOptions.Multiline` / `re.M` / `(?m)`) |
| 3 | `.*` greedy کل خط را می‌خورد | از `.*?` یا `[^"]+` استفاده کنید |
| 4 | `re.match` ≠ `re.search` | `match` در ابتدا anchored است — از `search` برای پیدا کردن هر جا استفاده کنید |
| 5 | `\1` در یک replacement پایتونی که با رقم دنبال می‌شود | از `\g<1>` / `\g<name>` استفاده کنید |
| 6 | فراموش کردن `r"…"` در Python | `\d` در یک رشتهٔ معمولی به کاراکتر کنترلی تبدیل می‌شود |
| 7 | جست‌وجوی literal با `.` `+` `[` `$` | escape کنید یا `Regex.Escape` / `re.escape` / `regexp.QuoteMeta` |
| 8 | Go: lookahead / lookbehind / backreference بی‌صدا ناممکن است | RE2 ندارد — به دو الگو تقسیم کنید |
| 9 | `\d` / `\w` در Python به‌طور پیش‌فرض Unicode‌اند، نه ASCII | `re.ASCII` یا `[0-9]` |
| 10 | `$` در .NET قبل از `\n` انتهایی مطابقت می‌کند | `\z` برای پایان واقعی |
| 11 | `foreach (var x in Regex.Matches(...))` مقدار `object` است | متغیر حلقه را `Match` تایپ کنید |
| 12 | الگویی که داخل یک حلقه compile شده | `Regex` / `re.compile` را به یک field ببرید بالا |
| 13 | الگوی تأمین‌شده توسط کاربر بدون timeout | .NET: timeout با `TimeSpan`؛ Python: ماژول `regex`؛ Go: لازم نیست |
| 14 | Quantifierهای تودرتو `^(a+)+$` روی ورودی نامعتمد | **ReDoS** — الگو را ساده کنید، timeout اضافه کنید، اندازهٔ ورودی را محدود کنید |
| 15 | استفاده از regex روی HTML / JSON / XML | از یک parser استفاده کنید |

> [!danger] Catastrophic backtracking در یک مثال
> `^(a+)+$` در برابر `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaa!"` (۳۰ تا a + `!`) روی یک موتور backtracking **ثانیه تا ساعت** طول می‌کشد: تعداد راه‌های تقسیم ۳۰ تا a به‌صورت نمایی رشد می‌کند. .NET می‌تواند timeout بدهد (`TimeSpan`)، Python **نمی‌تواند** (`re` استاندارد)، Go اصلاً نمی‌تواند تحت تأثیر قرار بگیرد (RE2).
> ```csharp
> var re = new Regex(@"^(a+)+$", RegexOptions.None, TimeSpan.FromMilliseconds(500));
> try { re.IsMatch(input); } catch (RegexMatchTimeoutException) { /* رد کن */ }
> ```

## ۵. وقتی regex کافی است — و وقتی نیست

| از regex استفاده کن | از regex استفاده نکن |
| --------- | ---------------- |
| اعتبارسنجی **شکل** (تلفن، شبه-IP، شبه-تاریخ) | e-mail، URL، HTML کامل بر اساس RFC |
| **استخراج** از log (`\d+\.\d+\.\d+\.\d+`) | پارس کردن JSON / XML / CSV |
| جست‌وجو & **جایگزینی** در متن / کد | نوشتن یک tokenizer کامل |
| Lex کردن یک DSL کوچک | پارس امنیت-محور |

> [!success] خلاصهٔ فصل
> Metacharacterها واژگان‌اند؛ quantifierها و flagها گرامر؛ گروه‌ها حافظه؛ **lookaround** همان lookaround؛ و **flavour** تعیین می‌کند کدام‌شان وجود دارند. در C#، regex برابر `System.Text.RegularExpressions` با یک timeout است؛ در Python برابر `re` با raw stringها؛ در Go برابر `regexp` (RE2) با قابلیت‌های کمتر و یک تضمین زمان خطی. هر الگو را در **[regex101.com](https://regex101.com/)** با flavour درست بررسی کنید و لینک share را کنار کد ذخیره کنید.

---

**قبلی:** [[05 - Regex101 - The Online Debugger]] · **فهرست:** [[00 - Index]]

#regex/reference/cheatsheet

