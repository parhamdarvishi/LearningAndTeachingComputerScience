---
title: Architecture — متن اصلی
lang: fa
dir: rtl
tags:
  - architecture
  - source
created: 2026-11-15
---

Architecture

برای software architecture **هیچ مسیری** وجود ندارد. صنعت تعریف خوبی برای software architecture ندارد.

Ralph Johnson: Architecture دربارهٔ چیزهای مهم است… هر چه که آن‌ها باشند.

<!-- Start of picture text -->
Architecture by implication — Witches brew، Big Design، Last 10% Up Front Trap، Anti patterns، Radiators، Metrics، Visualizations، Probes، Application Architecture، Enterprise integration Patterns، Service-oriented Architecture، Integration Hubs، Pipes and filters، ESB / SOA، Correspondence، Soft skills، Change Management، Distributed Microservices، Service-based، Ballot / Mud، Fitness function، Appropriate coupling، Evolutionary Architecture Styles، Modular، Layered، Space-based architecture، Architecture characteristics
<!-- End of picture text -->

# تعریف Software Architecture

1. Software Architecture به‌عنوان blueprint سیستم.
2. Roadmap برای توسعهٔ سیستم.

Software: Soft ⇒ تغییرپذیری آسان | Ware ⇒ محصول

+ Architecture characteristics → Structure ←

اگر بپرسند architecture شما چیست؟

«یک microservices architecture است.» اینجا architect فقط دارد دربارهٔ structure سیستم صحبت می‌کند، نه architecture سیستم. دانستن architecture characteristics، architecture decisions و design principles هم لازم است تا معماری سیستم را کامل بفهمیم.

<!-- Start of picture text -->
Architecture Styles Used — Structure
<!-- End of picture text -->

Architecture characteristics بُعد دیگری از تعریف software architecture است.

# Architecture decisions

عامل بعدی که software architecture را تعریف می‌کند architecture decisions است. Architecture decisions قوانین نحوهٔ ساخت یک سیستم را تعریف می‌کنند.

<!-- Start of picture text -->
Only the business and services layer can access the persistence layer
<!-- End of picture text -->

# Architectural Thinking

● **اول**، فهمیدن تفاوت architecture و design و دانستن اینکه چگونه با تیم‌های **development همکاری** کنیم تا architecture کار کند.

- **دوم**، داشتن **گسترهٔ وسیعی از دانش فنی** در حالی که سطحی از technical depth را هم نگه می‌داریم، تا architect راه‌حل‌ها و امکاناتی را ببیند که دیگران نمی‌بینند.
- **سوم**، فهمیدن، تحلیل و سازش‌دادن **trade-offها** بین راه‌حل‌ها و فناوری‌های مختلف.
- **در پایان**، فهمیدن اهمیت business driverها و اینکه چگونه به دغدغه‌های معماری ترجمه می‌شوند.

Architecture در برابر Design

# Technical breadth و Technical depth

به‌عنوان architect، breadth مهم‌تر از depth است.

# Modularity

- **Cohesion (انسجام)**
  - معیاری از این است که اجزا چقدر به یکدیگر مرتبط‌اند.
  - module جایی است که همهٔ اجزا باید با هم بسته‌بندی شوند.
- **Coupling (جفت)**
- **Connascence**:
  - دو component connascent هستند اگر تغییر در یکی مستلزم تغییر دیگری باشد تا درستی کلی سیستم حفظ شود.

<!-- Start of picture text -->
Without | With
<!-- End of picture text -->

Modularity

Architecture Characteristics Defined

راه‌حل نرم‌افزاری از domain requirement و architecture characteristics هر دو تشکیل شده است.

# معیارهای Architecture characteristic:

یک architecture characteristic سه معیار را برآورده می‌کند:

- یک دغدغهٔ طراحی غیردامنه‌ای را مشخص می‌کند.
- بر جنبهٔ ساختاری طراحی تأثیر می‌گذارد.
- برای موفقیت application حیاتی یا مهم است.

انواع Architecture Characteristics:

- Operational
- Structural
- Cross-Cutting

# Operational Architecture Characteristics

● Availability
● Continuity (تداوم)
● Performance
- Recoverability
● Reliability/Safety
● Robustness
● Scalability

# Structural Architecture Characteristics

● Configurability
● Extensibility
● Installability
● Reuse
- Localization
- Maintainability
- Portability
- Supportability
● Upgradeability

