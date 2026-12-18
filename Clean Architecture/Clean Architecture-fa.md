---
title: Clean Architecture — متن اصلی
lang: fa
dir: rtl
tags:
  - clean-architecture
  - source
created: 2026-11-14
---

Clean Architecture

## Clean Architecture چیست؟

**Architecture Pattern:** `{ problem, context } → architecture approach`؛ در این فضا به یک موردی برخوردیم و دنبال راه‌حل می‌گردیم. در این مسیر می‌خواهیم از یک الگو برای حل استفاده کنیم. در این حوزه است. البته ممکن است مثلاً Clean Architecture در جاهایی فراتر از این حرف‌ها باشد، اما در نهایت یک **پترن** است.

**Architecture Style:** architecture structure;

Clean Architecture یک layered architecture است که پروژه را به چهار لایه می‌شکند: ● Domain ● Application ● Infrastructure ● Presentation

| لایه | مسئولیت |
|---|---|
| User Interface (معروف به Presentation Layer) | مسئول نشان دادن اطلاعات به کاربر و تفسیر دستورهای کاربر. actor بیرونی ممکن است گاهی به‌جای یک کاربر انسانی، یک سیستم کامپیوتری دیگر باشد. |
| Application Layer | کارهایی که نرم‌افزار باید انجام دهد را تعریف می‌کند و domain objectهای بیانگر را برای حل مسئله هدایت می‌کند. taskهایی که این لایه مسئول آن‌هاست یا برای business معنادار هستند یا برای تعامل با لایه‌های application سیستم‌های دیگر لازم هستند. این لایه نازک نگه داشته می‌شود. قوانین business یا دانش ندارد، بلکه فقط کارها را هماهنگ می‌کند و کار را به collaborationهای domain objectها در لایهٔ زیرین واگذار می‌کند. stateای که وضعیت business را بازتاب دهد ندارد، اما می‌تواند stateای داشته باشد که پیشرفت یک task را برای کاربر یا برنامه بازتاب دهد. |
| Domain Layer (معروف به Model Layer) | مسئول نمایش مفاهیم business، اطلاعات دربارهٔ وضعیت business، و قوانین business است. stateای که وضعیت business را بازتاب می‌دهد اینجا کنترل و استفاده می‌شود، هرچند جزئیات فنی ذخیره‌سازی آن به infrastructure واگذار شده است. این لایه قلب نرم‌افزار business است. |
| Infrastructure Layer | قابلیت‌های فنی عمومی که لایه‌های بالاتر را پشتیبانی می‌کنند: ارسال پیام برای application، persistence برای domain، رسم widget برای UI و غیره. لایهٔ infrastructure همچنین ممکن است از طریق یک architectural framework، الگوی تعامل بین چهار لایه را پشتیبانی کند. |

# مزایای Clean Architecture

- کد با جداسازی مسائل در طول زمان قابل نگهداری و قابل توسعه می‌ماند.
- تشویق می‌کند به استفاده از
  - Design patternها
  - Dependency injection
  - Inversion of control
- Modularity
- Testability

- معایب Clean Architecture
  - ● افزایش Abstraction و Indirection
  - ● سربار Dependency Injection
  - ● افزایش پیچیدگی
  - ● توکن‌های AI

<!-- Start of picture text -->
The Clean Architecture — Controllers — Web — Enterprise Business Rules — Use Cases — Application Business Rules — Interface Adapters — Frameworks & Drivers — Use Case — Interfaces — Controller — Input Port
<!-- End of picture text -->

- ارجاع هر لایه
  - ● Domain باید یک پروژهٔ مستقل باشد.
  - ● Application باید به Domain وابسته باشد.
  - ● Infrastructure باید به Application و Domain وابسته باشد.
  - ● WebApi باید به Infrastructure و Application وابسته باشد.

### لایهٔ Domain

لایهٔ Domain در هستهٔ Clean Architecture قرار دارد. اینجا چیزهایی مثل entityها، value objectها، aggregateها، domain eventها، exceptionها، interfaceهای repository و غیره را تعریف می‌کنیم. یک نکته: لایهٔ Domain **مجاز نیست** به پروژه‌های دیگر solution شما ارجاع بدهد. (Application Rules، Enterprise Business Rule؟)

<!-- Start of picture text -->
__ Entities
__ Exceptions
__ Repositories
__ Shared
__ ValueObjects
<!-- End of picture text -->

