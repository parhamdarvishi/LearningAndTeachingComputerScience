---
title: Container — پرسش و پاسخ
lang: fa
dir: rtl
chapter: 5
section: Containerها
tags:
  - c4-model
  - container
  - faq
  - nuance
created: 2026-11-15
---

> [!abstract] فصل ۵ — Containerها
> سه سؤال تکرارشونده درباره abstraction container: **یک web application یک container است یا دو تا؟**، **آیا JAR / assembly / DLL یک container است؟**، و **آیا data serviceهای hosted (مثل S3، RDS، Azure SQL) باید به‌عنوان system مدل شوند یا container؟**

# ۵ — Container — پرسش و پاسخ

## پرسش ۱ — web applicationها: یک container یا دو تا؟

> [!question] یک web application یک container است یا دو تا؟
> **دو container است.**

> [!info] چرا دو تا
> بخش **server-side** (API / application رندر‌شده در server) و بخش **client-side** (single-page application که در browser اجرا می‌شود) **process‌های متفاوتی** هستند، **جداگانه deploy می‌شوند** و **روی machineهای متفاوتی اجرا می‌شوند**. بر اساس آزمون «آیا آن را جداگانه restart / scale می‌کنم؟» در [[03 - Container]]، پاسخ برای هر دو بله است — پس دو container هستند.

> [!example] در یک container diagram
> ```text
> [Person] ──► SP Application [Container: Blazor WASM]
>                    │ makes API calls
>                    ▼
>              API Application [Container: ASP.NET Core]
> ```

## پرسش ۲ — آیا JAR، assembly، DLL یا module یک container است؟

> [!question] آیا یک Java JAR، C# assembly، DLL، module و غیره یک container است؟
> **معمولاً نه.**

> [!quote] تمایز
> یک container یک **construct زمان اجرا (runtime construct)** است، مثل یک application؛ در حالی که **فایل‌های Java JAR، assemblyهای C#، DLLها، moduleها** برای **سازمان‌دهی code در داخل آن applicationها** استفاده می‌شوند.

| مصنوع | Runtime construct؟ | Level در C4 |
| -------- | ------------------ | ----------- |
| یک **application / API process** | ✅ بله | **Container** |
| یک **database** | ✅ بله | **Container** |
| یک **JAR / DLL / assembly / NuGet package** | ❌ نه — *load* می‌شود | **Code** (یا یک دغدغهٔ packaging) |
| یک **module** (F#، Haskell، Java module) | ❌ نه — گروه‌بندی منطقی | **Component** یا **Code** |

> [!warning] تعداد artifactها به ازای هر container orthogonal است
> اینکه componentها چطور بسته‌بندی می‌شوند — **یک component در برابر چند component به ازای هر JAR file، DLL، shared library و غیره** — یک **orthogonal concern** است. می‌توانید آن را بدون تغییر architecture عوض کنید. اجازه ندهید انتخاب‌های packaging به diagram نشت کند.

## پرسش ۳ — آیا data storage serviceها باید system باشند یا container؟

> [!question] آیا سرویس‌هایی مثل Amazon S3، Amazon RDS، Azure SQL Database یا یک CDN باید به‌عنوان software system نمایش داده شوند یا container؟
> **با آن‌ها مثل container رفتار کنید** — چون بخش جدایی‌ناپذیری از software architecture شما هستند، حتی اگر در جای دیگری hosted باشند.

> [!quote] استدلال
> یک سؤال پرتکرار این است که آیا سرویس‌هایی مثل **Amazon S3**، **Amazon RDS**، **Azure SQL Database**، content delivery networkها و غیره باید به‌عنوان software system نمایش داده شوند یا container. بالاخره این‌ها **سرویس‌های بیرونی‌اند که بیشتر ما مالکشان نیستیم و خودمان اجرایشان نمی‌کنیم**.
>
> اگر در حال ساختن یک software system هستید که از **Amazon S3** برای ذخیرهٔ data استفاده می‌کند، درست است که **شما خودتان S3 را اجرا نمی‌کنید**، ولی **مالکیت و مسئولیت bucketهایی که استفاده می‌کنید با شماست**. به همین ترتیب دربارهٔ **Amazon RDS** نیز (کم‌وبیش) **کنترل کامل روی هر database schema که می‌سازید** دارید. به همین دلیل **با آن‌ها مثل container رفتار کنید**، چون **بخش جدایی‌ناپذیری از software architecture شما هستند**، هرچند در جای دیگری hosted شده‌اند.

## قاعدهٔ مالکیت

> [!important] مالک پیکربندی هستید → container است
> خط جداکننده **مسئولیت** است، نه **مالکیت سخت‌افزار**:
>
> | وضعیت | آن را چطور مدل کنید |
> | --------- | ----------- |
> | شما bucketها، schemaها، indexها، retention و access policyها را تعریف می‌کنید | **Container** از system شما |
> | یک شخص ثالث کل سرویس را مالک است و شما فقط API آن را صدا می‌زنید | **Software system (extern)**، یک person/system در context diagram |

```text
 Your system                                Third party
 ─────────────────────────────────────      ──────────────────────────────
 [Blob Storage]  [SQL Database]   ── API ──► [E-mail System]   [Mainframe
   you own the      you own the               they own the      Banking System]
   buckets          schema                    mailboxes         they own the data
   ⇒ Container      ⇒ Container                ⇒ External system
```

> [!tip] چرا مهم است
> Containerها **داخل مرز (boundary) architecture شما** هستند و به این ترتیب واجد شرایط بحث‌های *latency، backup، cost، ownership و security* هستند. هر چیزی که صرفاً مصرف می‌کنید **بیرون** می‌ماند و یک box در **system context** diagram می‌گیرد.

> [!info] بعدی
> سطح پایین‌تر از container → [[06 - Component]].

---

**قبلی:** [[04 - Container Types]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Component]]

#c4-model/container-faq