# Cross-Cutting Architecture Characteristics

● Accessibility ● Archivability
- Authentication
- Authorization
- Legal
- ● Privacy ● Security
- Supportability
- ● Usability

## استخراج Architecture Characteristics از دغدغه‌های دامنه

فهمیدن اهداف کلیدی دامنه و وضعیت دامنه به architect اجازه می‌دهد این دغدغه‌های دامنه را به «-ilities» ترجمه کند، که سپس پایهٔ architecture decisionهای درست و قابل توجیه می‌شود.

| دغدغهٔ دامنه | Architecture Characteristics |
|---|---|
| Mergers and acquisition | Interoperability، scalability، adaptability، extensibility |
| Time to market | Agility، testability، deployability |
| User satisfaction | Performance، availability، fault tolerance، testability، agility، security |
| Competitive advantage | Agility، testability، deployability، scalability، availability، fault tolerance |
| Time and budget | Simplicity، feasibility |

### Architecture Style

یک architecture style topology، architecture characteristicهای فرضی و پیش‌فرض — چه مفید و چه مضر — را توصیف می‌کند.

Monolithic

- Pipeline architecture
- Microkernel architecture

Distributed

- Event-driven architecture (EDA)
- Space-based architecture
- Service-oriented architecture
- Microservices architecture
- ● Event-driven micro architecture

# سبک Layered Architecture

Layered architecture، که به **n-tiered** architecture style هم شناخته می‌شود، یکی از رایج‌ترین سبک‌های معماری است.

Simplicity، Familiarity، Low cost

Componentها در سبک layered architecture در لایه‌های افقی منطقی سازمان می‌یابند، و هر لایه یک نقش مشخص در application دارد (مثل presentation logic یا business logic).

<!-- Start of picture text -->
Presentation Layer — Persistence Layer — Database Layer
<!-- End of picture text -->

# Layers of Isolation

هر لایه در سبک layered architecture می‌تواند یا closed و یا open باشد. یک closed layer یعنی وقتی یک request به‌صورت top-down از لایه‌ای به لایهٔ دیگر می‌رود، request نمی‌تواند از هیچ لایه‌ای بپرد، بلکه باید از لایهٔ بلافاصله زیرین خود عبور کند تا به لایهٔ بعدی برسد.

# سبک Pipeline Architecture

یکی از سبک‌های بنیادی، که به pipes and filters architecture هم شناخته می‌شود.

# انواع:

Pipes: Pipeها در این معماری کانال ارتباطی بین filterها را می‌سازند. هر pipe معمولاً به دلایل performance یک‌طرفه و point-to-point (نه broadcast) است، ورودی از یک منبع می‌گیرد و همیشه خروجی را به دیگری هدایت می‌کند. payloadی که روی pipeها حمل می‌شود می‌تواند هر فرمت داده‌ای باشد، اما architectها مقادیر کمتر داده را ترجیح می‌دهند تا performance بالا ممکن شود.

Filters: Filterها خودبسنده، مستقل از filterهای دیگر و عموماً stateless هستند. Filterها باید فقط یک کار انجام دهند. کارهای ترکیبی باید با دنباله‌ای از filterها انجام شوند، نه یک filter واحد.

- Producer
- Transformer
- Tester
- ● Consumer

Architecture Characteristics Ratings

#### سبک Microkernel Architecture

microkernel architecture style (که به آن plug-in architecture هم می‌گویند) چند دهه پیش ابداع شد و امروز هم به‌وسعت استفاده می‌شود. برای applicationهای product-based مناسب است (بسته‌بندی و برای دانلود و نصب به‌عنوان یک deployment واحد و monolithic عرضه می‌شود، که معمولاً به‌عنوان محصول third-party روی سایت مشتری نصب می‌شود).

<!-- Start of picture text -->
Plug-in — Core System — Plug-in Component — Presentation Layer — Layered Core System (Technically Partioned) — Modular Core System (Domain Partioned)
<!-- End of picture text -->

Architecture Characteristics Ratings

# سبک Service-Based Architecture

Service-based architecture ترکیبی از microservices architecture style است و یکی از عمل‌گراترین سبک‌های معماری به حساب می‌آید، تا حد زیادی به‌خاطر انعطاف‌پذیری معماری‌اش. گرچه service-based architecture یک معماری distributed است، همان سطح از پیچیدگی و هزینهٔ سایر معماری‌های distributed مثل microservices یا event-driven architecture را ندارد، که آن را به انتخابی بسیار محبوب برای بسیاری از applicationهای business تبدیل کرده است.

