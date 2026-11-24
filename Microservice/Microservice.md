





Microservice 

# Microservices 

. Service Call را تبدیل کردیم به method call ما در این معماری 

an approach to developing a single application as a suite of small services, each running in its own process and communicating with lightweight mechanisms. […] built around business capabilities and independently deployable by fully automated deployment machinery  Martin Fowler A microservice is an **independently deployable component** of bounded that scope supports interoperability through message-based communication. Microservice architecture is a style of engineering highly automated, evolvable software systems made up of capability-aligned microservices. 



<!-- Start of picture text -->
Design Patterns for Microservices<br>Decomposition Jl Integration Database Observabilty [MM Cross-Cutting<br>Patterns Patterns Patterns Patterns fiMConcern Patterns<br>Decompose by<br>pais Api Gateway Database per tog external<br>ipusiiees Pattern Service Aggregation Contiguration<br>DecomposeSubdomain by AggregatorPattern Database{seared PerformanceMetrics percefeces<br>DecomposeTransactionsby Eroxy Panter ‘Cars DistributedTracing CircuttPatternereaker<br>Strangler Gateway Blue-Green<br>Pattern Routing Event Sourcing Health Check nmePattern<br>Pattern ploy<br>Chained<br>Pattern<br>Client-side ur<br>‘Composition<br>Pattern<br><!-- End of picture text -->

# Decomposition Pattern 

In **microservices architecture** , the **decomposition pattern** refers to the **strategy of breaking down a monolithic system into smaller, independent services** . Each service is designed around a specific **business capability** or **functional responsibility** , which allows for scalability, maintainability, and independent deployment. 



# Why Decomposition Matters 

In a monolith, all features share the same codebase, database, and deployment pipeline. As the system grows, it becomes: 

- Hard to scale specific parts 

- Risky to deploy changes 

- Difficult for teams to work independently 

# Decompose by Business Capability 

Break the system into services that align with **business domains** . 

Each service handles one **end-to-end business function** . 

In an e-commerce app: 

- OrderService : manages orders 

- ProductService : manage products 

- NotificationService : manage notifications 

Pros: 

- Mirrors business structure (good for domain-driven design) 

- Encourages team autonomy 

Cons: 

- Needs a deep understanding of the domain 

- ● Boundaries can be hard to define initially 

# Strangler Pattern 

The **Strangler Pattern** is a **migration strategy** used to gradually **replace a monolithic application** with a new microservices-based system — **without a complete rewrite or downtime** . 

It’s named after the **Strangler Fig Tree** , which grows around an existing tree, slowly replacing it until the old tree disappears. 

Instead of rewriting your entire monolithic app from scratch (which is risky, expensive, and timeconsuming), you **incrementally replace pieces** of it with new microservices. 

At any given time: 

- Part of the functionality still runs in the **old monolith** . 

- The rest is handled by the **new microservices** . 

Over time, the monolith is **“strangled”** out of existence. 

# Strangler Pattern (Steps) 

1. Set up a façade or proxy layer 

2. Identify a module or feature to replace 

3. Build the new service 

4. Redirect traffic 

5. Repeat the process 





Circuit Breaker State Transitions (قطع‌کننده مدار) 

Bulkhead Pattern The Bulkhead pattern is an architectural design principle used in APIs and microservices to isolate system components into separate pools of resources. This prevents a failure or overload in one part of the system from causing a cascading failure that brings down the entire application, improving overall resilience. The name is inspired by the watertight compartments, or bulkheads, of a ship's hull, which contain flooding to a single section and prevent the vessel from sinking. <mark>_</mark> .این‌الگو‌جز‌الگو‌طراحی‌برای‌پایداری‌سیستم‌ها 

# BulkHead مفهوم 

) از( در کشتی ها، بدنه به بخش های جداگانه تقسیم می شود که با دیواره های فلزی ضدآبBulkhead .هم جدا شده اند :اگر بدنه در یک قسمت سوراخ شود 

فقط همان بخش آب می گیرد ● آب به بقیٔه قسمت ها منتقل نمی شود ● کل کشتی غرق نمی شود ● 

# Partition in BulkHead 



:نمونه هایی از این فرآیند 

Thread pool جدا برای هر سرویس ● Connection pool جدا برای هر مشتری مهم ● دیتابیس جدا برای هرTenant مهم ● Kubernetes namespace جدا ● جدا برای هرclientRate limit ● 



<!-- Start of picture text -->
©<br>OF<br><!-- End of picture text -->

## Sidecar Pattern 

<u>htps://learn.microsoft .com/ent</u> -us/azure/architecture/paterns/sidecart 



### System Stability Two Factors 

مواردی که به صورت دستی در سیستم اتفاق می **:) (دستکاری دستی سیستمFiddling** خطر ● :افتد.مثال پاک کردن فایل ○ ○ تغییرconfig کردنprocesskill ○ restart دستی سرویس ○ 

.سیستم باید بتواند بدون دخالت انسان برای مدت نامحدود اجرا شود :ایده اصلی ■ **:) (حفظ تعادل مصرف منابعSteady State** الگوی ● ایده اصلی: اگر یک سطل آب را تصور کنیم میزان سرعت ورود و خروج آب به سطل اگر یکسان ○ .باشد آنگاه میزان ثابت است .  باشد ○ باید حواس ما بهeventually overflow 

# Steady State 

. به هر چیزی فکر میکنیم باید به قسمت برعکسش هم فکر کنیم 

disk پر شدن ● کند شدن دیتابیس ● I/O خطاهای ● latency افزایش ● شدن سرور crash ● : برعکس آنها ● log rotation data purge ● ● cache eviction queue consumer ● 

# Fail Fast 

:وقتی سیستم کند پاسخ می دهد Thread ها اشغال می شوند ● Connection Pool پر می شود ● صف ها طوالنی می شوند ● Timeout رخ می دهد ● سیستم های دیگر هم تحت فشار قرار می گیرند ● 

. **Cascading Failure** این می شود :اما اگر سریع خطا بدهی منابع آزاد می مانند ● سیستم ظرفیت خود را حفظ می کند ● فشار منتشر نمی شود ● 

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

ORM for relational databases with migrations and LINQ support. 

- **Message Queue Integration** 

Publish/consume messages via RabbitMQ, Kafka, Azure Service Bus, etc. 



#### Monolithic deployment approach 



<!-- Start of picture text -->
Microservices application approach<br><!-- End of picture text -->



<!-- Start of picture text -->
+ A traditional application has App 1 + Amicroservice application App 1 App 2<br>most of its functionality within a segregates functionality into (a (a >»<br>few processes that are | im separate smaller services. ! @ ' @ '<br>componentized with layers and ir * Scales out by deploying each | @ 1 @ H<br>libraries. service independently with =| © ak @ }<br>+ Scales by cloning the app on multiple instances across oo ee<br>multiple servers/VMs servers/VMs —<br>te) . :) “ee BE icroserviceit<br>[s] qa oe : @ Fine-grained eo<br>‘ densityservicesof :<br>cd) = Needthe to deployful oe‘a® o.© a<br><!-- End of picture text -->

<mark>_</mark> What is Sharding? 

<mark>_</mark> What is Correlation-Id? 

# Service-oriented architecture 

SOA means that you structure your application by  decomposing it into multiple services (most commonly as HTTP services) that can be classified as different types like subsystems or tiers. Those services can now be deployed as Docker containers, which solves deployment issues, because 

all the dependencies are included in the container image. However, when you need to scale up SOA 

applications, you might have scalability and availability challenges if you’re deploying based on single 

Docker hosts. This is where Docker clustering software or an orchestrator can help you, as explained in 

later sections where deployment approaches for microservices are described. 

How do you handle inter-service communication in microservices? 

Inter-service communication can be handled using: 

- Synchronous HTTP/REST or gRPC for real-time communication 

- Asynchronous communication using message brokers (e.g., RabbitMQ, Kafka) 

- Event-driven communication for decoupled services 

Each approach has trade-offs in terms of latency, complexity, and fault tolerance. 

