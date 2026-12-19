---
title: Regex101 — debugger آنلاین
lang: fa
dir: rtl
chapter: 5
section: ابزارها
tags:
  - regex
  - tools
  - regex101
  - debugging
created: 2026-12-19
---

> [!abstract] فصل ۰۵ — ابزارها
> **[regex101.com](https://regex101.com/)** همان کارگاه است: یک الگو تایپ کنید، یک متن paste کنید، و ببینید **هر token توضیح داده می‌شود**، **هر گروه capture highlight می‌شود**، **چرا یک تطبیق شکست خورد**، و **رنگ‌های الگو همان‌طور که cursor را جابه‌جا می‌کنید**. همچنین دقیقاً به dialect زبان شما حرف می‌زند — `PCRE2`، `JavaScript`، `Python`، `Golang`، `.NET (C#)`، `Java`، `Rust`، `POSIX ERE/BRE`. یک‌بار یاد بگیریدش، و debug کردن regex از حدس‌زدن خارج می‌شود.

# ۰۵ — regex101.com

## ۱. چیدمان صفحه

```text
+---------------------------------------------------------------+
|  /  pattern  / flags        Flavor: [ Python ]                |  <- نوار بالا
+------------------------------+--------------------------------+
|  TEST STRING                 |  EXPLANATION                   |
|  متن خود را این‌جا paste کنید  |  هر token، یک خط               |
|  -- مطابقت‌ها highlight --    |  - REGULAR EXPRESSION          |
|  [Substitution] [Extraction] |  - MATCH INFORMATION (groups)  |
|  [Unit Tests] [Regex Tools]  |  - QUICK REFERENCE (tokens)    |
+------------------------------+--------------------------------+
```

| پنل | برای چه است |
| ----- | -------------- |
| **Test String** | متن ورودی شما. مطابقت‌ها highlight می‌شوند؛ **سبز** = تطبیق کامل، **آبی/نارنجی** = گروه‌های capture |
| **Explanation** | تجزیهٔ token-به-token الگوی شما با موقعیت دقیق *match* و فهرست captureها |
| **Match Information** | فهرست **هر تطبیق** با گروه‌های `0..n`، نام‌ها، start/end، طول |
| **Quick Reference** | یک cheat sheet از سینتکس token — پنلی که هنگام یادگیری باز نگه می‌دارید |
| **Regex Tools** | Substitution، Extraction، **Unit Tests**، debugger، converter، code generator، benchmark |
| **Library** | الگوهای جامعه — یک *نقطهٔ شروع*، هرگز کپی کورکورانه |
| **Flavor selector** | موتور را انتخاب کنید، و assistant فقط سینتکس آن را می‌پذیرد |

## ۲. اول از همه، flavor درست را انتخاب کنید

| کد شما | Flavor در regex101 |
| --------- | ------------------ |
| C# / .NET | **.NET (C#)** |
| Python | **Python** |
| Go | **Golang** |
| Java | **Java** |
| Rust | **Rust** |
| PHP / nginx / بیشتر ابزارهای CLI | **PCRE2 (PHP)** |
| `grep -E` / `sed -E` (Linux) | **POSIX ERE** |
| `grep` / `sed` (basic) | **POSIX BRE** |
| JavaScript / TypeScript | **JavaScript** |

> [!warning] الگویی که در یک flavor کار می‌کند ممکن است در دیگری بشکند
> Go (`Golang`) lookahead `(?=…)` را رد می‌کند؛ Python lookbehind با عرض متغیر را رد می‌کند؛ `.NET` `(?<name>…)` را می‌پذیرد، Python به `(?P<name>…)` نیاز دارد. **همیشه flavor را به زبان خودتان تغییر دهید** پیش از آن‌که الگو را به کد کپی کنید.

> [!tip] چرا flavor حتی برای یک الگوی «ساده» مهم است
> `\d` در Python Unicode-aware است، در Go فقط ASCII، و `\w` هم باز فرق دارد. آنچه محلی روی regex101 با flavor اشتباه match می‌شود ممکن است در production **match نشود**.

## ۳. پنل Explanation — الگو را دوباره بخوانید

این الگو را تایپ کنید: `(?P<user>\w+)@(?P<host>[\w.]+)` — و پنل Explanation الگو را **token به token** نشان می‌دهد:

| Token | توضیح |
| ----- | ----------- |
| `(?P<user>` | گروه capture نام‌دار `user` |
| `\w+` | یک یا بیشتر کاراکتر کلمه |
| `)` | پایان گروه |
| `@` | `@` literal |
| `(?P<host>[\w.]+)` | گروه نام‌دار `host`: یک یا بیشتر حرف/رقم/نقطه |

روی یک token در الگو کلیک کنید و test string به مطابقت آن اسکرول می‌کند — سریع‌ترین راه برای پاسخ به *«کدام بخش الگو متنم را می‌خورد؟»*.

> [!example] رنگ‌ها ابزار debug هستند
> - **خط زیرین سبز** = تطبیق کامل
> - **آبی / نارنجی** = captureها، یک رنگ به‌ازای هر گروه
> - **قرمز** = tokenی که در تلاش فعلی مطابقت نکرد
> - **زرد** = یک quantifier در حال backtrack است
>
> **«Highlight Match»** و **«Colour Code»** را در settings (آیکون چرخ‌دنده، بالا راست) روشن کنید — debug روی highlighter اتفاق می‌افتد، نه در متن explanation.

## ۴. Match Information و درخت گروه‌ها

پنل **Match Information** هر تطبیق را این‌طور فهرست می‌کند:

```text
Match 1 — 9..27 parham@example.com
  Group 0:  9..27  parham@example.com
  Group 1:  9..15  parham           [user]
  Group 2: 16..27  example.com      [host]
```

این همان داده‌ای است که از `m.Groups["user"].Value` / `m.group("user")` / `m[1]` می‌گیرید — جایی است که **شماره‌گذاری گروه‌ها را تأیید** می‌کنید پیش از آن‌که `$1`، `\1` یا `Groups[1]` را در کد hard-code کنید.

> [!tip] Copy as code — و بعد بخوانیدش
> **Regex Tools → Code Generator** کد آمادهٔ C#، Python یا Go **با escape درست و سینتکس گروه درست برای flavor انتخاب‌شده** تولید می‌کند. از آن به‌عنوان نقطهٔ شروع استفاده کنید، و الگو را در کد واقعی به یک نمونهٔ compileشده/`static readonly` تبدیل کنید.

## ۵. Substitution، Extraction و Unit Tests

| ابزار | چه می‌کند | چرا مهم است |
| ---- | ------------ | ------------ |
| **Substitution** | `s/…/…/flags` — متن بعد از جایگزینی را نشان می‌دهد | `$1` / `${name}` / `\g<name>` را قبل از shipping تست کنید |
| **Extraction** | فهرست آنچه گروه‌ها capture کردند | شماره‌گذاری گروه‌ها را برای یک خط log بررسی کنید |
| **Unit Tests** | نام + ورودی + تطبیق مورد انتظار به‌ازای هر case | یک regex را به یک artifact **تست‌شده-رجیستری** تبدیل می‌کند — لینک share را commit کنید |
| **Debugger** (فقط PCRE2) | تصویر گام‌به‌گام از رد backtracking | راهی برای *فهمیدن* catastrophic backtracking |
| **Converter** | الگو + flagها را بین flavorها تطبیق می‌دهد | انتقال الگو از JavaScript به Python |

> [!example] Unit Tests — عادتی که بیشترین وقت را نجات می‌دهد
> ۱. **یک** مثال به‌ازای هر سناریو paste کنید: مقدار معتبر، مقدار نامعتبر، edge case، رشتهٔ `null`/خالی.
> ۲. تطبیق مورد انتظار (یا `no match`) را در هر تست بگذارید.
> ۳. لینک را share کنید — در توضیح PR زندگی می‌کند و خوانندگان آینده می‌بینند *چرا* الگو این‌طور نوشته شده.

## ۶. ذخیره، اشتراک و کتابخانه

- **Save** الگو را در حساب شما ذخیره می‌کند؛ **Share** لینکی به یک snapshot دائمی می‌سازد.
- **Library** الگوهای جامعه (email، URL، date، IPv4…) را دارد — بخوانید، بفهمید، هرگز کورکورانه paste نکنید: خیلی‌ها مستند شده‌اند که برای RFC سخت‌گیر *غلط* هستند.
- در یک تیم، **لینک share در regex101 همان specification است**: الگویی در PR بدون لینک، یک ادعای تست‌نشده است.

> [!danger] secretها را paste نکنید
> رشتهٔ تستی که paste می‌کنید روی سرور ذخیره و در لینک share قابل‌مشاهده است. هرگز **آدرس‌های واقعی email، tokenها، رمزها، connection stringها یا logهای production** را در یک صفحهٔ ذخیره/شدهٔ regex101 نگذارید.

## ۷. یک workflow پنج‌دقیقه‌ای

۱. **flavor را** به زبان خود تنظیم کنید (نوار بالا).
۲. **یک مثال واقع‌گرایانه** را در *Test String* paste کنید.
۳. الگو را **تکه‌به‌تکه** بنویسید؛ بعد از هر تکه highlighter را بررسی کنید.
۴. وقتی tokenی آن‌طور که انتظار دارید عمل نکرد **Explanation** را باز کنید.
۵. درخت **Match Information** را ببینید — *آن* شماره‌گذاری گروه‌های شماست.
۶. جایگزینی را در **Substitution** با سینتکس دقیق `$1` / `${name}` / `\g<name>` / `${name}` زبان خود تست کنید.
۷. caseهای بد و edge caseها را به **Unit Tests** اضافه کنید.
۸. **Share** کنید و لینک را در کامنت کد / PR کنار الگو paste کنید.

> [!tip] Quick Reference را باز نگه دارید
> پنل **Quick Reference** یک cheat sheet از tokenهاست: `[abc]`، `[^abc]`، `\d`، `\s`، `\w`، `\b`، `(?:…)`، `{m,n}`، `^`، `$` … خواندن این فهرست کنار الگو سریع‌تر از حفظ کردن اولش یاد می‌دهد.

> [!success] خلاصهٔ فصل
> regex101 همان **debugger + spec + regression test** برای یک الگوست: انتخاب flavor، highlighter زنده، explanation token-به-token، درخت match، پیش‌نمایش substitution، unit testها، code generator، و لینک‌های قابل‌اشتراک. همه‌چیز از فصل‌های قبل را می‌شود آن‌جا در چند ثانیه بررسی کرد — و عادت *همیشه* لینک کردن snapshot regex101 چیزی است که یک regex که امروز کار می‌کند را از یکی که سال بعد هم کار می‌کند جدا می‌کند.

---

**قبلی:** [[04 - Regex in Go - regexp Package]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Cheat Sheet and Gotchas]]

#regex/tools/regex101