یک جنبهٔ مهم service-based architecture این است که معمولاً از یک پایگاه دادهٔ مرکزی مشترک استفاده می‌کند.

<!-- Start of picture text -->
User Interface — Database
<!-- End of picture text -->

# سبک Event-Driven Architecture

event-driven architecture style یک سبک معماری distributed و async محبوب است که برای ساخت applicationهای به‌شدت قابل scaling و پرperformance استفاده می‌شود.

Event-driven architecture از componentهای پردازش event جدا از هم ساخته شده است که eventها را به‌صورت async دریافت و پردازش می‌کنند.

بیشتر applicationها از مدلی به نام request-based پیروی می‌کنند.

<!-- Start of picture text -->
Request Orchestrator — Request Processor — State — Database
<!-- End of picture text -->

# Topology

دو نوع topology برای event-driven architecture:

● Mediator topology
● Broker Topology

# Broker Topology

هیچ event mediator مرکزی وجود ندارد.

این topology وقتی مفید است که جریان پردازش event نسبتاً ساده دارید و به orchestration و هماهنگی مرکزی event نیاز ندارید (مثل RabbitMQ، ActiveMQ، HornetQ، …).

componentهای معماری:

- Initiating event
- Event broker
- Event processor
- Processing event

Trade-offهای broker topology

# Mediator Topology

مرکز این topology یک event mediator است که workflow را برای initiating eventهایی که نیازمند هماهنگی چند event processor هستند مدیریت و کنترل می‌کند.

componentهای معماری:

- initiating event
- Event queue
- Event mediator
- Event channels
- event processors

جدول ۱۴-۲. Trade-offهای mediator topology

Workflow control، More coupling of event processors، Error handling، Lower scalability، Recoverability، Lower performance، Restart capabilities، Lower fault tolerance، Better data consistency، Modeling complex workflows

# قابلیت‌های Async

event-driven architecture style یک characteristic یکتا نسبت به سایر سبک‌های معماری دارد: فقط به ارتباط async برای هر دو پردازش fire-and-forget (بدون پاسخ) و پردازش request/reply (پاسخی از event consumer لازم است) تکیه می‌کند.

**variance** در software design چیست؟ اگر یک architecture decision نتواند در بخشی از سیستم به‌دلیل یک شرط یا محدودیت دیگر پیاده‌سازی شود، می‌توان آن تصمیم (یا قاعده) را از طریق چیزی به نام variance شکست.

Design Principles: یک design principle یک راهنما (guideline) است.

<!-- Start of picture text -->
Database — Workflow Owner — Whenever possible, leverage async messaging between services to increase performance
<!-- End of picture text -->

# انتظارات از یک Architect

- گرفتن architecture decisionها
- تحلیل پیوستهٔ معماری
- به‌روز ماندن با آخرین روندها
- تضمین انطباق با تصمیم‌ها
- مواجهه و تجربهٔ متنوع
- داشتن دانش دامنهٔ business
- داشتن مهارت‌های بین‌فردی
- فهمیدن و ناوبری در سیاست‌ها

# گرفتن Architecture Decisions

**Guide** کلمهٔ کلیدی در این انتظار اول است. یک architect باید به‌جای مشخص‌کردن انتخاب‌های فناوری، راهنمایی کند. برای مثال، architect ممکن است تصمیم بگیرد از React.js برای توسعهٔ frontend استفاده شود. در این حالت architect دارد یک technical decision می‌گیرد، نه یک architectural decision یا design principle که به تیم development در انتخاب‌ها کمک کند.

# مواجهه و تجربهٔ متنوع

این انتظار **به این معنا نیست** که architect **باید در هر framework، پلتفرم و زبان متخصص باشد**، بلکه به این معناست که architect باید دست‌کم با طیفی از فناوری‌ها آشنا باشد.

# قوانین software architecture

**قانون اول:** همه‌چیز در software architecture یک trade-off است. **قانون دوم:** چرا مهم‌تر از چگونه است.

در software architecture دنبال بهترین طراحی نگردید؛ به‌جایش برای کم‌بدترین ترکیب trade-offها تلاش کنید.

# اهمیت داده در Architecture