## Entities

یک کلاس یک الگو برای یک شی است و یک مفهوم بسیار کلی است. یک موجودیت اهمیت معنایی بیشتری دارد و معمولاً به یک مفهوم business logic گره خورده است؛ احتمالاً در مورد یک شی واقعی به عنوان مثال، یک کارمند یا یک دانشجو و … .

#### Value Object در لایهٔ Domain

<u>https://www.milanjovanovic.tech/blog/value-objects-in-dotnet-ddd-fundamentals</u>

یک **Value Object** در Clean Architecture از اصول **immutability، برابری بر اساس مقادیر، و خوداعتبارسنجی** پیروی می‌کند. معمولاً در **Domain-Driven Design (DDD)** برای کپسوله کردن منطق خاص دامنه استفاده می‌شود.

# Value Objects

بسیاری از اشیا هویت مفهومی ندارند. این اشیا ویژگی‌های یک چیز را توصیف می‌کنند. می‌توانید آن‌ها را به عنوان یک ویژگی پیچیده از یک موجودیت در نظر بگیرید. آن‌ها به جای یک شناسه، با ویژگی‌های خود تعریف می‌شوند.

در واقع Value Objectها اشیایی هستند که تنها توسط ویژگی‌ها و مقادیرشان شناخته می‌شوند.

به مثال دانشجو در بخش Entities فکر کنید. دانشجو می‌تواند آدرسی داشته باشد که شامل نام شهر، خیابان، شماره خیابان، کدپستی و غیره است. در دامنهٔ برنامهٔ ما، آدرس یک Value Object خواهد بود (به جای یک نوع دادهٔ اولیه مانند string، bool و غیره). تغییر یکی از ویژگی‌ها باعث می‌شود که آدرس آن متفاوت باشد. یک آدرس بیشتر شبیه یک نوع ویژگی پیچیده است.

# نگه‌داشتن Value Object در پایگاه داده

اول از همه، جدول آدرس حاوی یک Id جداگانه است. به این معنی که برای کار صحیح با چنین جدولی باید یک فیلد Id معرفی کنیم. این به نوبهٔ خود به این معنی است که ما به کلاس Address هویت خاصی ارائه می‌کنیم، و این تعریف Value Object را نقض می‌کند.

اشکال دیگر این است که با این راه‌حل، ما به طور بالقوه می‌توانیم Value Objectها را از موجودیت‌ها جدا کنیم. اکنون Address می‌تواند به تنهایی زندگی کند، زیرا ما می‌توانیم یک ردیف Person را از پایگاه داده بدون حذف ردیف آدرس مربوطه حذف کنیم. این قانون دیگری را نقض می‌کند که می‌گوید طول عمر Value Objectها باید کاملاً به طول عمر موجودیت‌های اصلی آن‌ها بستگی داشته باشد.

چنین طراحی، اگرچه از دیدگاه پایگاه داده کاملاً معتبر است، دو اشکال عمده دارد.

### Value Object چیست؟

در **DDD**، یک **Value Object (VO)** یک **نوع immutable** است که یک مفهوم در دامنه را **فقط با ویژگی‌هایش** (نه با هویت) نمایش می‌دهد.

- **بدون هویت (Identity-less)** → دو VO با دادهٔ یکسان *برابر* در نظر گرفته می‌شوند.
- **Immutable** → پس از ساخت نمی‌تواند تغییر کند (آن را با یک نمونهٔ جدید جایگزین می‌کنید).
- **خوداعتبارسنجی** → invariantهای خودش را اجرا می‌کند (مثلاً یک VO از نوع Email همیشه یک ایمیل معتبر نگه می‌دارد).

# Value Object در Clean Architecture

در Clean Architecture، Value Objectها در **لایهٔ Domain** (هسته) زندگی می‌کنند.

- **لایهٔ Domain** → شامل **Entityها** و **Value Objectها**.
- **لایهٔ Application** → آن‌ها را در use caseها (command/query) استفاده می‌کند.
- **لایهٔ Infrastructure** → آن‌ها را به **Owned Typeهای** EF Core map می‌کند (همان‌طور که بحث کردیم).

# Aggregate

یک **Aggregate** یک **خوشه از domain objectها** (entityها + value objectها) است که آن را یک **مرز سازگاری واحد** در نظر می‌گیرید.

