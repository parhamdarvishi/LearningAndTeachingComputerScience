---
title: Domain Driven Design — متن اصلی
lang: fa
dir: rtl
tags:
  - ddd
  - source
created: 2026-11-14
---

Domain Driven Design

> [!note] دربارهٔ این فایل
> این فایل ترجمهٔ فارسی مطالب منبع اصلی (`Domain Driven Design.md`) است. متن اصلی ترکیبی از انگلیسی و فارسی است (و بخش‌هایی از آن به‌هم‌ریخته/دوبار encode شده بود)؛ در این نسخه **هر جمله به فارسی روان ترجمه شده** و **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند**. بلوک‌های تصویر (picture text) و عبارت‌های انگلیسی اصلی همان‌طور که هستند آمده‌اند.

## References

کتاب: Domain Driven Design Tackling Complexity in the heart of software
کتاب: Patterns, Principle, and Practices of Domain Driven Design
سایت: <u>www.dddhurestic.com</u>

Github Repo: ddd crew

کتاب: Patterns of Enterprise Application Architecture

## History

در سال **2003** یک رویکردی به اسم **DDD** شکل گرفت. این موضوع پیرامون **بحران نرم‌افزار** بود، در زمینهٔ **دامنه**؛ موارد مربوط به نرم‌افزاری که **دانش و تکنولوژی** است و غالباً باعث شکست می‌شود.

**بحران نرم‌افزار رابطهٔ مستقیم با عدم ارتباط صحیح دارد.**

**Fuzzy But Not Ambiguous**

مفهوم پیچیدگی

همان‌طور که در اسم رفرنس اصلی آمده، مهم‌ترین کلمهٔ آن **پیچیدگی یک صورت‌مسئله** است.

چه زمان پیچیدگی در نرم‌افزار داریم؟ هر زمان که:

- المان‌های زیاد داشته باشیم
- المان‌ها قوانین متفاوتی دارند
- بین المان‌ها ارتباط داریم
- **Language** خود یکی از مواردی است که پیچیدگی ایجاد می‌کند
- گاهی اوقات **زاویهٔ نگاه** باعث پیچیدگی می‌شود

## What is DDD?

تمرکز DDD این است که ارتباط‌ها را درست کند.

DDD is a **software design approach** that focuses on modeling the software to match the domain, or the subject area, that the software is intended for.

What (چه چیزی) -> Why (چرا) -> How (چگونه)

# DDD vs Microservice

###### **Domain-Driven Design (DDD)**

- **Type**: **Design Approach/Concept/Philosophy**

- **Category**: It is a **conceptual approach** for designing software systems based on the business domain they aim to serve.

###### **Microservices**

- **Type**: **Architectural Style**

- **Category**: It is an **architecture** for structuring a software system.

## DDD vs Microservice (Definitions)

###### **What is DDD?**

DDD is a set of principles and practices aimed at designing software by closely aligning the software model with the business domain. The primary goal of DDD is to create a shared understanding of the business logic and to structure the system so that it reflects the realworld business domain as accurately as possible.

###### **What is Microservices?**

Microservices is an architectural style in which a software system is divided into small, independently deployable services. Each service corresponds to a specific business functionality (e.g., user management, payment processing, etc.) and is typically built, deployed, and maintained by a small, autonomous team.

# How DDD and Microservice Relate

**DDD and Microservices Together**: DDD is often used in the design phase of microservices. DDD helps identify the **bounded contexts** (the logical boundaries of services), and microservices often align with these bounded contexts. So, while DDD provides the methodology to divide the domain into smaller parts, microservices provide the architectural pattern to implement these smaller, independent services.


<!-- Start of picture text -->
الگوها<br><!-- End of picture text -->

**الگوهای استراتژیک**

- چه چیزی و چرا نسبت به کسب‌وکار
- **الگوهای تکنیکال**
- چجوری پیاده‌سازی انجام دهیم

<!-- Start of picture text -->
experts. domain. of domain. and using patterns from<br>Evan's book.<br>Identifying Finding<br>boundaries ubiquitous<br>of subdomains. language.<br><!-- End of picture text -->

