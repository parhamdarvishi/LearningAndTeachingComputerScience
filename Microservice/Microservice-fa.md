---
title: Microservices — متن اصلی
lang: fa
dir: rtl
tags:
  - microservices
  - source
created: 2026-11-15
---

Microservice

> [!note] دربارهٔ این فایل
> این فایل ترجمهٔ فارسی مطالب منبع اصلی (`Microservice.md`) است. متن اصلی ترکیبی از انگلیسی و فارسی است (و بخش‌هایی از آن به‌هم‌ریخته / دوبار encode شده بود)؛ در این نسخه **هر جمله به فارسی روان ترجمه شده** و **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند**. بلوک‌های تصویر (picture text) و عبارت‌های انگلیسی اصلی همان‌طور که هستند آمده‌اند.

# Microservices

در این معماری . Service Call را تبدیل کردیم به method call

an approach to developing a single application as a suite of small services, each running in its own process and communicating with lightweight mechanisms. […] built around business capabilities and independently deployable by fully automated deployment machinery  Martin Fowler A microservice is an **independently deployable component** of bounded that scope supports interoperability through message-based communication. Microservice architecture is a style of engineering highly automated, evolvable software systems made up of capability-aligned microservices.

<!-- Start of picture text -->
Design Patterns for Microservices<br>Decomposition Jl Integration Database Observabilty [MM Cross-Cutting<br>Patterns Patterns Patterns Patterns fiMConcern Patterns<br>Decompose by<br>pais Api Gateway Database per tog external<br>ipusiiees Pattern Service Aggregation Contiguration<br>DecomposeSubdomain by AggregatorPattern Database{seared PerformanceMetrics percefeces<br>DecomposeTransactionsby Eroxy Panter ‘Cars DistributedTracing CircuttPatternereaker<br>Strangler Gateway Blue-Green<br>Pattern Routing Event Sourcing Health Check nmePattern<br>Pattern ploy<br>Chained<br>Pattern<br>Client-side ur<br>‘Composition<br>Pattern<br><!-- End of picture text -->

# Decomposition Pattern

در **microservices architecture**، **decomposition pattern** به **استراتژی تجزیهٔ یک سیستم monolithic به سرویس‌های کوچک‌تر و مستقل** اشاره دارد. هر سرویس حول یک **business capability** یا **functional responsibility** مشخص طراحی می‌شود، که scalability، maintainability و استقرار مستقل را ممکن می‌کند.

# Why Decomposition Matters

در یک monolith، همهٔ قابلیت‌ها همان codebase، دیتابیس و pipeline استقرار را به اشتراک می‌گذارند. وقتی سیستم رشد می‌کند، چنین می‌شود:

- مقیاس‌دادن بخش‌های خاص سخت می‌شود

- استقرار تغییرات خطرناک می‌شود

- کار مستقل تیم‌ها دشوار می‌شود

# Decompose by Business Capability

سیستم را به سرویس‌هایی تقسیم کنید که با **business domainها** هم‌راستا هستند.

هر سرویس یک **business function سرتاسری** را انجام می‌دهد.

در یک برنامهٔ e-commerce:

- OrderService : سفارش‌ها را مدیریت می‌کند

- ProductService : محصولات را مدیریت می‌کند

- NotificationService : اعلان‌ها را مدیریت می‌کند

مزایا:

- ساختار کسب‌وکار را بازتاب می‌دهد (خوب برای domain-driven design)

- خودمختاری تیم را تشویق می‌کند

معایب:

- نیازمند درکی عمیق از domain است

- ● مرزها می‌توانند در ابتدا سخت تعریف شوند

# Strangler Pattern

**Strangler Pattern** یک **استراتژی مهاجرت** است که برای **جایگزینی تدریجی یک برنامهٔ monolithic** با یک سیستم جدید مبتنی بر microservices به کار می‌رود — **بدون بازنویسی کامل یا downtime**.

نامش از **Strangler Fig Tree** گرفته شده، که دور یک درخت موجود رشد می‌کند و کم‌کم جایگزینش می‌شود تا درخت قدیمی ناپدید شود.

به‌جای بازنویسی کل برنامهٔ monolithic از صفر (که خطرناک، گران و زمان‌بر است)، **تکه‌تکه** آن را با microserviceهای جدید **جایگزین می‌کنید**.

در هر لحظه:

- بخشی از قابلیت هنوز در **monolith قدیمی** اجرا می‌شود.

- بقیه توسط **microserviceهای جدید** انجام می‌شود.

با گذر زمان، monolith از هستی **«خفه» (strangled)** می‌شود.

# Strangler Pattern (Steps)

1. یک لایهٔ façade یا proxy برپا کنید

2. یک ماژول یا قابلیت را برای جایگزینی شناسایی کنید

3. سرویس جدید را بسازید

4. ترافیک را هدایت کنید

5. فرآیند را تکرار کنید

Circuit Breaker State Transitions (قطع‌کننده مدار)

Bulkhead Pattern The Bulkhead pattern is an architectural design principle used in APIs and microservices to isolate system components into separate pools of resources. This prevents a failure or overload in one part of the system from causing a cascading failure that brings down the entire application, improving overall resilience. The name is inspired by the watertight compartments, or bulkheads, of a ship's hull, which contain flooding to a single section and prevent the vessel from sinking. <mark>_</mark> . این الگو جز الگو طراحی برای پایداری سیستم‌ها است

# BulkHead مفهوم

در کشتی‌ها، بدنه به بخش‌های جداگانه تقسیم می‌شود که با دیواره‌های فلزی ضدآب (Bulkhead) از هم جدا شده‌اند: اگر بدنه در یک قسمت سوراخ شود

- فقط همان بخش آب می‌گیرد
- آب به بقیهٔ قسمت‌ها منتقل نمی‌شود
- کل کشتی غرق نمی‌شود

# Partition in BulkHead

نمونه‌هایی از این فرآیند:

- Thread pool جدا برای هر سرویس
- Connection pool جدا برای هر مشتری مهم
- دیتابیس جدا برای هر Tenant مهم
- Kubernetes namespace جدا
- Rate limit جدا برای هر client

<!-- Start of picture text -->
©<br>OF<br><!-- End of picture text -->

## Sidecar Pattern

<u>htps://learn.microsoft .com/ent</u> -us/azure/architecture/paterns/sidecart

### System Stability Two Factors

**Fiddling (دستکاری دستی سیستم):** مواردی که به صورت دستی در سیستم اتفاق می‌افتد، خطر محسوب می‌شوند. مثال:

- ○ پاک کردن فایل
- ○ تغییر config
- ○ kill کردن process
- ○ restart دستی سرویس

ایده اصلی: سیستم باید بتواند بدون دخالت انسان برای مدت نامحدود اجرا شود

**Steady State (حفظ تعادل مصرف منابع):** الگوی

- ایده اصلی: اگر یک سطل آب را تصور کنیم، میزان سرعت ورود و خروج آب به سطل اگر یکسان باشد آنگاه میزان ثابت است
- ○ باید حواس ما به event / eventually overflow باشد

# Steady State

به هر چیزی فکر می‌کنیم باید به قسمت برعکسش هم فکر کنیم.

- پر شدن disk
- کند شدن دیتابیس
- خطاهای I/O
- افزایش latency
- crash شدن سرور

برعکس آن‌ها:

- log rotation
- data purge
- cache eviction
- queue consumer

# Fail Fast

وقتی سیستم کند پاسخ می‌دهد:

- Threadها اشغال می‌شوند
- Connection Pool پر می‌شود
- صف‌ها طولانی می‌شوند
- Timeout رخ می‌دهد
- سیستم‌های دیگر هم تحت فشار قرار می‌گیرند

این می‌شود **Cascading Failure**. اما اگر سریع خطا بدهی:

- منابع آزاد می‌مانند
- سیستم ظرفیت خود را حفظ می‌کند
- فشار منتشر نمی‌شود

# Web API Service - Core Infra feature

- API Versioning

- Logging

- Metrics & Monitoring

- Health Checks

- Dependency Injection (DI)

Web API Service - Security Feature

- **Authentication**

   - JWT

   - OAuth2

   - API keys

   - external identity providers

- **Authorization**

   - Role-based

   - Policy-based access control

- **HTTPS Enforcement & CORS**

- Secure communication and controlled cross-origin access.

- ● **Rate Limiting / Throttling**

- Prevent abuse and protect backend from excessive requests.

- ● **Data Protection & Encryption**

   - Secure sensitive data at rest and in transit.

Web API Service - Operational & Devops

- **Configuration Management**

   - Use appsettings.json

   - environment variables,

   - Vault or ..

- **Dockerization**

   - Containerize the service for consistent deployment.

- **CI/CD Integration**

   - Automate build/test/deploy

- **OpenAPI / Swagger**

   - Document APIs for discoverability and testing.

Web API Service - Performance and Reliability

- **Caching**

   - In-memory (MemoryCache)

   - Distributed (Redis) to reduce latency.

- **Retry & Circuit Breaker Policies**

   - Resilience using Polly for external call failures.

- **Asynchronous Processing / Background Jobs**

   - Hangfire

   - Hosted services

   - Message queues (RabbitMQ, Kafka).

# Data Integration

- **Database Integration with EF Core**

ORM برای دیتابیس‌های relational با پشتیبانی از migrations و LINQ.

- **Message Queue Integration**

انتشار/مصرف پیام‌ها از طریق RabbitMQ، Kafka، Azure Service Bus و غیره.

#### Monolithic deployment approach

<!-- Start of picture text -->
Microservices application approach<br><!-- End of picture text -->

<!-- Start of picture text -->
+ A traditional application has App 1 + Amicroservice application App 1 App 2<br>most of its functionality within a segregates functionality into (a (a >»<br>few processes that are | im separate smaller services. ! @ ' @ '<br>componentized with layers and ir * Scales out by deploying each | @ 1 @ H<br>libraries. service independently with =| © ak @ }<br>+ Scales by cloning the app on multiple instances across oo ee<br>multiple servers/VMs servers/VMs —<br>te) . :) “ee BE icroserviceit<br>[s] qa oe : @ Fine-grained eo<br>‘ densityservicesof :<br>cd) = Needthe to deploy theful oe‘a® o.© a<br><!-- End of picture text -->

