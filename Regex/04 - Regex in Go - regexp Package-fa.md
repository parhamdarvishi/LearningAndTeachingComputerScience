---
title: Regex در Go — پکیج regexp
lang: fa
dir: rtl
chapter: 4
section: زبان‌ها
tags:
  - regex
  - golang
  - go
created: 2026-12-19
---

> [!abstract] فصل ۰۴ — زبان‌ها
> پکیج **`regexp`** در Go از روی طراحی متفاوت است: **RE2** را پیاده می‌کند، موتوری *با زمان خطی* که **نمی‌تواند backtrack کند** — و بنابراین **بدون lookahead، بدون lookbehind، بدون backreference** است. در عوض تضمین می‌گیرید: یک تطبیق هرگز زمان نمایی نمی‌گیرد، پس regex روی ورودی نامعتمد ایمن است. این یادداشت، ترجمهٔ Go مبانی است — به‌همراه راه‌حل‌های جایگزین برای قابلیت‌هایی که RE2 ندارد.

# ۰۴ — Regex در Go

## ۱. یک‌بار compile، در سطح package

```go
import "regexp"

var emailRe = regexp.MustCompile(`[\w.+-]+@[\w-]+(?:\.[\w-]+)+`)
```

| سازنده | رفتار |
| ----------- | --------- |
| `regexp.MustCompile(pattern)` | روی الگوی بد panic می‌کند — برای الگوهای **سطح package / startup** |
| `regexp.Compile(pattern)` | `(*Regexp, error)` برمی‌گرداند — برای الگوهای از **ورودی کاربر / config** |

> [!tip] raw stringها دوست شما هستند
> `` `\d+` `` یک رشتهٔ raw literal در Go است — بدون escape بک‌اسلش، بدون `\\d`. برای هر الگویی که خودش بک‌تک ندارد از بک‌تک استفاده کنید.

## ۲. نقشهٔ API

| متد | برمی‌گرداند |
| ------ | ------- |
| `re.MatchString(s)` | `bool` |
| `re.FindString(s)` | اولین مطابقت، `""` اگر نباشد |
| `re.FindStringSubmatch(s)` | `[]string` — تطبیق کامل + گروه‌ها |
| `re.FindAllString(s, -1)` | `[]string` — همهٔ مطابقت‌ها (`-1` = بدون محدودیت) |
| `re.FindAllStringSubmatch(s, -1)` | `[][]string` — همهٔ مطابقت‌ها با گروه‌ها |
| `re.FindStringIndex(s)` / `FindAllStringIndex` | آفست‌های بایت `[start, end]` |
| `re.ReplaceAllString(s, repl)` | `string` |
| `re.ReplaceAllStringFunc(s, f)` | `string` — جایگزینی با callback |
| `re.Split(s, -1)` | `[]string` |
| `re.SubexpNames()` | نام گروه‌ها (`""` برای unnamed) |

```go
re := regexp.MustCompile(`(?P<user>\w+)@(?P<host>[\w.]+)`)
m := re.FindStringSubmatch("parham@example.com")   // ["parham@example.com", "parham", "example.com"]
```

> [!warning] شیء `Match` وجود ندارد
> هیچ تایپ `Match` وجود ندارد. `FindStringSubmatch` یک slice خام برمی‌گرداند که index `0` آن کل تطبیق و `1..n` گروه‌هاست. برای گروه‌های **نام‌دار**، نام‌ها را zip کنید:
> ```go
> for i, name := range re.SubexpNames() {
>     if name != "" { fmt.Printf("%s=%s\n", name, m[i]) }
> }
> ```

## ۳. چه چیزی را RE2 **پشتیبانی نمی‌کند**

| قابلیت | وضعیت در `regexp` Go | راه‌حل جایگزین |
| ------- | --------------------- | ---------- |
| Lookahead `(?=…)` / `(?!…)` | ❌ | دو الگو، یا capture کردن و بررسی بخش بعدی |
| Lookbehind `(?<=…)` / `(?<!…)` | ❌ | prefix را capture و نادیده بگیرید، یا رشته را slice کنید |
| Backreferenceها `\1` | ❌ | هر دو بخش را match و در Go مقایسه کنید |
| گروه‌های نام‌دار `(?P<name>…)` | ✅ | — |
| Non-greedy `*?`، `+?` | ✅ | — |
| Flagهای inline `(?i)`، `(?m)`، `(?s)` | ✅ | — |
| Unicode classها `\p{L}` | ✅ | — |

```go
// ❌ در Go compile نمی‌شود — RE2 lookahead ندارد
// regexp.MustCompile(`^(?=.*\d)[A-Za-z\d]{4,8}$`)

// ✅ دو بررسی به‌جای آن
pwdLen := regexp.MustCompile(`^[A-Za-z\d]{4,8}$`)
pwdDigit := regexp.MustCompile(`\d`)
ok := func(s string) bool { return pwdLen.MatchString(s) && pwdDigit.MatchString(s) }
```