# Domain معنی کلمه

## What is Business Domain?

Specific area of work or expertise within a business that encapsulates the values and interests of the company.

حوزه یا محدوده‌ای که کسب‌وکار در آن کار می‌کند. ممکن است یک بیزینس در چندین دامنه فعالیت کند.

احتمال تغییر به‌مرور در زمینهٔ دامنه وجود دارد.

### What is SubDomain?

- به فعالیت‌های داخلی در یک حوزه گفته می‌شود.
- قسمت‌های داخلی کامل که **Domain** را کامل می‌کند تا به یک هدف خاص برسد.
- مجموعهٔ فعالیت‌های خاص که در خدمت رسیدن به یک هدف است

**SubDomain Type**

- Generic
- Core SubDomain
- Supporting Subdomain

**Core Domain/Core SubDomain?** This is the central focus of the business and represents the primary source of competitive advantage. It is where the most significant business value is concentrated and where investment in custom software development can yield the most benefit.

- حوزهٔ کاری اصلی و منبع درآمد اصلی و چیزی که باعث تفاوت می‌شود
- مهم‌ترین ویژگی آن پیچیدگی آن باشد
- مزیت رقابتی سازمان هست
- تغییرات تو این زمینه تموم نمی‌شه
- یک کسب‌وکار همیشه بحث فنی نیست

**تذکر:** آیا می‌توان چند Core Domain داشته باشیم؟ بله
**تذکر:** آیا یک Core Domain می‌تواند به‌صورت موقت باشد (Short Term Core Domain)؟ بله ممکن است
**تذکر:** آیا یک Core Domain می‌تواند به‌صورت موقت باشد؟ بله می‌تواند به‌صورت موقت باشد

## Generic SubDomain?

**ویژگی‌ها**

- این بخش از دامنه‌ها معمولاً شامل قابلیت‌هایی است که برای اکثر سیستم‌ها و کسب‌وکارها ضروری هستند.
- **خاص‌یک‌دامنه‌خاص**: به این معنا که در اکثر صنایع و کسب‌وکارها کاربرد دارند و به نوعی عملکردهایی هستند که **نیاز‌عمومی** هستند، نه خاصِ یک دامنه.
- معمولاً پیاده‌سازی این بخش‌ها می‌تواند در سیستم‌های مختلف مشابه باشد.

**مثال‌ها**

- **پرداخت (Payment Processing)**: یک سرویس پرداخت ممکن است در بسیاری از سیستم‌ها مانند فروشگاه‌های آنلاین، بانک‌ها و سیستم‌های اشتراکی مورد استفاده قرار گیرد.
- **احراز هویت (Authentication)**: سیستمی که برای تأیید هویت کاربران به کار می‌رود، مانند ورود به حساب کاربری یا تأیید هویت دومرحله‌ای.
- **مدیریت موجودی (Inventory Management)**: در بسیاری از کسب‌وکارها، چه در خرده‌فروشی و چه در تولید، مشابه است.

**Generic SubDomain?** These areas of the business are required, but they do not offer differentiation in the marketplace. In many cases, generic subdomains can be satisfied with off-the-shelf solutions or by using industry-standard practices/models. Examples may include billing systems or inventory management.

- روال‌هایی ثابت مثل Log، Authentication، مالی که برگ برنده نیستند اما ما به آن‌ها نیاز داریم
- پیچیدگی آن زیاد است و ارزش دارد که یک‌بار یکی آن را بنویسد

برای مثال سایتی مثل میلی گلد: آیا سایتش قسمت اصلی کار هست یا نحوهٔ تأمین و تسویه و خرید و …؟

# Supporting Sub Domain

**ویژگی‌ها**

- **حمایت‌از‌عملکرد‌اصلی‌سیستم**: این بخش شامل قابلیت‌هایی است که به عملکرد اصلی سیستم کمک می‌کنند، اما خودشان **مستقیماً** برای **ارائهٔ ارزش اصلی به مشتری** یا کسب‌وکار طراحی نشده‌اند.
- این قابلیت‌ها ممکن است در برخی کسب‌وکارها مهم باشند اما **در برخی دیگر اهمیت کمتری دارند**.
- معمولاً به‌صورت غیرمستقیم به بخش‌های دیگر کمک می‌کنند تا سیستم به‌خوبی عمل کند.