برای بسیاری در معماری، داده همه‌چیز است. هر سازمانی که هر سیستمی می‌سازد باید با داده سر و کار داشته باشد، چون داده گرایش دارد خیلی بیشتر از سیستم‌ها یا معماری زندگی کند و به فکر و طراحی دقیق نیاز دارد.

این اتکا به داده یعنی کل software architecture در خدمت داده است تا مطمئن شود دادهٔ درست برای همهٔ بخش‌های سازمان در دسترس و قابل استفاده است. تفکیک برای ما مهم است:

- Operational Data
  - Operation of business
  - Sales
  - Transaction Data
  - Inventory
- Analytic Data

Architect نیازی ندارد هیچ جزئیاتی دربارهٔ دامنه بداند.

اما دامنه در نرم‌افزار چیست؟

چرا به دامنه نیاز نداریم؟ چون مثلاً وقتی می‌گوییم «elasticity» می‌خواهیم، مهم نیست که یک وب‌سایت e-commerce است یا یک بازی آنلاین.

# تاریخ Software Architecture

**دههٔ ۱۹۵۰ ← assembly**

در اوایل ایجاد نرم‌افزار، در این برهه چون زبان برنامه‌نویسی به شکل فعلی وجود نداشت، طبیعتاً معماری هم وجود نداشت. همیشه اول کانسپت‌ها شکل گرفته و رفته‌رفته بحث‌های پیاده‌سازی صورت گرفته است.

**۱۹۶۰ ← مفاهیم OO**

در واقع در همین بازه بود که معماری Monolithic شکل گرفت. البته اینکه دقیقاً از چه تاریخی این معماری استارت خورده است تاریخ مکتوبی ندارد.

**۱۹۶۸ ← مفاهیم Software Architecture، مفاهیم Modularity و Layering، Componentها (به‌شکل library)**

###### **دههٔ ۱۹۷۰ ← Microkernel Architecture**

در این بازه بود که تصمیم گرفتند Base Code را در نرم‌افزارها بسیار کوچک کنند و مابقی آن را به‌عنوان پلاگین به آن اضافه کنند. به این نوع معماری Plugin Architecture گفته می‌شود.

**۱۹۷۰ ← Event-Driven Programming**

حال در اینجا ارتباط بین این کرنل و پلاگین‌ها به چه صورت باشد؟ و در همین حین به کانسپت Event-Driven Programming رسیدند.

**۱۹۷۸ ← معماری 2-Tier Client/Server**

در این سال بود که ادبیات کلاینت و سرور رشد کرد.

چالشی که در معماری کلاینت سرور بود این بود که آیا می‌توانیم چالش‌های بخش سرور و کلاینت را از هم جدا کنیم یا نه؟ همین موضوع باعث معرفی MVC شد.

**۱۹۷۹ ← Model-View-Controller (MVC): Model, View, Thing and Editor**

**۱۹۸۸ ← Command Query Separation**

**۱۹۹۰ ← Client/Server محبوب می‌شود**

**۱۹۹۱ ← نخستین مرورگر وب، Message Bus**

**۱۹۹۲ ← مفهوم Architecture Style** (سال مهمی بود). در این سال کانسپت معماری شکل گرفت.

**۱۹۹۶ ← مفهوم Architecture Patterns**

###### **۲۰۰۳ ← Domain-Driven Design، SOA**

**۲۰۰۶ ← CQRS (مشتق از CQS)**

**۲۰۰۸ ← Onion Architecture**

**۲۰۰۹ ← Microservices**

**۲۰۱۲ ← Clean Architecture**

**چالشی که برای ما یادگیرنده ایجاد شده این است که با جنگلی از کلمات روبه‌رو هستیم؛ مثلاً معماری Style چیست و Pattern معماری چیست؟ کدام یک گفته می‌شود؟ و از این قبیل سؤالات.**

##### **Architecture در برابر Design**

در گذشته معمار وارد پروژه شده و business را می‌شناخت، دامین را می‌شناخت، اسکوپ را می‌شناخت و NFR را می‌شناخت، و طبق شناخت به‌دست‌آمده سیستمی را طراحی می‌کرد. به این فرآیند Architecture Characteristic گفته می‌شود.

در مرحلهٔ بعد حال یک استراکچر به معماری اشاره می‌کنیم — مثلاً اینکه monolithic باشد یا microservice — و نحوهٔ ارتباط بین کامپننت‌ها. حال بعد از انتخاب، شروع به ساخت قانون و ایجاد کامپوننت می‌کند.