- دقیقاً **یک Aggregate Root (AR)** به ازای هر aggregate.
- **کد بیرونی** فقط می‌تواند به **root** ارجاع نگه دارد (نه مستقیماً به entityهای درونی).
- **Invariantها** (قوانین business که باید همیشه برقرار باشند) **داخل** aggregate اجرا می‌شوند.

یک aggregate را این‌طور در نظر بگیرید: **«یک واحد تغییر + یک مرز تراکنش.»**

تفاوت Aggregate با Entity چیست؟ **Entity** فقط یک موجودیت است که شناسه دارد (مثل Customer یا Product). **Aggregate** یک گروه از Value Objectها و Entityهاست که با هم یک واحد سازگار تشکیل می‌دهند و یکی از آن Entityها ریشهٔ آن‌ها می‌شود (**Root**).

# چرا Aggregateها؟

- invariantها را **اتمیک** (درون یک تراکنش واحد) سازگار نگه دارید.
- coupling را با پنهان کردن جزئیات درونی پشت root کم کنید.
- concurrency را قابل مدیریت کنید (hotspotهای نوشتن کوچک‌تر).
- جاهای روشنی برای repositoryها و domain eventها بدهید.

قوانین کلیدی («هفت‌گانهٔ طلایی»)

- **یک root**؛ همهٔ دسترسی بیرونی از آن می‌گذرد.
- **تراکنش = یک aggregate** (از تراکنش‌های چند-aggregate بپرهیزید).
- **حفاظت از invariantها** داخل مرز.
- **کوچک زیباست**: aggregateها را تا حد ممکن کوچک نگه دارید تا قفل و رقابت کم شود.
- **ارجاع‌ها**: فقط **ID** به aggregateهای دیگر ذخیره کنید (بدون گراف object).
- **Repositoryها** به ازای هر aggregate root (نه به ازای هر entity).
- عملیات بین‌aggregate از **domain eventها** / **sagaها / process managerها** استفاده می‌کند (سازگاری نهایی).

# لایهٔ Application

لایهٔ Application دقیقاً **بالای** لایهٔ Domain قرار دارد. به‌عنوان یک orchestrator برای لایهٔ Domain عمل می‌کند و مهم‌ترین use caseهای application شما را در خود دارد.

<!-- Start of picture text -->
Application
__ Abstractions
__ Data
__ Email
__ Messaging
__ Behaviors
__ Contracts
__ Entity
__ Commands
__ Events
__ Queries
__ Entity2
__ Commands
__ Events
__ Queries
<!-- End of picture text -->

# لایهٔ Infrastructure

چه چیزی در این دسته می‌افتد؟

- پایگاه‌های داده — PostgreSQL، MongoDB
- ● Identity providerها — Auth0، Keycloak ● Notification providerها (Email، sms، push، …)
- ● Storage serviceها — AWS S3، Azure Blob Storage ● Message queueها — RabbitMQ

<!-- Start of picture text -->
Infrastructure
__ BackgroundJobs
__ Services
__ Email
__ Messaging
__ Persistence
__ EntityConfigurations
__ Migrations
__ Repositories
__ ApplicationDbContext.cs
...
<!-- End of picture text -->

### لایهٔ Presentation

لایهٔ Presentation نقطهٔ ورود به سیستم ماست. معمولاً آن را به‌عنوان یک پروژهٔ Web API پیاده می‌کنید.

## Contracts

زمانی که لایه‌هایی مثل Application را می‌بینیم، لایهٔ Application.Contracts را نیز می‌بینیم. این موضوع زمانی ارزش دارد که بدانیم علت ساخت آن چیست — به دو دلیل:

Stable Dependency Principle (SDP) — Stable Abstraction Principle (SAP)

وابستگی لایهٔ Application را بدانیم و می‌خواهیم کم کنیم؛ از این روش استفاده می‌کنیم.

# اصل Package Cohesion

- The Release Reuse Equivalency Principle (REP)
- Common Reuse Principle (CRP)
- Common-Closure Principle (CCP)

<!-- Start of picture text -->
Project AuctionManagement.RestApi
Abstractness < 0
Instability Dist < 0.4
<!-- End of picture text -->

ابزاری داریم به اسم NDepend که در آن می‌توانیم وابستگی‌های یک برنامه و dllها را ببینیم.