> [!info] چرا این محدودیت وجود دارد
> RE2 regex را به‌صورت یک **اتوماتای متناهی** شبیه‌سازی می‌کند: زمان مطابقت **خطی نسبت به اندازهٔ ورودی** است، مهم نیست الگو چقدر شیطانی باشد. موتورهای backtracking (.NET، Python، PCRE) روی الگوهای ساده سریع‌ترند اما بدترین حالت **نمایی** دارند — همان دستهٔ باگ‌های *ReDoS*. Go چند قابلیت را با یک تضمین سخت معاوضه کرد. برای مقایسهٔ کامل به **[[01 - What is Regex and Common Metacharacters]]** نگاه کنید.

## ۴. Flagهای inline و case-insensitivity

```go
ci := regexp.MustCompile(`(?i)error`)     // error، ERROR، Error
ml := regexp.MustCompile(`(?m)^error`)    // ^ = شروع هر خط
re := regexp.MustCompile(`(?s)a.b`)       // . با \n مطابقت می‌کند
```

> [!warning] Flagها بخشی از الگوی compileشده‌اند
> برخلاف C#/Python، Go **هیچ آرگومان option** برای `Compile` ندارد. هر flag به‌صورت **inline** نوشته می‌شود: `(?i)`، `(?m)`، `(?s)`، `(?U)` (جابجایی greedy/lazy). یک flag به بقیهٔ الگو اعمال می‌شود، یا وقتی به‌صورت `(?i:…)` نوشته شود به یک گروه.

## ۵. Replace — سینتکس `${name}` است

```go
date := regexp.MustCompile(`(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})`)
fmt.Println(date.ReplaceAllString("2026-12-16", "${d}/${m}/${y}"))   // 16/12/2026

digits := regexp.MustCompile(`\d+`)
fmt.Println(digits.ReplaceAllString("abc123def456", "#"))            // abc#def#
fmt.Println(digits.ReplaceAllStringFunc("a1b22", func(s string) string {
    return "[" + s + "]"
}))                                                                   // a[1]b[22]
```

> [!info] `$1` و `${name}` هر دو کار می‌کنند
> `$1` فرم شماره‌ای است؛ `${name}` وقتی لازم است که نام با حروف ادامه یابد. `$$` یک دلار literal است. در Go **نمی‌توانید** `\1` را در replacement استفاده کنید — آن یک backreference است که RE2 ندارد.

## ۶. Split، quote کردن literalها، و آفست‌های بایت

```go
regexp.MustCompile(`\s*,\s*`).Split("a, b ,c", -1)   // ["a" "b" "c"]
regexp.QuoteMeta(`1.2.3+a`)                          // `1\.2\.3\+a` — برای جست‌وجوی literal
re.FindAllStringIndex(text, -1)                      // آفست‌های بایت، نه rune
```

> [!warning] آفست‌ها، آفست **بایت** هستند
> `FindStringIndex` موقعیت‌ها را در **بایت** برمی‌گرداند؛ برای متن غیر-ASCII (فارسی، emoji) `s[start:end]` همچنان کار می‌کند، اما محاسبات روی موقعیت‌ها و `len()` بایت‌محور است. وقتی کاراکتر می‌شمارید با `[]rune(s)` تبدیل کنید.

> [!example] پکیج `strings` اغلب از regex بهتر است
> ```go
> strings.Contains(s, "TODO")        // نه regexp.MatchString(`TODO`, s)
> strings.Split(line, ",")           // ساده‌تر از regexp برای تقسیم‌های ساده
> strings.HasPrefix(s, "http://")    // سریع‌تر و واضح‌تر از `^http://`
> ```
> از `regexp` برای الگوهایی استفاده کنید که **به** semantics الگو نیاز دارند — alternation، quantifierها، classها. برای کار literal از `strings` استفاده کنید.

## ۷. جایی که regex ابزار اشتباه است

- **HTML / JSON / XML / CSV** — `encoding/json`، `encoding/xml`، `encoding/csv`، `html/template`. کتابخانهٔ استاندارد Go parser دارد؛ از آن‌ها استفاده کنید.
- **اعتبارسنجی یک RFC پیچیده** — regex دروازهٔ اول است، نه اعتبارسنج.
- **`time.Parse` برای تاریخ‌ها** — `regexp` مطابقت می‌دهد، `time.Parse("2006-01-02", s)` اعتبارسنجی می‌کند.

> [!success] خلاصهٔ فصل
> `regexp` = RE2: **زمان خطی، بدون lookahead، بدون backreference**. با `MustCompile` در سطح package، `Compile` برای ورودی کاربر compile کنید. رشته‌ها به‌صورت slice برای تطبیق‌ها، `SubexpNames` برای گروه‌های نام‌دار، flagهای inline `(?i)(?m)(?s)`، جایگزینی `${name}`. چون نمی‌تواند backtrack کند، هرگز به timeout نیاز ندارید.

---

**قبلی:** [[03 - Regex in Python - re Module]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Regex101 - The Online Debugger]]

#regex/languages/go