**مثال‌ها**

- **پشتیبانی مشتری (Customer Support)**: سیستم‌هایی که برای پشتیبانی مشتری (مانند چت آنلاین، تماس تلفنی) استفاده می‌شوند. این بخش از سیستم برای تعامل با مشتریان و حل مشکلات آن‌ها ضروری است، اما مستقیماً به ایجاد یا فروش محصول ارتباط ندارد.
- **مدیریت منابع انسانی (HR Management)**: بخش‌هایی که به مدیریت کارکنان، حقوق و دستمزد، حضور و غیاب و کارهای اداری پرداخته‌اند. این‌ها مهم‌اند ولی برای انجام فرآیندهای اصلی کسب‌وکار مثل فروش یا تولید نیستند.
- **نظرسنجی‌ها و بازخورد مشتریان (Customer Feedback/Survey)**: این ویژگی‌ها برای کمک به بهبود خدمات هستند، اما مستقیماً به فروش یا عملیات تجاری نپرداخته‌اند.

# Supporting Sub Domain

These are important to the business but are not the primary focus. They need to be well designed and implemented but do not necessarily provide a competitive advantage like the core domain does. These may still be unique to the business but are not as central to its strategy.

- **CRUD** از جنس اپلیکیشن‌های ساده، مثل دیتاهای پایه.
- مثل چنل تایپ‌های ورودی اطلاعات، ولی ضرورتی ندارد.

این تصویر خیلی به ما در **Strategy design** کمک می‌کند، و حالت‌های مختلف آن را می‌توانید با عنوان **Core domain Pattern** بیابید.

<!-- Start of picture text -->
  ها می برای مثال برایGeneric<br>خیلی بسیار تغییرات<br> توانیم<br>.زیاد<br> مثال ابزارهای حسابداری را معموال بهترین اعضا رو<br>.بزنیم .<br>اینجا میاریم<br><!-- End of picture text -->

<!-- Start of picture text -->
تغییرات کم<br>میباشد<br>پیچیدگی<br><!-- End of picture text -->

**بیزینس**

# SubDomain Distilling subdomain

برای اینکه بتوانیم دامنه‌ها را شناسایی کنیم، باید ابتدا محدودهٔ هر دامنه را تشخیص دهیم.

مسئله (What is Problem?)

کمک به تصمیم‌گیری صحیح و مدیریت منابع. ممکن است دربارهٔ کل Domain داشته باشیم و ممکن است بخشی از آن باشد.

برای مسئله دو مورد وجود دارد:

- راه‌حل غلط برای مسئلهٔ درست
- راه‌حلی برای مسئله‌ای که درست تشخیص داده نشده یا ممکن است اشتباه باشد

# Communication

در فرآیند توسعه باید با **business expert** کمک بگیریم.

باید کلمات را متوجه بشم.

What is Ubiquitous language (UL)?

در DDD، **UL** همان زبان مشترک است. ارتباط صحیح یعنی همه باید دید یکسانی نسبت به موضوع داشته باشند، و اگر ارتباط یکی نباشد فاجعه در آینده/حال رخ خواهد داد.

نکته این است که ترجمه باعث تغییر مفهوم اصلی می‌شود. همچنین در ارتباط با **Business Term**ها ادبیات فنی استفاده نمی‌شود، و نباید کلمهٔ ابهام‌دار استفاده کرد یا کلماتی که چندین معنا دارند را استفاده نکنیم.

به ازای هر **Bounded Context** تعریف می‌شود.

F

# What is Model?

- مدل نمایشی ساده از یک پدیده است که عمداً بر جنبه‌های خاصی تأکید می‌کند در حالی که جنبه‌های دیگر را نادیده می‌گیرد.
- هر مدل را می‌توان با یک هدف متناظر کرد.
- مدل‌سازی با حذف پیچیدگی موارد مختلف است و در یک سطح از انتزاع می‌باشد.

