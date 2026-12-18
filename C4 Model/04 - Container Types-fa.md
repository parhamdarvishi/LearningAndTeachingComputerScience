---
title: انواع Container
lang: fa
dir: rtl
chapter: 4
section: Containerها
tags:
  - c4-model
  - container
  - container-types
created: 2026-11-15
---

> [!abstract] فصل ۴ — Containerها
> **کاتالوگ چیزهایی که یک C4 container به حساب می‌آیند**: applicationهای server-side و client-side، desktop appها و mobile appها، consoleها، serverless functionها، databaseها، blob/content storeها، file systemها و shell scriptها.

# ۴ — انواع Container

## کاتالوگ

| نوع | نمونه‌ها از منبع |
| ---- | -------------------------- |
| **Server-side web application** | یک Java EE web application که روی **Apache Tomcat** اجرا می‌شود، یک application **ASP.NET MVC** روی **Microsoft IIS**، یک application **Ruby on Rails** روی **WEBrick**، یک application **Node.js**، و غیره. |
| **Client-side web application** | یک JavaScript application که در web browser و با **Angular**، **Backbone.JS**، **jQuery** و غیره اجرا می‌شود. |
| **Client-side desktop application** | یک Windows desktop application نوشته‌شده با **WPF**، یک OS X desktop application نوشته‌شده با **Objective-C**، یک cross-platform desktop application نوشته‌شده با **JavaFX** و غیره. |
| **Mobile app** | یک app در **Apple iOS**، یک app در **Android**، یک app در **Microsoft Windows Phone**، و غیره. |
| **Server-side console application** | یک application standalone (مثلاً `public static void main`)، یک **batch process** و غیره. |
| **Serverless function** | یک serverless function واحد (مثلاً **Amazon Lambda**، **Azure Function** و غیره). |
| **Database** | یک schema یا database در یک relational database management system، document store، graph database و غیره — مثل **MySQL**، **Microsoft SQL Server**، **Oracle Database**، **MongoDB**، **Riak**، **Cassandra**، **Neo4j** و غیره. |
| **Blob or content store** | یک blob store (مثلاً **Amazon S3**، **Microsoft Azure Blob Storage** و غیره) یا یک content delivery network (مثلاً **Akamai**، **Amazon CloudFront** و غیره). |
| **File system** | یک file system کامل محلی یا بخشی از یک networked file system بزرگ‌تر (مثلاً **SAN**، **NAS** و غیره). |
| **Shell script** | یک shell script واحد نوشته‌شده با **Bash** و غیره. |

## دسته‌بندی آن‌ها

```text
 Containers
 ├── Executable ─────────────── runs your logic
 │    ├── Server-side web application
 │    ├── Client-side web application
 │    ├── Client-side desktop application
 │    ├── Mobile app
 │    ├── Server-side console application
 │    ├── Serverless function
 │    └── Shell script
 └── Data store ─────────────── holds your state
      ├── Database
      ├── Blob or content store
      └── File system
```

> [!tip] تفکیک ذهنی
> هر container یا **جایی است که logic اجرا می‌شود** یا **جایی است که state زندگی می‌کند**. همین برای رسم یک container diagram کافی است: logic با logic حرف می‌زند و logic با state حرف می‌زند.

> [!info] Serverless functionها به‌عنوان container
> یک serverless function **واحد** یک container است. یک serverless platform کامل با ده‌ها function بهتر است به‌عنوان یک **software system** یا چند container مدل شود — در غیر این صورت diagram به یک دیوار از box تبدیل می‌شود.

> [!example] یک system، چند نوع container
> یک internet banking system معمولاً دارد: یک **single-page web application** (client-side web app)، یک **mobile app**، یک **API application** (server-side web app)، یک **database**، و با یک **e-mail system** و یک **mainframe banking system** حرف می‌زند که خودشان *software system*های بیرونی‌اند، نه containerهای شما.

> [!warning] Packageها container نیستند
> یک **NuGet package**، یک **DLL**، یک **JAR** یا یک **class library** در این فهرست نیستند، چون *اجرا نمی‌شوند* — آن‌ها توسط چیزی که اجرا می‌شود load می‌شوند. این همان تمایز «container در برابر code» است → [[06 - Component]].

> [!info] بعدی
> سؤال‌هایی که همه درباره containerها می‌پرسند → [[05 - Container - Questions and Answers]].

---

**قبلی:** [[03 - Container]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Container - Questions and Answers]]

#c4-model/container-types