<mark>_</mark> What is Sharding?

<mark>_</mark> What is Correlation-Id?

# Service-oriented architecture

SOA یعنی برنامه‌تان را با **تجزیه به چند سرویس** ساختار دهید (اغلب به‌شکل **سرویس‌های HTTP**) که می‌توانند به انواع مختلفی مثل subsystemها یا tierها دسته‌بندی شوند. این سرویس‌ها اکنون می‌توانند به‌عنوان کانتینرهای Docker مستقر شوند، که مشکل استقرار را حل می‌کند، چون همهٔ dependencyها در image کانتینر گنجانده شده‌اند. اما وقتی به **scale up کردن برنامه‌های SOA** نیاز دارید، ممکن است با چالش‌های scalability و availability مواجه شوید اگر روی hostهای تک Docker مستقر می‌کنید. این‌جاست که نرم‌افزار clustering Docker یا یک orchestrator کمک می‌کند، همان‌طور که در بخش‌های بعدی که رویکردهای استقرار microservices توضیح داده شده، توضیح داده شده است.

چطور inter-service communication را در microservices مدیریت می‌کنید؟

Inter-service communication می‌تواند مدیریت شود با:

- ارتباط هم‌گام HTTP/REST یا gRPC برای ارتباط بلادرنگ

- ارتباط ناهم‌گام با استفاده از message brokerها (مثلاً RabbitMQ، Kafka)

- ارتباط event-driven برای سرویس‌های جدا از هم (decoupled)

هر رویکرد مصالحه‌هایی از نظر latency، complexity و fault tolerance دارد.
