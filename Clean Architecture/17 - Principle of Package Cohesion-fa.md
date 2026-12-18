---
title: اصل Package Cohesion
lang: fa
dir: rtl
chapter: 17
section: اصول Package
tags:
  - clean-architecture
  - rep
  - crp
  - ccp
  - package-principles
created: 2026-11-14
---

> [!abstract] فصل ۱۷ — اصول Package
> **REP**، **CRP** و **CCP** — سه اصلی که تعیین می‌کنند **چه چیزی باید با هم در یک package (پروژه) باشند**.

# ۱۷ — اصل Package Cohesion

## سه اصل

> [!quote] اصل package cohesion
> - **The Release Reuse Equivalency Principle (REP)**
> - **Common Reuse Principle (CRP)**
> - **Common-Closure Principle (CCP)**

| اصل | گزاره | به چه چیزی پاسخ می‌دهد | دانهٔ تغییر |
| --------- | --------- | ------- | --------------- |
| **REP** — Release Reuse Equivalency | *دانهٔ reuse همان دانهٔ release است* — یک package واحد **reuse**، **release** و **versioning** است | *یک مصرف‌کننده به چه چیزی وابسته می‌شود؟* | **Release / version** |
| **CCP** — Common Closure | *کلاس‌هایی که با هم تغییر می‌کنند با هم هستند* — یک تغییر در یک requirement باید به **یک** package دست بزند | *یک تغییر کجا فرود می‌آید؟* | **تغییر** |
| **CRP** — Common Reuse | *کلاس‌هایی که با هم reuse می‌شوند با هم هستند* — مصرف‌کننده را مجبور نکنید به چیزهایی وابسته شود که استفاده نمی‌کند | *چه چیزی باید به چه چیزی couple شود؟* | **وابستگی** |

## چطور با هم می‌جنگند

> [!info] آن‌ها به جهت‌های مخالف می‌کشند
> - **REP + CCP** packageها را **بزرگ‌تر** می‌خواهند — یک release، یک تغییر، همه‌چیز در یک جا.
> - **CRP** packageها را **کوچک‌تر** می‌خواهد — مصرف‌کننده نباید چیزی را که هرگز استفاده نمی‌کند با خود بکشد.
> نقطهٔ تعادل مخصوص پروژه است، و با رشد سیستم جابه‌جا می‌شود.

```text
   small ─────────────────────────────────────────────► big
     CRP argues for small, focused packages
                                  REP + CCP argue for release-sized, change-sized packages
```

## اعمال‌شده روی لایه‌های Clean Architecture

> [!example] هر لایه یک package است که از هر سه پیروی می‌کند
> ```text
> AuctionManagement.RestApi            ← release = the deployable API
> ├── AuctionManagement.Domain        ← Repositories, Entities, ValueObjects
> ├── AuctionManagement.Application   ← use cases, Behaviors
> ├── AuctionManagement.Contracts     ← request/response DTOs
> └── AuctionManagement.Infrastructure← Persistence, Services, BackgroundJobs
> ```
> - **REP:** هر پروژه `.csproj` خودش را دارد، پس می‌تواند به‌تنهایی version و reuse شود.
> - **CCP:** `Domain` وقتی تغییر می‌کند که یک **قاعده** تغییر کند؛ `Infrastructure` وقتی تغییر می‌کند که یک **فناوری** تغییر کند — هرگز به یک دلیل ویرایش نمی‌شوند.
> - **CRP:** `WebApi` به `Infrastructure.Migrations` نیاز ندارد؛ `Domain` به DTOها نیاز ندارد. وابستگی‌ها باریک می‌مانند.

| Anti-pattern | کدام اصل را می‌شکند |
| ------------ | ------------------------- |
| یک پروژهٔ `AuctionManagement.Common` که همه به آن ارجاع می‌دهند | **CRP** — هر مصرف‌کننده تمام ظرفشویی را با خود می‌کشد |
| `Domain` که به یک پروژه به ازای هر entity شکسته شده | **REP/CCP** — یک تغییر قاعده به ده package دست می‌زند |
| DTOهای مخلوط با entityها در `Domain` | **CRP** — قرارداد روی wire تغییر را به هسته تحمیل می‌کند |
| کد Infrastructure درون `Application` | **SDP** → package دیگر پایدار نیست ([[16 - Stable Dependency and Stable Abstraction]]) |

> [!tip] قاعدهٔ تصمیم
> دو کلاس را در **همان** package بگذارید اگر (الف) با هم release می‌شوند، (ب) به یک دلیل تغییر می‌کنند، و (ج) با هم استفاده می‌شوند. اگر هر یک از این سه برقرار نیست، جدا کنید.

> [!info] مرتبط
> سمت پایداری packaging: [[16 - Stable Dependency and Stable Abstraction]].

---

**قبلی:** [[16 - Stable Dependency and Stable Abstraction]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - Tooling and NDepend]]

#clean-architecture/principles
