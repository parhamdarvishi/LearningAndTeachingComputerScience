---
title: Regex در C# — کلاس Regex
lang: fa
dir: rtl
chapter: 2
section: زبان‌ها
tags:
  - regex
  - csharp
  - dotnet
created: 2026-12-19
---

> [!abstract] فصل ۰۲ — زبان‌ها
> .NET regex را در **`System.Text.RegularExpressions`** می‌گذارد. موتور **backtracking** است و API غنی‌ترین از میان این سه است: helperهای static برای یک‌خطی‌ها، یک `Regex` نمونه‌ای که یک‌بار برای مسیرهای hot compile می‌کنید، **گروه‌های نام‌دار**، **lookbehind/lookahead**، و پارامتر **timeout**. این یادداشت، ترجمهٔ C# هر مبنای فصل قبل است.

# ۰۲ — Regex در C#

## ۱. دو نقطهٔ ورود

| راه | امضا | چه وقت استفاده کنید |
| --- | --------- | ----------- |
| **Static** | `Regex.IsMatch(input, pattern)` · `Regex.Match` · `Regex.Matches` | الگو یک‌بار استفاده می‌شود — فریم‌ورک درونش cache می‌کند |
| **Instance** | `new Regex(pattern, options)` → `.IsMatch()`، `.Match()`، `.Matches()`، `.Replace()`، `.Split()` | الگو **در یک حلقه** استفاده می‌شود یا در runtime پیکربندی می‌شود |

```csharp
using System.Text.RegularExpressions;
```

> [!tip] رشته‌های verbatim با `@` را ترجیح دهید
> `@"\d+"` همان الگوی `"\\d+"` است — رشته‌های verbatim بک‌اسلش‌ها را خوانا نگه می‌دارند. فقط `"` با `""` escape می‌شود.

## ۲. IsMatch / Match / Matches / Replace / Split

```csharp
var text = "parham@example.com, orders@shop.org, bad@@x.com";

Regex.IsMatch("abc123", @"\d+");                 // true
Regex.Match(text, @"[\w.+-]+@[\w-]+(?:\.\w+)?");  // اولین Match: Value، Index، Length
Regex.Matches(text, @"\w+@\w+").Count;            // همهٔ مطابقت‌ها
Regex.Replace("a1b22", @"\d+", "#");             // "a#b#"
Regex.Split("a, b ,c", @"\s*,\s*");              // ["a", "b", "c"]
```

`Match` یک **value** است — وقتی چیزی مطابقت نکند، `Success == false` و `Value == ""`.

```csharp
var m = Regex.Match("abc", @"\d+");
Console.WriteLine(m.Success);   // False
Console.WriteLine(m.Value);     // "" — هرگز null نیست
```

## ۳. Groupها، گروه‌های نام‌دار و مجموعهٔ `Groups`

```csharp
var re = new Regex(@"(?<user>\w+)@(?<host>[\w.]+)");
var m = re.Match("parham@example.com");
Console.WriteLine(m.Groups["user"].Value);   // parham
Console.WriteLine(m.Groups["host"].Value);   // example.com
Console.WriteLine(m.Groups[0].Value);         // کل تطبیق — group 0 همیشه خود match است
```

پیمایش روی همهٔ matchها:

```csharp
foreach (Match x in Regex.Matches("a1 b22", @"(\w)(\d+)"))
    Console.WriteLine($"{x.Groups[1].Value}:{x.Groups[2].Value}");
// a:1
// b:22
```

> [!warning] `Regex.Matches` در قدمت تایپ `var` برابر `IEnumerable<Match>` نیست
> `Regex.Matches` یک `MatchCollection` برمی‌گرداند که `IEnumerable` (غیر-generic) پیاده می‌کند. با `var` در کد قدیمی باید با `foreach (Match x in …)` حلقه بزنید — نوشتن `foreach (var x in …)` به شما `object` می‌دهد. از تایپ صریح `Match` استفاده کنید.

## ۴. Replace با backreferenceها

```csharp
// جابجایی اجزای تاریخ: 2026-12-16 → 16/12/2026
Regex.Replace("2026-12-16", @"(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})", "${d}/${m}/${y}");

// فرم شماره‌ای
Regex.Replace("a1", @"(\w)(\d)", "$2$1");     // "1a"
```