ابزارهایی برای UL داریم که می‌توان از اکسل یا Wiki یا UseCase استفاده کنیم. بهترین راه می‌تواند UseCase باشد زیرا فرآیندها نیز در داخل آن‌هاست. مستند به‌وسیلهٔ UseCase.

# What is Bounded Context? - Part 01

در دنیای **Problem Space** ما موارد مربوط به **SubDomain**ها را شناسایی می‌کنیم.
حال زمانی که بخواهیم راه‌حلی ارائه کنیم، در دنیای **Solution Space** با مبحث **Bounded Context** آشنا می‌شویم.

- **BC** یک واحد خودمختار است که دارای تیم و سورس و معماری و زبان خاص خود می‌باشد. لازم به ذکر است **BC** را می‌توان به بخش‌ها (سرویس‌های) کوچک‌تر شکاند ولی تجربه نشان می‌دهد که این کار پشتیبانی را سخت‌تر می‌کند.
- حال این جمله که به این معنی است که تناظر یک‌به‌یک بین این دو صادق نیست. البته که ممکن است یک‌به‌یک هم باشد.

# What is Bounded Context?

**Bounded Context** is a _boundary_ within which a particular domain model is defined and applicable. It provides a **clear scope** for a model, ensuring that terms, rules, and concepts have a precise meaning _only within that context_.

# معیارهای تشخیص BC

- زبان تخصصی
- نگاه
- افراد متخصص متفاوت
- تراکنش‌ها و فرآیند و داده
- ارزش‌های بیزنسی
- ساختار فعلی سازمان/شرکت

# What is Bounded Context? (Martin Fowler)

Bounded Context is a central pattern in Domain-Driven Design. It is the focus of DDD's strategic design section which is all about dealing with large models and teams. DDD deals with large models by dividing them into different Bounded Contexts and being explicit about their interrelationships.

<!-- Start of picture text -->
eco TT Tm ee eccceee<br>/ Sales Context 2 Toy<br>Opportur ‘ Support Context",<br>| L— I Hd '<br>:<br>‘= H ;<br>| 3<br>\ '<br>H ''<br>F '<br>\\‘<br>.5 :<br>nm :<br>Si. = Si 5 ’<br>i, — .<br><!-- End of picture text -->

اگر دو کلمهٔ یکسان در جای مختلف مفهوم بیزینس درست را داشت، می‌توان به این اشاره کنیم که با یک **Bounded Context** روبرو هستیم. مثال: محصول در انبار و فروش، معانی متفاوتی دارد.

**Bounded Context** اندازهٔ زیاد معیار دقیقی نمی‌تواند باشد اما در تعیین آن باید دقت کرد، زیرا اگر بزرگ باشد با یک سورس بزرگ روبرو می‌شویم و اگر کوچک باشد به‌تنهایی همهٔ مسئله را حل نمی‌کند و دائماً دچار ارتباط بین Contextها خواهیم بود.

مورد دیگری که به ما در تشخیص **Bounded Context** کمک می‌کند، بحث شناسایی درست و دسته‌بندی درست یک **Bounded Context** برمی‌گردد به اینکه ما **UL** درستی را تعریف کرده باشیم. ها UseCase.

###### Ubiquitous Language

<!-- Start of picture text -->
SEDBUN 2d AreJ. Ena<br>GOAL eR ARSoI@) BOUNDARY<br>Sountion’UNEESINTENGUN,INesanseneseNT| SSNSWh< enisi PEN(@ovaMieee= eee] Tarevoas wineCOSTERSHENTION<br>Aae NSecicey fous’<br>WiJg|(Q)e<br><!-- End of picture text -->

Bounded Context VS SubDomain


# Integration Bounded Context

**Context Mapping** راهی برای integrate کردن Bounded Contextهاست. می‌توان گفت راهی برای Context Mapping.

1. Cooperation
   a. Partnership
   b. Shared Kernel
2. Customer-Supplier
   a. Conformist
3. Separate Way
4. Open Host Service

# Partnership