در گذشته ارتباطی میان معمار و دولوپر وجود نداشت (معمار در کلی‌نگریست و دیزاین در جزئیات است).

##### **Architecture چیست؟**

Architecture دربارهٔ چیزهای مهم است.. هر چه که باشند. (Ralph Johanson)

اگر هر چیزی برای شما مهم است می‌تواند در معماری شما تاثیر داشته باشد، مثل Cost، Performance، تست و … . وقتی ما می‌گوییم معماری ما microservice است یعنی همهٔ جنبه‌ها را در نظر گرفته‌ایم؟! نه! جواب این است که ما سایر موارد را در نظر نمی‌گیریم؛ Architecture characteristic و Architecture decisions و Design Principleها.

##### **Architecture Pattern در برابر Architecture Style**

**Architecture Pattern:** { problem, context } → architecture approach;

در این فضا ما به یک مورد برخوردیم و دنبال راه‌حل می‌گردیم. در این مسیر می‌خواهیم از یک الگو برای حل استفاده کنیم. در این حوزه است. البته ممکن است Clean Architecture برای مثال در این موضوع در جاهایی فراتر از این حرف‌ها باشد، اما در نهایت یک **پترن** است.

**Architecture Style:** architecture structure;

##### **سبک معماری (Architecture Style)**

- **تعریف:** یک **الگوی کلی و سطح‌بالا** برای ساختاردهی کل سیستم
- **محدوده:** کل سیستم را پوشش می‌دهد
- **انتزاعی‌تر:** مفهومی و کلی است
- **مثال‌ها:** Layered (لایه‌ای)، Event-Driven، Microservices، Monolithic

<!-- Start of picture text -->
Style — Pattern — Modular Monolithic — CQRS — Microservice — Circuit Breaker — Service Oriented — Clean Architecture — Layered — Hexagonal Architecture
<!-- End of picture text -->

Style Layered if

##### **Clean Architecture**

Clean architecture یک pattern معماری است که مجموعه‌ای از راهنماها و اصول برای طراحی سیستم‌های نرم‌افزاری که ماژولار، قابل نگهداری و قابل تست هستند فراهم می‌کند.

##### **Anti-pattern مرد غارنشین یخ‌زده**

آنتی‌پترن مرد غارنشین یخ‌زده می‌گوید فردی بیاید و از قدیم بخواهد کاری را انجام دهد. کاری که انجام می‌دهد شبیه گذشته است. این موضوع در زمینهٔ معمارهای نرم‌افزار هم صدق می‌کند؛ چنانچه اگر فردی خودش را آپدیت نکند، پس معماری‌ای که انجام می‌دهد معماری گذشته است.

در حال حاضر معماران و مهندسین بسیار به هم نزدیک هستند.

**Architecture**

● Architecture Characteristics — معمار کمتر درگیر است، برنامه‌نویس بیشتر درگیر آن است.
● Design Principles
● Architecture Decisions
● Structure

وقتی می‌گوید برای مثال معماری ما مونولیتیک است فقط از این جنبه دیدیم.

##### **Architecture Characteristics**

از صحبت‌های بیزنس به ویژگی‌های آن می‌رسیم:

- Availability
- ● Reliability
- Testability
- Scalability
  - Recoverability
  - ● Performance ● Deployability ● Learnability
- Security
- Agility
- Fault Tolerance
- Elasticity

به‌صورت کلی ابتدا باید ویژگی‌های نرم‌افزار را دربیاوریم و بر اساس این ویژگی‌ها استایل و معماری نرم‌افزار را انتخاب کنیم. برای مثال اینکه microservice را انتخاب می‌کنیم بر اساس همین ویژگی‌هاست.

##### **Architecture Decisions**

معماری یک trade off است، یعنی اینکه شما موظف به پیاده‌سازی تمام موارد نیستید. می‌توانید قوانین و سری را بگذارید، ولی به‌صورت کلی این معمار است که به نسبت تیم تعیین می‌کند.

حال فرض کنید بنا به یک کاراکتر مورد نظر، معماری را انتخاب می‌کنید. حال از کجا نشان می‌دهید که این ویژگی به‌صورت درست و کامل پیاده‌سازی می‌شود؟ اینجاست که تیم فنی با Design Principles می‌توانند رسیدن به این ویژگی را تضمین کنند. برای مثال معماری microservice را با بحث Performance نشان دهید.