> [!info] `$1` در برابر `${1}`
> `$1` یک ارجاع به **group** است. `${name}` فرم آکولاددار است که وقتی نام به یک حرف می‌رسد لازم است (`${d}x` ≠ `$dx`). برای `$` literal در replacement از `$$` استفاده کنید.

## ۵. Optionها — آن‌هایی که واقعاً استفاده می‌کنید

| Option | اثر |
| ------ | ------ |
| `RegexOptions.IgnoreCase` | case-insensitive (`(?i)`) |
| `RegexOptions.Multiline` | `^`/`$` در هر خط (`(?m)`) |
| `RegexOptions.Singleline` | `.` با `\n` مطابقت می‌کند (`(?s)`) |
| `RegexOptions.IgnorePatternWhitespace` | فاصله‌ها و کامنت‌های `#` را نادیده بگیر (`(?x)`) |
| `RegexOptions.Compiled` | IL را برای یک نمونهٔ long-lived compile کن (هزینهٔ JIT یک‌بار) |
| `RegexOptions.CultureInvariant` | مطابقت به culture فعلی وابسته نباشد |
| `RegexOptions.ExplicitCapture` | فقط گروه‌های نام‌دار capture کنند — `( )` می‌شود `(?: )` |

```csharp
var safe = new Regex(@"\d+",
    RegexOptions.Compiled | RegexOptions.CultureInvariant,
    TimeSpan.FromSeconds(1));          // ← محافظ ReDoS
```

> [!tip] برای الگوهای تأمین‌شده توسط کاربر همیشه timeout بگذارید
> `new Regex(pattern, RegexOptions.None, TimeSpan.FromSeconds(1))` به‌جای آویزان‌کردن همیشگی یک thread، `RegexMatchTimeoutException` پرتاب می‌کند. همچنین وقتی الگو در compile time معلوم است از `[GeneratedRegex]` (source generator) استفاده کنید — سریع‌تر از `RegexOptions.Compiled` است و هزینهٔ startup ندارد.

## ۶. Group‌ها با نام، با index، و «مطابقت داشت؟»

```csharp
var m = new Regex(@"(\d{4})-(\d{2})-(\d{2})").Match("2026-12-16");
Console.WriteLine(m.Success);                 // True
Console.WriteLine(m.Groups[1].Value);         // 2026
Console.WriteLine(m.Groups.Count);            // 4 — group 0 + سه capture

// گروهی که شرکت نکرد:
var opt = new Regex(@"(a)?b").Match("b");
Console.WriteLine(opt.Groups[1].Success);     // False
```

> [!example] الگوهای عملی که به‌طور ساختاری ایمن‌اند
> ```csharp
> // شبه-email (عمداً ساده — RFC 5322 یک هیولاست)
> var email = new Regex(@"^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$", RegexOptions.IgnoreCase);
> // شمارهٔ موبایل ۱۱ رقمی
> var mobile = new Regex(@"^09\d{9}$");
> // شبه-IPv4 با بررسی range برای هر octet
> var ip = new Regex(@"^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$");
> ```

## ۷. جایی که regex ابزار اشتباه است

- **فرمت‌های ساختاریافته** (HTML، JSON، XML، CSV با quote) — از `JsonSerializer`، `XmlDocument`، یک کتابخانهٔ CSV استفاده کنید. regex `.*` روی HTML یک anti-pattern شناخته‌شده است.
- **email در «RFC 5322 strict»** — شکل را با regex اعتبارسنجی کنید، وجود را با یک گام mail-verification.
- **پیمایش‌های تکراری در مسیر hot** — `string.IndexOf`، `char.IsDigit`، `string.Split` و دوستان را ترجیح دهید؛ خطی و بدون allocation هستند.
- **ورودی نامعتمد + quantifierهای تودرتو** — `^(a+)+$` روی یک رشتهٔ طولانی یک **ReDoS** است؛ timeout آخرین خط دفاعی شماست.

> [!success] خلاصهٔ فصل
> `System.Text.RegularExpressions` helperهای static، یک `Regex` نمونهٔ compileشده، گروه‌های نام‌دار، `Regex.Escape`، flagهای option و یک timeout به شما می‌دهد. زبان الگو همان **دیالکت backtracking استاندارد .NET** است — `\d`، `\b`، `(?=…)`، `(?<!…)`، `(?<name>…)` همه کار می‌کنند.

---

**قبلی:** [[01 - What is Regex and Common Metacharacters]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Regex in Python - re Module]]

#regex/languages/csharp