In this model, the integration between bounded contexts is done on the fly. If a team decides it needs to modify its API, it will inform the other teams, and they will make the necessary changes. No drama, no fuss. In this scenario, no team dictates the ubiquitous language that is used. They cooperate and find the most appropriate solution. Teams also work together to solve any integration conflict that might arise rapidly.

Using the sharing model, you create components used by multiple bounded contexts. When the sharing kernel gets modified, it affects all bounded contexts that depend on it. Thus, it creates strong coupling. There are a couple of things you can do to mitigate this downside:

- Keep the shared kernel small, as small as you can
- Ideally, only data structures that are shared between bounded contexts should be kept in the shared kernel
- Continuous Integration — each time the shared kernel changes, the bounded contexts need to be updated as well and verified for conformity

توجه داشته باشید که این روش باعث ایجاد **code dependency** می‌شود. Shared Kernel

<!-- Start of picture text -->
Bounded ContextA { Shared Components | Bounded ContextA<br>Shared Kernel model<br><!-- End of picture text -->

Shared Kernel

# **Conformist**

You might be wondering why a team would give away control and autonomy to another? If the integration contract provided by the upstream team adheres to an industry-recognized standard or if it is good enough for the downstream team, then this might be a pragmatic choice. Ego is a dangerous thing in software development. You have to know when to let it go.

#### **Anti-Corruption Layer (ACL)**

When the downstream bounded context is a core sub-domain (vital to the business), the conformist approach does not work, even if the power scale is still inclined towards the upstream team.

In this case, the downstream team refuses to conform. It cannot dictate the integration contract but decouples itself from it. It can translate the integration contract the supplier team created into something meaningful and valid for them. This layer of abstraction protects their bounded context from outside interference and allows their domain model to <mark>evolve and not be dependent on external factors.</mark>

<!-- Start of picture text -->
Bounded ContextA 3 Bounded Context B<br>(SUPPLIER / UPSTREAM) <= |\(CONSUMER / DOWNSTREAM)<br>ACL model<br><!-- End of picture text -->

**Anti-Corruption Layer (ACL)**

#### **Open-Host Service (OHS)**

This integration model addresses cases where the balance of power favors the consumers. The supplier decouples its implementation logic from its public API to better serve consumers. It's the reverse of the ACL situation.

The supplier's public interface does not have to conform to its ubiquitous language. Instead, the integration contract is built to serve downstream bounded contexts best.

<!-- Start of picture text -->
Bounded Context A Bounded Context B<br>(SUPPLIER / UPSTREAM) (CONSUMER / DOWNSTREAM)<br>Open-Host Service model<br><!-- End of picture text -->

# Bubble Context

زمانی که با یک کدبیس قدیمی روبرو هستیم می‌توانیم از این روش استفاده کنیم. در این روش روی سرویس Legacy یک کانتکس قرار می‌دهیم که داده را از سامانهٔ قبلی در می‌آورد و بهینه می‌کنیم و شکلش را درست می‌کنیم و به بیرون می‌دهیم.


Life cycle of domain object

Search this title

# Implementing Business Logic

1. Transaction Script
2. Active Record
3. Domain Model

# Transaction Script

این نوع پیاده‌سازی مناسب زمانی است که شما پیچیدگی عجیبی چه از لحاظ بیزینس و چه از لحاظ فنی ندارید. برای مثال برای پیاده‌سازی‌های CRUD یا روال ETL خیلی مناسب است.

هیچ قاعدهٔ به‌خصوصی ندارد و فقط زمانی است که باید Consistency رعایت شود.

# Transactional Script (Problems)

- باید توجه شود که آیا به Transaction نیاز داریم یا خیر، و اگر نیاز داریم حتماً باید به نحو درستی پیاده‌سازی شود.
- باید توجه داشته باشیم که آیا Transaction ما توزیع‌شده است یا خیر.
- **OutBox Pattern**: در این‌جا باید بدبین بود و از پترن‌هایی مانند OutBox Pattern استفاده کرد.
- اگر پیچیدگی داشته باشی، این الگو زیاد مناسب نیست.

Active Record (مشهور در Rails)

می‌توان این‌طور برداشت کرد که یک کلاس که نمایندهٔ یک ردیف از دیتابیس است. امروزه با وجود ORMها این مورد بسیار مورد استفاده است.

این روش هم زمانی کاراست که دامنهٔ ما ساده باشد و بیزنس پیچیده‌ای پشت آن نباشد.

**Active Record Design Pattern**

- The Active Record design pattern was named by **Martin Fowler** in 2003 in his book ***Patterns of Enterprise Application Architecture***.
- Active Records are commonly used in Ruby as a means of persisting data, i.e., of saving data persistently, so that it can be recalled for later use, even after you've closed the program that created the data, and turned off your computer.
- More specifically, the Active Record pattern is used to access data stored in relational databases — it allows you to perform CRUD operations without worrying about the specific underlying database technology (e.g., SQLite, MySQL, PostgreSQL, SQL Server, Oracle, etc).
- Most software applications today are written using some OO language, and often it is necessary to persist (i.e., save and later retrieve) the objects associated with these applications.
- There's a big problem: The classes and objects associated with an OO language are incompatible with the structure of relational databases.
- Active Records to the Rescue: This design pattern encapsulates that notion as an object-relational mapping (ORM), i.e., a mapping between OO language constructs and relational databases constructs.
- The ORM provided by Active Records automatically converts objects into constructs that can be stored in a database (and converts them back upon retrieval).
- This creates, in effect, a "virtual object database" that can be used from within an OO language.

<!-- Start of picture text -->
Seripts/<br>Services<br>——<br>Web — :<br>(Houser)Client  ee eee: WebServer Seripts/Services<br>Seripts/ 2 ieee<br>Services<br>Clrent Web Presentation Business Data Data<br>T; T; Logic Logic Access T;<br>a ‘er Tier Tier Tier gai<br><!-- End of picture text -->

Active Record

توضیحاتی قبل از ورود به مطالب پیچیده‌تر: تا این‌جا زمانی که صحبت از پیاده‌سازی Business Logic بود، راه‌هایی را یاد گرفتیم که احتمالاً این مدل‌ها **زمانی به کار ما می‌آیند که پیچیدگی ما کم باشد**. در این‌جا زمانی که پیچیدگی مسئلهٔ ما افزایش پیدا کند، باید راه‌هایی پیاده‌سازی مدل را تغییر دهیم.

تحت این ادبیات و پترن‌ها را آقای **Eric Evans** می‌شناسیم و با همین **Tactical Domain-Driven Design** ما با ادبیات **Martin Fowler** مفهوم **Domain Model** را در دنیای نرم‌افزار می‌شناسیم. **هر دو اسم‌گذاری و رفرنس راجع به مفاهیم درست هستند.**

# Domain Model

در واقع یک آرتیفکت می‌باشد: حال در Domain Model ما دارای اجزایی هستیم:

- Entity
- Value Object

## Entities

کلاس یک الگو برای یک شی است و یک مفهوم بسیار کلی است. یک موجودیت اهمیت معنایی بیشتری دارد؛ در مورد یک شی واقعی به‌عنوان مثال، یک کارمند یا یک دانشجو و … و به یک مفهوم گره خورده است (احتمالاً و معمولاً مرتبط با business logic) و با تغییر ویژگی‌ها ماهیت عوض نمی‌شود.

<!-- Start of picture text -->
Object diagram Database representation<br>matriculationNumber = 1 MATRICULATION_ NUMBER EMAIL<br>name = "Wempe”<br>Smalls mal@example.<br>com | + | mee | matesansecon<br><!-- End of picture text -->

##### Value Object in Domain Layer

<u>https://www.milanjovanovic.tech/blog/value-objects-in-dotnet-ddd-fundamentals</u>

A **Value Object** in Clean Architecture follows the principles of **immutability, equality based on values, and selfvalidation**. It is commonly used in **Domain-Driven Design (DDD)** to encapsulate domain-specific logic.


# Value Objects

- بسیاری از اشیا هویت مفهومی ندارند. این اشیا ویژگی‌های یک چیز را توصیف می‌کنند.
- آن‌ها به‌جای یک شناسه، با ویژگی‌های خود تعریف می‌شوند. شما می‌توانید آن‌ها را به‌عنوان یک ویژگی پیچیده از یک موجودیت در نظر بگیرید.
- در واقع Value Objectها اشیایی هستند که تنها توسط ویژگی‌ها و مقادیرشان شناخته می‌شوند و هویت مستقل ندارند، اما تکمیل‌کنندهٔ موجودیت است.

به مثال دانشجو در بخش Entities فکر کنید. دانشجو می‌تواند آدرسی داشته باشد که شامل نام شهر، خیابان، شمارهٔ خیابان و کدپستی است. در دامنهٔ برنامهٔ ما، آدرس یک Value Object خواهد بود. تغییر یکی از ویژگی‌ها باعث می‌شود که آدرس آن متفاوت باشد. یک آدرس بیشتر شبیه یک نوع ویژگی پیچیده (به‌جای یک نوع دادهٔ اولیه مانند `string`، `bool`)، و غیره باید تکمیل‌کنندهٔ Entity باشد.

Why we use Value Object in our Domain?

به این دلیل که مجموعه‌ای از Primitive Dataها را می‌کشیم بیرون، چرا که می‌شود بین این موارد منطق داشته باشیم. به این دلیل که می‌شود Validation و منطق را بر روی آن در نظر بگیریم، حال در صورتی که مجزا دیده شود.

آیا بر روی Value Objectها چرخهٔ عمر داریم؟

اگر چرخهٔ عمر دارد و می‌خواهیم مدیریت داشته باشیم، پس آن را Entity ببینیم.

# Hold value object in DB

اول از همه، جدول آدرس حاوی یک Id Address است. چنین طراحی، اگرچه از دیدگاه پایگاه داده کاملاً معتبر است، **دو اشکال عمده** دارد:

**اشکال اول:** به این معنی که برای کار صحیح با چنین جدولی باید یک فیلد `Id` با نام Value Object جداگانه در Address معرفی کنیم. این به نوبهٔ خود به این معنی است که ما به کلاس Address هویت خاصی ارائه می‌کنیم، و این تعریف Value Object را نقض می‌کند.

**اشکال دیگر:** این است که با این راه‌حل، ما به‌طور بالقوه می‌توانیم Value Objectها را از موجودیت‌ها جدا کنیم. اکنون Address می‌تواند به‌تنهایی زندگی کند، زیرا ما می‌توانیم یک ردیف با نام Value Object را از پایگاه داده بدون حذف ردیف Person حذف کنیم. این قانون دیگری را نقض می‌کند که می‌گوید طول عمر Value Objectها باید کاملاً به طول عمر موجودیت‌های اصلی آن‌ها بستگی داشته باشد.

### What is Value Object?

In **DDD**, a **Value Object (VO)** is an **immutable type** that represents a concept in the domain **by its attributes only** (not by identity).

- **Identity-less** → Two VOs with the same data are considered _equal_.
- **Immutable** → Once created, it cannot change (you replace it with a new instance).
- **Self-validation** → It enforces its own invariants (e.g., an Email VO always holds a valid email).
- If a Value Object changes, we must change it as a new Value Object.
- Please implement equality in Value Objects.

# Value Object in Clean Architecture

In Clean Architecture, Value Objects live in the **Domain Layer** (the core).

- **Domain Layer** → Contains **Entities** and **Value Objects**.
- **Application Layer** → Uses them in use cases (commands/queries).
- **Infrastructure Layer** → Maps them to EF Core **Owned Types** (as we discussed).

Aggregate

- می‌توان Aggregate را نوعی Entity دانست. و **Aggregate Root** حتماً باید Entity باشد.
- تنها Aggregate Root است که می‌شود از بیرون به آن دسترسی داشت.

An **Aggregate** is a **cluster of domain objects** (entities + value objects) that you treat as a **single consistency boundary**.

- Exactly **one Aggregate Root (AR)** per aggregate.
- **External code** can only hold references to the **root** (not inner entities directly).
- **Invariants** (business rules that must always hold) are enforced **inside** the aggregate.

Think of an aggregate as: **"one unit of change + one transaction boundary."**

**Aggregate == Transaction Boundary**: در واقع می‌توان گفت حالت درست زمانی است که یک تراکنش یک aggregate باشد.

Aggregate در برابر Entity چیست؟

- **Entity**: فقط یک موجودیت است که شناسه دارد (مثل Customer یا Product).

  An object defined primarily by its identity is called an entity.

- **Aggregate**: یک گروه از Entityها و Value Objectهاست که با هم یک واحد سازگار تشکیل می‌دهند، و یکی از آن Entityها ریشه می‌شه (Root). این نیازمند این است که زیرمجموعهٔ یک سری قوانین باشد.

<!-- Start of picture text -->
Theory Identity Practice<br>Has ———_-»f ) _<br>y 7» Op<br>Equality=  defined by t Options<br>| Entity [tHas>{ atpibutes Product +—» Retail price<br>[. (entities/valueobjects) —<br>Can Methods i Selling price<br>have —> ! | Changes<br>State changing ill Price_To<br>methods alle es<br><!-- End of picture text -->

Entity


# Why Aggregates?

- Keep invariants consistent **atomically** (within a single transaction).
- Reduce coupling by hiding internals behind the root.
- Make concurrency manageable (smaller write hotspots).
- Give you clear places for repositories and domain events.

## Communication in Aggregation

برای ارتباط بین Aggregationها **سه حالت** مختلف وجود دارد:

- Internal of Aggregation
  - In This Scenario we don't Use Event Domain
- Aggregation to Aggregation in current Bounded Context
  - برای مثال لایه Application با یک Aggregate Root کار می‌کند و دنیای بیرون متوجه چیزی می‌شود، حال کار کردن Dispatch صرفاً در لایه Application صورت می‌گیرد. ممکن است آن یکی Internal باشد و External.
  - در حالت داخلی مانند INotification در MediatR.
- Aggregation of bounded context to another aggregation of bounded context
  - Integration Event -> Event Driven

پایهٔ همهٔ این‌ها یک Domain Event است. برای مثال زمانی که یک رویداد اتفاق می‌افتد، یک Domain Event را اضافه می‌کنیم.

Key Rules (the "golden seven")

- **One root**; all external access goes through it.
- **Transaction = one aggregate** (avoid multi-aggregate transactions).
- **Protect invariants** inside the boundary.
- **Small is beautiful**: keep aggregates as small as possible to reduce locking and contention.
- **References**: only store **IDs** to other aggregates (no object graphs).
- **Repositories** per aggregate root (not per entity).
- Cross-aggregate operations use **domain events** / **sagas/process managers** (eventual consistency).

# Domain Event

By Eric Evans:

_A domain event is a full-fledged part of the domain model, a representation of something that happened in the domain. Ignore irrelevant domain activity while making explicit the events that the domain experts want to track or be notified of, or which are associated with state changes in the other model objects._

**Domain Service**: Domain services are objects that implement business logic in the domain layer, utilizing multiple entities and value objects. They're primarily used for calculation logic that requires multiple "aggregates" (although "aggregates" won't be explained in detail in this article, they can be lightly described as units of objects that maintain consistency while updating data, and are conceptual bundles of related entities and value objects. Entities belonging to one aggregate generally don't belong to other aggregates. It's the responsibility of application services to pass domain services to aggregates), or for complex logic within a single aggregate.

Complexity

**چه چیزی را می‌توانیم پیچیدگی بنامیم؟** می‌توانیم بگوییم زمانی که تغییر وضعیت یک آبجکت، نیازمندی زیاد به همراه قواعد زیاد داشته باشد را می‌توانیم پیچیدگی بنامیم.

<!-- Start of picture text -->
Architecture<br>;<br>ly & Design .<br>Improvement Speeds up<br>of design and right<br>with Domain N<br>\. architecture Communication development<br>. Experts<br>Developers<br>ewiback Development<br>N < N<br><!-- End of picture text -->

DDD Cycle

<mark>_</mark>