##### **Layered**

User Interface — Business Login/Access — Data Access

مشکل اصلی که در Layered وجود دارد این است که هر چیزی در لایهٔ اینفرا در این قسمت قرار می‌گیرد، Business به DataAccess کوبل شده است.

مشکل دیگر مرکزیت Data است. در معماری‌های بعدی می‌خواهیم Data centric را عوض کنیم.

<!-- Start of picture text -->
Services — User Interface — Data Access — IRepository — Repository
<!-- End of picture text -->

خوبی این روش این است که وابستگی به Data Access حذف شد. اینترفیس در لایهٔ سرویس شد و پیاده‌سازی آن در لایهٔ Data Access. در نتیجه اگر فردا روزی بخواهیم پیاده‌سازی را عوض کنیم به راحتی این اتفاق صورت می‌گیرد. این نگرش بسیار شبیه Port and adapter pattern است.

Services — User Interface — Data Access — Port — Adapter

**Port and adapter pattern**

###### **Hexagonal Architecture**

Primary / Driving

<!-- Start of picture text -->
User Interface — Data Access — Secondary/Driven — API — Application Core — Command — Sms Service — Line
<!-- End of picture text -->

معماری Onion حول همین موضوع می‌چرخد با این تفاوت که گفت من می‌خواهم حتی Core را هم دسته‌بندی کنم.

Onion Architecture

هدف عمدهٔ ما این است که تمرکز و مرکزیت بر روی Domain قرار گیرد.

اولین کاری که معماری پیازی به نسبت کلین معماری من کرد این بود که در لایهٔ Domain می‌بینم Domain Serviceها کاملاً وابستگی به Domain دارند. در کلین معماری یک الیه را وابسته به DI استفاده میکرد.

# CQRS + MediatR

بین دو معماری CQS و CQRS تفاوت‌هایی وجود دارد. چند سال قبل این تفکر در سطح متد بود بدین معنی که نمی‌شود هم شما کوئری داشته باشی هم کامند؛ یعنی در یک خط بیای یک واکشی از دیتابیس داشته باشی و چند خط بعد بیای یک اکشن به دیتابیس بزنی.

این تفکر در ادامه به سطوح بالاتری رفت و در سطح سرویس و اپلیکیشن نیز مطرح شد.

یک مشکلی که CQRS حل می‌کند این است که وابستگی بین اپ‌ها را حذف می‌کند، یعنی read را با یک tech و command را با یک tech دیگر می‌زنیم.

CQRS با event sourcing خیلی خوب می‌شود انجام داد.

Materialized Pattern

حال جدا کردن این اینترفیس‌ها در CQRS یک الگویی را ایجاد می‌کند که این الگو را Materialized Pattern است. MediatoR.

در این فرآیند از اسم‌گذاری‌ها از dto به command تبدیل شد.

# Microservices

ما در این معماری method call را تبدیل کردیم به Service Call.

an approach to developing a single application as a suite of small services, each running in its own process and communicating with lightweight mechanisms. […] built around business capabilities and independently deployable by fully automated deployment machinery — Martin Fowler

A microservice is an independently deployable component of bounded scope that supports interoperability through message-based communication. Microservice architecture is a style of engineering highly automated, evolvable software systems made up of capability-aligned microservices.

# گام‌های up and running

- Team design
- Microservice design
- Data design
- ● Cloud platform
- Microservice development
- ● Release and change

## ویژگی‌های decision خوب

● **Context:** چالش چیست؟ مسئله‌ای که می‌خواهیم حل کنیم چیست؟ محدودیت‌ها چه هستند؟ یک decision record باید خلاصه‌ای از این عناصر زمینه‌ای به ما بدهد. تا بتوانیم منطق یک تصمیم و اینکه چرا ممکن است نیاز به به‌روزرسانی داشته باشد را بفهمیم.

- **Alternatives:** یک تصمیم تصمیم نیست مگر اینکه انتخابی برای انجام دادن وجود داشته باشد. یک decision record خوب باید به ما کمک کند بدانیم انتخاب‌ها چه هستند. این به درک بهتر context و «فضای انتخاب» در زمان تصمیم‌گیری کمک می‌کند.
- **Choice:** در قلب یک تصمیم انتخاب است. هر decision record باید انتخاب انجام‌شده را مستند کند.
- **Impact:** تصمیم‌ها پیامد دارند و یک decision record باید پیامدهای مهم را مستند کند. trade-offها چه هستند؟ انتخاب ما چگونه روی روش کارمان یا تصمیم‌های دیگری که باید گرفته شوند اثر می‌گذارد؟

###### **Key Decision: Team Size Should Be Limited**

تیم‌هایی که در سیستم ما کار می‌کنند باید هر کدام بیش از هشت نفر نباشند.

**Key Decision: Principles for Team Membership Should Be Defined**

تیم‌ها باید cross-functional باشند و فقط از اعضایی تشکیل شوند که می‌توانند به خروجی، سرویس یا محصول تیم ارزش اضافه کنند.

Service = software component

روش SEEDs (Seven essential evolution of design)

1. شناسایی actorها
2. شناسایی کارهایی که actorها باید انجام دهند
3. کشف patternهای تعامل با sequence diagram
4. استخراج actionها و queryهای سطح‌بالا بر اساس jobs to be done (JTBDها) و patternهای تعامل
5. توصیف هر query و action به‌شکل یک specification، با یک استاندارد باز (مثل OpenAPI Specification [OAS] یا GraphQL schemaها)
6. گرفتن feedback روی API specification
7. پیاده‌سازی microservices

# Data isolation

در معماری‌های قبلی یک دیتابیس داشتیم، ولی در microservices مالکیت دیتا در هر یک مخصوص خود آن سرویس است. یعنی دیتا پخش نشه.

# API Layer

این یک مورد آپشنال است و می‌تواند داشته باشد یا خیر. جزو هویت‌های اصلی نیست. آیا ما می‌توانیم micro-frontend داشته باشیم؟ این امکان فراهم است، ولی آپشنال است.

# Operational Reuse

ما یک سری عملیات داریم که باید reuse شوند، مثل مانیتورینگ، مثل logging. آیا اینکه یک فرآیند یا سرویس مشترک برای این تیپ نیازمندی‌ها داشته باشیم درست است؟

تا حدی می‌توان گفت شما وابسته می‌شوی به یک سرویس دیگر و از طرفی ارتباط یا تراکنش به آن سرویس نیز صورت می‌گیرد. پس فکر کن!

پاسخ این است که در بین این‌ها SideCar Pattern است که در Deployment می‌توانیم پیاده‌سازی کنیم.

# Orchestration در برابر Choreography

در فضای ارتباط این دو دسته را داریم. در Orchestration هر سرویس کار خود را انجام می‌دهد، فقط یک واسطه برای هماهنگی مورد نیاز است. پس هر چیزی که بیاید وسط و مدیریت انجام دهد را می‌گویند. Mediator جزوی از این است.

در choreography ما یک رهبر واحد نداریم و خود هر سرویس به‌صورت جداگانه است، مثل event sourcing.

# تراکنش و Saga

تراکنش‌ها باید ایزوله باشند.

پیشنهاد می‌شود تا جای امکان تراکنش‌ها را بین تراکنش‌هایتان انجام ندهید. اگر مجبور هستید این کار را انجام دهید، روی دانه‌بندی‌تان فکر کنید.

در Saga می‌گوید هر کس local transaction را کامیت کند.

Fallacy: The Network is Reliable!

در ساده‌ترین حالت بین دو سرویس می‌خواهیم یک ارتباط REST داشته باشیم.

الگوی Retry برای اطمینان از انجام عملیات است.

الگوی Circuit Breaker برای هندل اینکه اگر سرویس اصلاً پایین بود و همین‌طور کاربر، نگذاریم و SLA داریم که طی X ثانیه جواب بدهیم.

با پکیج Polly این کار را می‌کنیم.

<!-- Start of picture text -->
این کار را می‌کنیم
<!-- End of picture text -->

Circuit Breaker Pattern

Circuit Breaker Pattern States

Fallacy: Latency is zero

آیا واقعیت این است که وقتی ما داریم سرویس صدا می‌زنیم، زمانی برای کال اتفاق می‌افتد؟ دو سرویس را می‌دانیم؟ آیا دانستن این Avg فایده دارد؟ بله، چون در chain کردن این‌ها بسیار مهم است.

# Service Discovery چیست؟

DNS

Dynamic server-side environment (IP address and port)

مثل یک دیتابیس که در آن رکوردی از نام دامنه و IP داریم و به یک سرور می‌رسیم.

Scalability در برابر Elasticity
