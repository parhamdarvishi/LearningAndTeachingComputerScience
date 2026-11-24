





System Design 

###### Reference 

- <u>htps://www.linkedin.com/posts/nkt</u> -systemdesign-one_if-youre-serious-about-system-design-in-share- <u>7452333279862472704-Ib_6/?utm_source=share&utm_medium=member_desktop&rcm=ACoAACa5i nMBsQDnUQtICH4Bw5tO6PJTASbLygo</u> 

- <u>htps://www.linkedin.com/feed/update/urn:li:actt vity:7424305668846899200/i</u> 



### Sessions 

**1. Foundations of System Design** 

   - a. Why system design matters in software engineering 

   - b. Key principles: 

      - i. scalability, 

      - ii. Availability 

      - iii. Reliability 

      - iv. Maintainability 

      - v. Fault tolerance 

   - c. Architectural styles: monolith vs. microservices vs. serverless 

   - d. Client-server & 3-tier architecture basics 

   - e. API Styles 

### Sessions 

###### **1. Building Blocks** 

- a. Databases: SQL vs. NoSQL, sharding, replication, partitioning 

- b. Caching: Redis, Memcached, when and why 

- c. Load balancing & reverse proxies 

- d. Message queues & event-driven systems (Kafka, RabbitMQ, etc.) 

### Sessions 

**1. Scale** 

   - a. CAP theorem, consistency models (strong vs eventual) 

   - b. Distributed systems challenges: leader election, consensus, replication 

      - lag 

   - c. CDNs and edge computing (serving content globally) 

   - d. Rate limiting, throttling, and handling traffic spikes 

### Sessions 

- Observability: logging, monitoring, metrics, tracing (Grafana, Prometheus, ELK) 

- Security & authentication at scale (OAuth, JWT, API keys) 

- Resiliency patterns: circuit breaker, retries, fallback 

- Cost vs performance trade-offs in design 

- Final group project: _Design Spotify/Netflix/Uber-like system_ 

   - Teams present design diagrams 

   - Peer feedback & discussion 

### What is System Design? 

**System Design** is the process of defining the structure, components, interfaces, and data flow of a software system to meet specific requirements. It’s essentially the **blueprint** of how the system will work before actual implementation. 



Business Requirement Document (BRD) 

)(  سندی رسمی است که نیازهای تجاریBusiness Needs **Business Requirement Document (BRD)** .یک پروژه را به صورت شفاف، ساختارمند و قابل توافق بین ذی نفعان بیان می کند 

BRD » پاسخ می دهد به این سؤال اساسی: «کسب وکار دقیقا چه می خواهد و چرا؟<sup>@</sup> . است، نه جزئیات فنی پیاده سازی **نیازهای کسب وکار** روی 🔹 تمرکزBRD 

.🔹 مخاطبان آن معموًال مدیران، تحلیلگران کسب وکار، کارفرما، ذی نفعان و تیم های اجرایی هستند<sup>@</sup> 

.، طراحی، توسعه و تست محسوب می شود 🔹 پایه و مرجع اصلی برایScope 



BRD VS Problem Statement 

###### سناریو آموزشی 

.طراحی سیستمی که تاکسی اینترنتی :کاربر 

ل دستی **ا** اطالعات هویتی باید از سرویس های ب .اطالعات هویتی برای همه نقش ها .نقش های راننده، مسافر، پشتیبان .درون شهری تارگت سفارش هاست  .وریفای بشه :پرداخت 

.پس پرداخت ها میتواند آنالین یا اعتباری یا از کیف پول یا نقدی باشد :سفر 

)بر اساس زمان و لوکیشن نزدیک( .تخصیص مسافر به راننده چطور انجام میشود .نوع سفر هم مشخص شود .الگوریتم محاسبه قیمت به چه صورت است؟ نردبان قیمت هم داریم پشتیبانی .فرآیند پشتیبانی؟ راه های پشتیبانی برای ما به صورت تماس یا چت هست 

###### Functional Requirements 

define _what_ the system should do - the specific behaviors, features, and functions: 

- User login and authentication 

- Process payment transactions 

- Generate reports 

- Send email notifications 

- Search and filter data 

- CRUD operations (Create, Read, Update, Delete) 

### Non-Functional Requirements 

_how_ the system should perform - the quality attributes and constraints: 

- **Performance** : Response time under 2 seconds, handle 1000 concurrent users 

- ● **Security** : Data encryption, role-based access control 

- **Scalability** : Support growth to 100,000 users 

- **Reliability** : 99.9% uptime 

- **Usability** : Intuitive interface, accessible to users with disabilities 

- **Maintainability** : Modular code, comprehensive documentation 

- **Compatibility** : Works on Chrome, Firefox, Safari 

سناریو 

- . 

- بتوانیم از لطفا سامانه داشته باشید که هم از طریق موبایل اپلیکشن و هم از طریق سایت در دسترس باشد . 

- دیتای مربوط به ارز دیجیتال ما طریق این سرویس بتوانیم عملیات خرید و فروش یک ارز دیجیتال را داشته باشی . از طریق یک پروایدر دریافت میشود 

. برای مشاهده آخرین قیمت ها نیازی به احراز نیست همه کاربران برای خرید وفروش باید احراز شوند .میباشد 24 در 7 سرویس یک سرویس . لترین حالت ممکن باشد **ا** امنیت آن باید در ب سرعت سیستم باید قابل قبول باشد . هفته ای سه بار کمپین تلویزینوی داریم 

. داریم Support ما برای پشتیبانی نیاز به سرویس . ما برای فاکتور و مالیات نیاز به سرویس مالی و حسابداری داریم 



<!-- Start of picture text -->
Product A Product B<br>: Backend Side) ' ros<br>H eat ; H es 86<br>on i , eg Sema | Dm<br>Gum 2...” Aen, | ee<br>Te onnnnne-| Appleton re ion. cm is —— 4 |<br>H | cee ! Service B } 4 Hace awe! @!<br>“{@0O8) || i<br>Frontend Sick For Mowittorin ae<br>Log<br><!-- End of picture text -->

### Some Question Around System Design 

**Messenger challenge** – If WhatsApp suddenly had 1 billion _new users in a week_ , what parts of its system would break first, and how would you fix it? 

**Application scale-up** – How would you design Instagram’s "infinite scroll" so that people never run out of new posts without overloading servers? 

**Application at 8 PM** – Everyone in the world presses play at the same time. What happens to Netflix’s servers? How would you prepare for that? 

**Uber in your city** – How would you make sure drivers and passengers are matched _within seconds_ during peak traffic hours? 

### Some Question Around System Design 

**Amazon shopping cart** – What happens if two people try to buy the _last item_ in stock at the exact same time? 

**Twitter trending topics** – How would you track "trending hashtags" across the globe in real time without slowing down tweets? 

**Online exams** – If 1 million students start an exam at the same time, how would you prevent cheating and system crashes? 

**Google Maps traffic** – How does Google Maps know in real time that a street is jammed? What system design ideas make that possible? 

**Spotify offline mode** – If you lose internet but still want to listen to your playlists, how would Spotify design this feature? 

**High-Level Design (HLD)** HLD serves as the architectural blueprint of a software system. It provides a broad overview of the system, helping stakeholders and developers understand its core structure. Key Components of HLD: ● **System Modules:** Identifies major components like databases, microservices, and APIs. ● **Component Interactions:** Defines how different modules communicate. ● **Technology Stack:** Specifies programming languages, frameworks, and cloud services (e.g., Python, Java, AWS). ● **Design Patterns and Principles:** Establishes best practices for maintainability and scalability. <mark>_</mark> **What not How!** 

**What is Low-Level Design (LLD)?** Once HLD is finalized, LLD dives into the specifics, detailing the implementation of each component. Key Components of LLD ● Class Diagrams and Functions: Defines objects, methods, and their interactions. ● Database Schema: Specifies tables, columns, and relationships. ● API Specifications: Details endpoints, request parameters, and response structures. ● <mark>_</mark> Code Logic: Outlines data flow and algorithmic operations. 

Client Side Rendering & Server Side Rendering 



|Feature|High-LevelDesign(HLD)|Low-LevelDesign(LLD)|
|---|---|---|
|Focus|What to build?|How to build it?|
|Details|Broadsystem overview|Detailed technical specifications|
|Used By|Architects, senior developers|Developers, testers|
|Diagrams|Systemarchitecturediagrams|Code-leveldiagrams|





<!-- Start of picture text -->
Practicality w # i wi Accuracy<br>Efficient ow ; Objectives of :  ) Reliability<br>\ System Design Jfy :<br>Optimizationoa : ad " [ ) Scalable<br><!-- End of picture text -->

TOP 30 SYSTEM DESIGN CONCEPTS 

1. Client-Server Architecture 11. SQL vs NoSQL 

2. IP Address 

12. Vertical Scaling 

21. CAP Theorem 22. Blob Storage 

3. DNS 

13. Horizontal Scaling 

23. CDN 

4. Proxy / Reverse Proxy 

14. Load Balancers 

24. WebSockets 

5. Latency 

15. Database Indexing 

25. Webhooks 

6. HTTP/HTTPS 7. APIs 

16. Replication 

17. Sharding 

26. Microservices 

27. Message Queues 

8. Rest API 

18. Vertical Partitioning 

28. Rate Limiting 

9. GraphQL 

19. Caching 

29. API Gateways 

10. Databases 

20. Denormalization 

30. Idempotency 

### Server? 

A **server** in software and computing is a system (either **hardware** , **software** , or both) that provides services, resources, or data to other systems—called **clients** —over a network. 

Type of Servers: 

- **Web Server** : serves web pages (HTML, CSS, JS). 

- **Application Server** : runs business logic and APIs. 

- **Database Server** : stores and manages structured data. 

- **File Server** : stores and shares files. 

- **Mail Server** : handles email sending/receiving. 

- **Proxy Server** : acts as an intermediary to filter or redirect traffic. 







Introduction To Architecture 

+m Architecture characteristics -t-———————> S(EeEEeEEE S| =4 i) 8. 5 a ‘=aoO 

—————— Structure ——————————___> 

If They ask you what is your architecture? 

“it’s a microservices architecture.” Here, the architect is only talking about the structure of the system, but not the architecture of the system. 

Knowledge of the architecture characteristics, architecture decisions, and design principles is also needed to fully understand the architecture of the system. 



<!-- Start of picture text -->
md<br>= J ?<br>oO -<br>i<br>Cc<br>=<br>a<br>8.<br>S Only the business and services layer can<br>a access the persistence layer<br><!-- End of picture text -->



Architecture Versus Design 



### Technical breadth & Technical depth 



As an architect, breadth is more important than depth. 



<!-- Start of picture text -->
DS 7<br>Bee Sw<br>o | 3<br>Without With<br><!-- End of picture text -->

Modularity 

Architecture Characteristics Defined 

Software solution consists of both domain requirement and architecture characters. 



### Operational Architecture Characteristics 

● Availability 

● Continuity(تداوم) 

● Performance 

- Recoverability 

● Reliability/Safety 

● Robustness 

● Scalability 



### Structural Architecture Characteristics 

● Configurability 

● Extensibility 

● Install ability 

● Reuse 

- Localization 

- Maintainability 

- Portability 

- Supportability 

● Upgradeability 



### Cross-Cutting Architecture Characteristics 

● Accessibility ● Archivability 

- Authentication 

- Authorization 

- Legal 

- ● Privacy ● Security 

- Supportability 

- ● Usability 



|Extracting Arch<br>Understanding th<br>architect to transl<br>the basis for corre  i<br>Domain Concern<br>|itecture Characteristics from Domain Concerns<br>e key domain goals and domain situation allows an<br>ate those domain concerns to “-ilities,” which then forms<br>ct and justifiable architecture decisions.<br>Architecture Characteristics<br>|
|---|---|
|Mergers and<br>acquisition<br>Time to market<br>User satisfaction<br>|Interoperability, scalability, adaptability, extensibility<br>Agility,  testability, deploy ability<br>Performance, availability, fault tolerance, test ability,agility,security<br>|
|Competitive<br>advantage<br>|Agility, testability, deployability, scalability, availability, fault<br>tolerance<br>|
|Time and budget<br>|Simplicity, feasibility<br>|



##### Architecture Style 

An architecture style describes the topology, assumed and default architecture characteristics, both beneficial and detrimental. Monolithic 

- Pipeline architecture 

- Microkernel architecture 

Distributed 

- Event-driven architecture 

- Space-based architecture 

- Service-oriented architecture 

- Microservices architecture 







API & Types 







REST API with ASP.NET Core 

### API 

مخفف API برنامه رابط عنوان با و است Application Programming Interface API . مجموعه‌ای از قواعد و دستورالعمل‌هایی یک نویسی کاربردی ترجمه می‌شود ارتباط همدیگر با برنامه یک مختلف اجزای یا و نرم‌افزارها طریق از که است API . آن وظیفه ،هماست مشخص کامل اسم از که همانطور می‌کنند برقرار API . به عنوان برخی اوقات از مختلف به یکدیگر است اتصال دو شئ یا موجودیت . یاد می‌شود یک قرارداد بین ارائه دهنده اطالعات و کاربر اطالعات 



<!-- Start of picture text -->
Different types of APIs<br>> Web service APIs i Database APIs<br>> Library-based APIs » Operating systems<br>> Class-based APIs APIs<br>> Object remoting APIs f les APIs<br>Pear<br>> Internal service APIs AC 85<br>» External service APIs ‘ ZZ<br>» Composite APIs<br>» User experience APIs<br><!-- End of picture text -->

API Protocols (or API Styles) **𝟭𝗚𝗿𝗮𝗽𝗵𝗤𝗟** . : Imagine a flexible way to request specific data from an API. That's GraphQL! It allows developers to tailor responses and optimize performance. **𝟮𝗪𝗲𝗯𝗵𝗼𝗼𝗸𝘀** . : Think of instant updates and notifications between systems. Webhooks use HTTP callbacks to make this happen, keeping everything in sync. **𝟯𝗥𝗘𝗦𝗧** . : This is the classic API design, built on simplicity and statelessness. It's the foundation for countless web applications and services. **𝟰𝗦𝗲𝗿𝘃𝗲𝗿𝗦𝗲𝗻𝘁𝗘𝘃𝗲𝗻𝘁𝘀𝗦𝗦𝗘** . - ( ): Experience real-time data updates with SSE. This lightweight protocol is ideal for dynamic content and instant information. **𝟱𝗘𝗹𝗲𝗰𝘁𝗿𝗼𝗻𝗶𝗰𝗗𝗮𝘁𝗮𝗜𝗻𝘁𝗲𝗿𝗰𝗵𝗮𝗻𝗴𝗲𝗘𝗗𝗜** . ( ): Standardizes the exchange of business <mark>_</mark> documents, making transactions smoother and faster. 

API Protocols-2 **𝟲𝗘𝘃𝗲𝗻𝘁𝗗𝗿𝗶𝘃𝗲𝗻𝗔𝗿𝗰𝗵𝗶𝘁𝗲𝗰𝘁𝘂𝗿𝗲𝗘𝗗𝗔** . - ( ): Systems communicate through events in this model, making them loosely coupled and scalable. **𝟳𝗪𝗲𝗯𝘀𝗼𝗰𝗸𝗲𝘁𝘀** . : Imagine real-time chat applications or collaborative editing. Websockets enable this by allowing two-way communication between clients and servers. **𝟴𝗦𝗶𝗺𝗽𝗹𝗲𝗢𝗯𝗷𝗲𝗰𝘁𝗔𝗰𝗰𝗲𝘀𝘀𝗣𝗿𝗼𝘁𝗼𝗰𝗼𝗹𝗦𝗢𝗔𝗣** . ( ): This protocol defines a set of structured rules for communication, making it reliable and secure for specific scenarios. **𝟵𝗴𝗥𝗣𝗖𝗥𝗲𝗺𝗼𝘁𝗲𝗣𝗿𝗼𝗰𝗲𝗱𝘂𝗿𝗲𝗖𝗮𝗹𝗹𝘀** . ( ): High-performance and efficient, gRPC uses protocol buffers to facilitate faster communication between services. **𝟭𝟬𝗠𝗲𝘀𝘀𝗮𝗴𝗲𝗤𝘂𝗲𝘂𝗶𝗻𝗴𝗧𝗲𝗹𝗲𝗺𝗲𝘁𝗿𝘆𝗧𝗿𝗮𝗻𝘀𝗽𝗼𝗿𝘁𝗠𝗤𝗧𝗧** . ( ): This lightweight protocol excels in scenarios like IoT devices and low-latency communication. **𝟭𝟭𝗔𝗱𝘃𝗮𝗻𝗰𝗲𝗱𝗠𝗲𝘀𝘀𝗮𝗴𝗲𝗤𝘂𝗲𝘂𝗶𝗻𝗴𝗣𝗿𝗼𝘁𝗼𝗰𝗼𝗹𝗔𝗠𝗤𝗣** . ( ): Versatile and feature-rich, <mark>_</mark> AMQP is ideal for building scalable and robust messaging systems. 

- API Use Case- Part01: 🟣 **REST (Representational State Transfer):** An architectural style for designing networked applications, using HTTP requests to access and use data. ● Building web services that are lightweight, maintainable, and scalable. ● Integrating different systems or technologies in a flexible manner. 

- 🟣 **GraphQL:** A query language for your API, allowing clients to request exactly the data they need. ● Developing applications that require real-time data updates and complex, nested queries. 

- ● Enhancing the performance of mobile applications by reducing the need for multiple 

- <mark>_</mark> API requests. 

API Use Case- Part02: 🟣 **SOAP (Simple Object Access Protocol):** A protocol for exchanging structured information in web services, using XML. ● Implementing web services with high security and transactional reliability. ● Enterprise-level web services where ACID compliance and robustness are necessary. 🟣 **gRPC (gRPC Remote Procedure Calls):** A high-performance, open-source universal RPC framework developed by Google. ● Microservices architectures where efficient communication between services is crucial. ● <mark>_</mark> Streaming data between clients and servers in real-time applications. 

API Use Case- Part03: 🟣 **WebSockets:** A communication protocol providing full-duplex communication channels over a single TCP connection. ● Building real-time, interactive applications like chat systems and live sports updates. ● Implementing notifications and real-time feeds in web applications. 🟣 **MQTT (Message Queuing Telemetry Transport):** A lightweight messaging protocol designed for low-bandwidth, high-latency or unreliable networks. ● Internet of Things (IoT) applications, where devices need to communicate under bandwidth constraints. ● Messaging in mobile applications where network bandwidth is limited or variable. <mark>_</mark> 

blog.amigoscode.com 

{API 



<!-- Start of picture text -->
ARCHITECTURAL<br><!-- End of picture text -->

REST GraphQL SOAP Representational State Transfer _| Query Language Query Language Simple Object Access Protocol Access Protocol Protocol Uses standard HTTP A query query language for APIs, APIs, | A protocol for exchanging exchanging methods for resource allowing clients clients to request |XML data between webXML data between web data between web between web web manipulation, making it specific data structures data structures structures _| services. Both stateful stateless and efficient. It __| from servers. It provides provides a_| and stateless activities activities promotes client-server _| single endpoint endpoint for flexible flexible | are supported. supported. It’s highly highly relationship with and efficient data secure. separation of concerns. retrieval. 



<!-- Start of picture text -->
GraphQL SOAP<br>_| Query Language Query Language Simple Object Access Protocol Access Protocol Protocol<br>A query query language for APIs, APIs, | A protocol for exchanging exchanging<br>allowing clients clients to request |XML data between webXML data between web data between web between web web<br>specific data structures data structures structures _| services. Both stateful<br>__| from servers. It provides provides a_| and stateless activities activities<br>single endpoint endpoint for flexible flexible | are supported. supported. It’s highly highly<br>and efficient data secure.<br><!-- End of picture text -->



<!-- Start of picture text -->
gRPC WebSockets<br>Google Remote Procedure Call<br>A high-performance RPC Acommunication<br>framework from Google. providing full-duplex,<br>Uses Protocol Buffers for bidirectional,<br>data serialization and communication<br>provides a structured and _| single, long-lived<br>strongly-typed contract connection<br>for services.<br>ae~ .<br>x A<br>=<br><!-- End of picture text -->



<!-- Start of picture text -->
WebSockets MQTT<br>Msg Quouing Telemetry Transport<br>Acommunication protocol | A lightweight and efficient<br>providing full-duplex, messaging protocol<br>bidirectional, real-time designed for low-<br>communication over a bandwidth. It uses a<br>single, long-lived publish-subscribe model<br>connection for async communication.<br>Popular with loT<br>. a g<br>LS<br>marrBrower ~<a<br><!-- End of picture text -->



<!-- Start of picture text -->
amigoscode.com<br><!-- End of picture text -->



<!-- Start of picture text -->
eetotemsresets uracieee svarGeese LoirecS tot tocreni-time StandardizedCe data format for<br>“——~@ Sirota mesge- panes fom server ferry err gee<br>o-e me [= fh By<br>=~oe =O 5...SS=) Ss= ae<br>_——— 4 aceeaEDA<br>. =<br>AP<br>Protocol<br>Websocket A * standardfor web<br>er acer<br>——. | G Z.. so<br>——: |H H 7H BS=e-<br>eens ' y<br>+ H Webhooks<br>SOAP GraphQu y Enablesby triggering realtees HTTP comesinie callback s tionfor<br>——— ae<br>Pet s-o-e Se<br>= f= 6<br><!-- End of picture text -->

What is REST ! REST is an architectural concept of data representation. .و به معنی انتقال حالت بازنمایی است Representational State Transfer مخفف عبارت REST کلمه . REST **نمی‌توان آن را یک پروتکل یا استاندارد دانست** مجموعه‌ای از دستورات معماری است و .استفاده کنند REST می‌توانند با استفاده از روش‌های مختلفی از API طراحان What is RestFul Api ! یا رابط برنامه نویسی کاربردی API نیز شناخته می‌شود یک RESTful API که با نام REST API را RESTful است و امکان ارتباط با وب سرویس‌های REST است که مطابق با سبک معماری . <mark>_</mark> به شما می‌دهد 

### HTTP 

The **HyperText Transfer Protocol (HTTP)** is a network protocol for exchanging Data between _clients_ and _servers_ . 

**: HTTP کاربرد اصلی** 

- . HTTP 

- هر بار که شما وارد یک وب‌سایت می‌شوید پایه و اساس دنیای وب است یک درخواست به سرور HTTP ، مرورگر شما از طریق )google.com برای مثال( 

- ، تصاویر، و یا فایل‌هایHTML ارسال می‌کند و سرور نیز پاسخ‌هایی مانند صفحات . دیگر را بازمی‌گرداند 

- Characteristics of HTTP ● **It is stateless:** This means that after sending a  request to the server and receiving the response, neither the client nor the server retains any information on the exchanged request. 

- ● **It is connectionless:** An HTTP connection is open between the client and the server. Once the client has received the response from the server, the connection is closed, and the connection between the two systems is not permanent. 

- ● **It is independent** of the media, that is, the server can transmit any media as long as the client and the server “agree” on exchanging the 

- <mark>_</mark> content. (I will return to this when I discuss headers.) 

An overview of **HTTP :** HTTP is a _<u><mark>protocol</mark></u>_ for fetching resources such as HTML documents. It is the foundation of any data exchange on the Web and it is a client-server protocol, which means requests are initiated by the recipient, usually the Web browser. A complete document is typically constructed from resources such as text content, layout instructions, images, videos, scripts, and more. Clients and servers communicate by exchanging individual messages (as opposed to a stream of data). The messages sent by the client are called _requests_ and the messages sent by the server as an answer are called _responses_ ~~<mark>p</mark>~~ . <mark>S</mark> 

Designed in the early 1990s, HTTP is an extensible protocol which has evolved over time. It is an application layer protocol that is sent over TCP, or over a TLS- <u>encrypted TCP connection, though any reliable transport protocol could</u> . theoretically be used. => توضیح اسالید بعد Due to its extensibility, it is used to not only fetch hypertext documents, but also images and videos or to post content to servers, like with HTML form results. HTTP can also be used to fetch parts of documents to update Web ~~<mark>oo</mark>~~ pages on demand. 

توضیح : It is an application layer protocol that is sent over TCP, or over a <u>TLS-encrypted TCP connection, though any reliable transport protocol could</u> theoretically be used. TCP TCP » « یا از طریق از طریق<sup>[</sup> است که معموال پروتکل الیه‌ی کاربرد این یک TLS فرستاده می‌شود، هرچند به‌صورت نظری می‌توان از هر رمزنگاری‌شده با . پروتکل انتقالی قابل‌اعتماد دیگری هم استفاده کرد **: Transmission Control Protocol یا TCP** . تضمین می‌کند که یک روش استاندارد برای ارسال مطمئن داده در اینترنت است . داده‌ها کامل و به ترتیب برسند **: TLS-encrypted TCP** که اطالعات رو رمزنگاری می‌کنه تا جلوی TLS هست ولی با الیه امنیتی TCP همون شروع https مثل وقتی که آدرس سایت با( .دزدیده شدن یا تغییر داده‌ها گرفته بشه ~~<mark>oo</mark>~~ . )می‌شه 

در کدام یک از انواع مختلف **HTTP** پروتکل API از نظر معماری یا سبک طراحی ) … . REST, GraphQL, Webhooks( استفاده می شود ؟ 

**SOAP** 

، اما  )XML برای ارسال پیام POST از<sup>[</sup> مثال( استفاده می‌کند HTTP از<sup>[</sup> بله، معموال . . هم کار کند SMTP می‌تواند روی پروتکل‌هایی مثل نیست HTTP محدود به [الزاما **GraphQL** [دقیقا .)GET یا POST بخصوص با متدهای( استفاده می‌کند HTTP از<sup>[</sup> بله، معموال .، ولی ساختار درخواست و پاسخ متفاوت استREST مثل 

**gRPC** .استفاده می‌کند HTTP/2 استفاده نمی‌کند، بلکه از HTTP از<sup>[</sup> نه مستقیما بهره streaming و multiplexing ساخته شده و از ویژگی‌هایی مثل HTTP/2 روی gRPC ارسال Protocol Buffers ، با فرمت فشرده‌تری به نامJSON پیام‌ها هم به جای .می‌برد .می‌شوند **WebSocket** ، ارتباط به یک پروتکلاولیه _handshake_ استفاده می‌کند، اما بعد از HTTP در ابتدا از full-duplex تغییر می‌کند که یک ارتباط دائم، دوطرفه و WebSocket متفاوت به نام . برقرار می‌کند 

# **What is Protocol :** 

A **protocol** generally refers to a set of rules or standards that define how data or information is exchanged between systems, devices, or software. It ensures that communication happens in a standardized, predictable way, enabling different systems to work together efficiently . 

Think of a protocol as a **_language_** that two devices agree to use so they can understand each other and exchange information correctly . 

**Different types of Protocols depending on the context :** 

###### **1. Networking Protocols** : 

These are rules that govern communication over a network. They define how data is transmitted between devices, ensuring that the data reaches the right destination correctly. Examples include: 

- ❏ **HTTP (HyperText Transfer Protocol)** : Used for web browsing. 

- ❏ **FTP (File Transfer Protocol)** : Used for transferring files. 

- ❏ **TCP/IP (Transmission Control Protocol/Internet Protocol)** : The foundational protocol of the internet. 

###### **2. Communication Protocols** : 

These are rules that allow devices or systems to exchange information in a structured way. In this case, protocols define the format, timing, and sequence of messages exchanged. Examples include: 

- ❏ **Bluetooth** : A protocol for short-range wireless communication between devices. 

❏ **Wi-Fi** : A protocol for wireless networking. 

**3. Security Protocols** : 

These protocols are designed to ensure secure communication, often encrypting the data being exchanged to prevent unauthorized access. Examples include: 

- ❏ **SSL/TLS (Secure Sockets Layer / Transport Layer Security)** : Used to secure communication on the internet. 

- ❏ **IPSec (Internet Protocol Security)** : Ensures secure communication at the network layer. 

**4. Application Protocols** : 

These are protocols used by software applications to communicate with one another. Examples include: 

❏ **SMTP (Simple Mail Transfer Protocol)** : Used for sending emails. 

❏ **POP3 (Post Office Protocol 3)** : Used for retrieving emails. 





<!-- Start of picture text -->
1<br>J<br>Verb + URI + Parameters + Headers<br>Client Server<br>Status Code + payload (optional) + Headers<br>Browser or another 2<br>application<br><!-- End of picture text -->



<!-- Start of picture text -->
Scheme W ] Authority / Path ? Query # Fragment<br>f 4 \f VY \f )<br>User info | @ Host | : Port |<br>L NN JX \ A\ J<br><!-- End of picture text -->

URI, URL, and More 

### Difference between URL & URI 

The difference between the two is subtle and little known to developers. A URI defines a resource’s identity, while the URL links a resource to a specific access method defined by the Scheme. In the subsection “URI,” I always gave the same example using the http Scheme value, which invokes HTTP. A URL allows invoking other protocols such as 

- File Transfer Protocol: The Scheme value is ftp. 

- Gopher protocol: The Scheme value is gopher. 

- Electronic email protocol: The Scheme value is mailto. 

- Usenet protocol: The Scheme value is news. 

- NNTP: The Scheme value is nntp. 

- Telnet protocol: The Scheme value is telnet. 

- Wide Area Information Server protocol: The Scheme value is wais. 

- Host-specific file names protocol: The Scheme value is file. 

- Prospero Directory Service protocol: The Scheme value is prospero. 



<!-- Start of picture text -->
Ta [enese [5 |<br>ee<br>ee<br>ee<br>ee [oe | os | s |e | |<br>ose<br>‘cower [| ne || ssvs [| |eve || wo |<br>ee<br><!-- End of picture text -->

HTTP Verbs 

### Status 

**1xx** : They are purely informational. 

**2xx** : They express that the server received and processed the request successfully. 

**3xx** : They inform the client that the server has proceeded to a redirection, that is, the resource is not at the address indicated, but that the request will be redirected there automatically. 

**4xx** : They mean the request (client-side) is malformed and/or the client (the end user) probably made an input error in their request. 4xx are errors that the client can fix. 

**5xx** : They tell the client that the request on the server has not been completed due to an error. 

### Request Headers 

Like HTTP status codes, request headers are divided into classes, five exactly: 

- Controls headers 

- Conditional headers 

- Content Negotiation headers 

- Authentication credentials headers 

- Request context headers 

### Response Headers 

There are four response header classes. Here they are: 

- Control Data headers 

- Validator header fields 

- Authentication Challenges headers 

- Response Context headers 

<mark>_</mark> IP & Port? 

<mark>_</mark> Load Balancers 



Scaling(Vertical & Horizental) 

### RTO 

###### **RTO (Recovery Time Objective)** 

- **Definition:** The maximum amount of **downtime** your system can tolerate after a failure before services are restored. 

- It answers: **“How quickly must the system be up again?”** 

If RTO = 2 hours → You must restore the service within 2 hours of failure. 



### RPO or RFO 

###### **RPO (Recovery Point Objective)** 

- **Definition:** The maximum amount of **data loss** (in time) your system can tolerate during a failure. 

- It answers: **“How much data can we afford to lose?”** 

If RPO = 15 minutes → Your system must back up or replicate data at least every 15 minutes. 





<!-- Start of picture text -->
11<br>1' '<br>; What is the tolerable j What is the tolerable .<br>‘: amountofdata loss? A amount of down time? =<br>0 33401010a4900 a<br>—— aes<br>'1<br>.. .<br>normal disaster resume<br>operation strikes normal<br>operation<br><!-- End of picture text -->

RTO vs RTO 

## **Disaster recovery options in the cloud** 



<u>https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html</u> 

### CAP 

این موضوع پایه خیلی از مفاهیم :است NoSQL ● Distributed Databases ● ● Replication Microservices ● Eventual Consistency ● Cloud Systems ● 



- CAP In Short, the CAP theorem says you can’t always have all three qualities perfectly at the same time. ● C - Consistency refers to the performance of reading and writing operations for all users connected via a distributed system irrespective of which a user accesses the node. 

- ● A - Availability refers to the persistence of data to flow through at all times regardless of failed nodes. The entire distributed network should remain functional even if several nodes malfunction. 

- ● P - Partition tolerance in CAP theorem refers to an interrupted communication between nodes of a distributed system. The distributed system must have partitional tolerance to 

- <mark>_</mark> overcome malfunctioning nodes and continue read/write operations. 

#### CAP 

: در سیستم توزیع‌شده نمی‌توان همزمان این سه ویژگی را کامل داشت 

Consistency 

● 

. وقتی داده تغییر کرد، همه‌ی نودها همان داده‌ی جدید را ببینند 

.a Availability ● 

. . .a باید پاسخ بگیرد حتی اگر بعضی سرورها خراب باشند Request هر Partition Tolerance 

● 

. اگر شبکه بین سرورها قطع شد، سیستم هنوز کار کند 

.a 

**. [تقریبا Partition Tolerance پس در سیستم توزیع‌شده، قطع شبکه اجتناب‌ناپذیر است . اجباری است** 

Atomic Data Object مفهوم . سیستم باید طوری رفتار کند که انگار فقط یک سرور وجود دارد 

: تفاوت است Atomic Data Object و ACID بین .است Ordering مربوط به Atomic Data Object است اما Transaction مربوط به ACID 

Availability مفهوم . Fail ، نه دهیم Response ببینیم و همچنان Timeout و نه Error یعنی باید در فرآیند، نه 

)در سیستم های توزیع شده( Async مفهوم که این نکته اساس **فقط دیر رسیده** یا **پیام گم شده** نمی‌توان فهمید Async در سیستم .است CAP اثبات 

: وقتی شبکه قطع می‌شود ،سیستم مجبور است یکی از این دو را انتخاب کند ● stale[پاسخ سریع ولی احتمل **ا** ● یا پاسخ ندادن تا هماهنگ شدن داده‌ها 

**در سیستم های مختلف حالت هایی که دو مورد هستن فقط را بررسی :تمرین . و ذکر کنید** 

<mark>_</mark> deployment strategy 

### Software Process 

<u>https://www.geeksforgeeks.org/software-engineering/software-engineering-software-process-framework/</u> 



###### Cracks Propagate 

.به معنی گسترش ترک ها است . ایده این است که وقتی یک خطای کوچک در یک نقطه اتفاق می افتد، اگر سیستم درست طراحی .نشده باشد، آن خطا به بخش های دیگر منتقل شده و مشکالت بسیار بزرگ تری ایجاد می کند 



Ref: <u>htps://www.thwink.org/sustain/glossary/CausalChain.htmt</u> 

#### Incident 

هرIncident :<sup>@</sup> خاص است… اما نه کامًال 

صدها خرابیproduction دیده ● )، مسیر شکست، ترتیب اتفاقات ● مشابه نیستند(از نظرtrigger هیچ وقت دقیقا<sup>@</sup> دو خرابی کامًال<sup>@</sup> . تکراری در شکست ها وجود دارندpاما با گذشت زمان، یک چیز مشخص می شود: الگوهای رفتاری :مثال یک نوعbrittleness (شکنندگی) در سیستم ● یک نوعdependency خطرناک ● ) (تقویت شدن مشکل ● یک نوعamplification 

### Stability Patterns 

.‌یعنی:‌یک‌الگوی‌طراحی‌که‌به‌طور‌سیستماتیک‌سیستم‌را‌ناپایدار‌می‌کندAntipattern :مثال 

‌وابستگی‌شدید‌وsynchronous‌بین‌سرویس‌ها ● ‌نداشتنtimeout ● استفاده‌از‌منابع‌محدود‌بدون‌کنترل ● ‌اشتراکstate‌سراسری ● .این‌ها‌مثل‌نقاط‌ضعف‌ساختاری‌اند .‌ایجاد‌شود،‌این‌نقاط‌ضعف‌باعث‌گسترش‌آن‌می‌شوند‌وقتیcrack 

**اگر الگوهای شکست داریم، پس راه حل های الگو دار هم داریم** 



<!-- Start of picture text -->
Scaling Effects<br>mitigates counters<br>Attacks of Decoupling<br>Self-Denial remuoe maa Middleware<br>Tead to<br>exacerbates<br>Blocked Threads<br>Bulkheads counters<br>leads to ound<br>Chain Reactions > mutual near | finds problems in<br>Violating<br>counters results from ‘aggravation Integration Points<br>Steady State leads 2 damage Jeads to<br>Slow Responses Cascading Failures<br>UnbalancedCapacities ~ leadsto ‘counters prevents:<br>ge counters Circuit Breaker<br>Fail Fast counters<br>counters ween<br>can avoid<br>Fanasharng UnboundedUnbound =<br><!-- End of picture text -->

Figure 3.1: Interaction of Patterns and Antipatterns 



<!-- Start of picture text -->
I<br><!-- End of picture text -->

:تمرین 

. را بررسی کنید  وFirewall  در ارتباط بینTCP مشکلhalf-open connection ● .  را در سطح دیتابیس بررسی نمایید سناریوDead Connection Detection (DCD) ● 



### Reconciliation & Reconciliation Loop 

Reconciliation مکانیزمی برای تشخیص و اصالح اختالف بین وضعیت واقعی و وضعیت مورد انتظار سیستم است و یکی از . در سیستم های توزیع شده محسوب می شود مهم ترین ابزارها برای دستیابی بهEventual Consistency وجود دارد که به صورت دوره ای داده ها را اسکن می کند و **Reconciliation Service** یا **Reconciliation Worker** روش: یک .ناسازگاری ها را اصالح می کند :مثالها 

در کوبرController بررسی می کند<sup>P</sup> دائما ● در سیستم مالی برای  وضعیت های پرداخت ها ● در معماریEDA ● 

### Reconciliation & Reconciliation Loop 

:در سیستم های توزیع شده همیشه احتمال وجود دارد 

Network Partition ● 

Message Loss ● Service Crash ● Race Condition ● Event Duplication ● Eventual Consistency ● 

: به سیستم کمک می کند تاReconciliation 

داده ها را سازگار نگه دارد ● خطاهای موقتی را اصالح کند ● ازEventual Consistency پشتیبانی کند ● نیاز به مداخله دستی را کاهش دهد ● 



<!-- Start of picture text -->
Reconciliation Retry<br>AS no wy hy imu JS Cumdg AS y0 diz0 Yul Lbs jI ie aLololl<br>dj1d jSyo5 0319 Cumds gy Dyld jSpoF Culgs3 Sa gy<br>Cul (Periodic) slo)9) Ugaxo cul ro oligS<br>AS no eibol g lay |) otilousl villas Dygey Cua ad jL Cul Sao<br><!-- End of picture text -->

Retry VS Reconciliation 



<!-- Start of picture text -->
format (e.g,, rows structure markers, or hierarchy)<br>& columns)<br>Storage Stored in relational Stored in data lakes, NoSQL databases,<br>databases, spreadsheets _ cloud storage, and NoSQL_| XML, and JSON files<br>databases<br>Ease of Easy to enter, search, Needs to be cleaned first, | Requires specialized<br>Processing and analyze using and may require advanced | parsers or lightweight<br>traditional tools tools (Al, ML, NLP) for processing<br>analysis<br>Data Types Numbers, dates, strings | Text, images, audio, video, | Emails with headers,<br>emails, social media posts | XML, JSON, CSY, with<br>iregular structure<br>Volume Generally smaller and Typically large volumes Medium to large;<br>more manageable and continuously growing | moderate complexity<br>Examples CRM records, sales data, | Emails, videos, customer | XML documents, JSON<br>and financial reports reviews, and social media | APIs, system logs<br>content<br>Insight Depth Limited to available Rich in insights but requires | Offers structured insight<br>fields and formats advanced processing with some customization<br><!-- End of picture text -->

Type of Data 

#### Batch Processing VS Stream Processing 

Batch vs Stream Processing 

Data never stops flowing, but how we process it makes all the difference. When building data systems, two main approaches emerge: batch processing and stream processing. Both have their place, depending on whether you need accuracy over time or immediate insights. 

Batch Processing: Collects data in chunks and processes it at scheduled intervals, great for reports and historical analysis. 

Stream Processing: Processes events continuously in real-time, powering dashboards, alerts, and recommendations. 

Batch = high-volume, historical accuracy. 

Stream = low-latency, real-time action. 



Batch Processing VS Stream Processing 

### Why a special database is needed? 

Traditional databases (SQL/NoSQL) are great for structured data like text, numbers, and relationships, but **searching for similarity in high-dimensional space** is slow and inefficient there. Vector databases optimize for: 

- **Fast similarity search** (like nearest neighbor search) 

- **High-dimensional indexing** 

- **Scalability** for millions or billions of vectors 

How would you design a high-performance cache for a large-scale system? 

A high-performance cache can be designed using a distributed cache (e.g., Redis, Memcached) to store frequently accessed data. This reduces the load on the database by allowing retrieval of data from memory. Cache invalidation strategies like TTL (Time-to-Live) and cache eviction policies(LRU, LFU) are also essential. 



How would you design a system that supports high availability? 

High availability is achieved through redundancy and fault tolerance. Key techniques include: 

- Load balancers to distribute traffic across multiple servers 

- Replication of data across different regions or availability zones 

- Failover mechanisms to switch to backup servers during downtime 

- Using databases with high availability features, such as SQL Server Always On or Cassandra 

###### How do you approach designing a fault-tolerant system? 

Fault tolerance can be achieved through redundancy and graceful degradation. Components should have backup systems, and systems should detect and handle failures automatically. Circuit breakers, retries, and fallback mechanisms help ensure the system remains operational even if some components fail. 



How do you handle inter-service communication in microservices? 

Inter-service communication can be handled using: 

- Synchronous HTTP/REST or gRPC for real-time communication 

- Asynchronous communication using message brokers (e.g., RabbitMQ, Kafka) 

- Event-driven communication for decoupled services 

Each approach has trade-offs in terms of latency, complexity, and fault tolerance. 

How would you design a distributed system to handle millions of requests per second? 

Designing for high throughput requires: 

- Horizontal scaling with load balancing 

- Distributed databases or sharded architectures 

- Caching with systems like Redis or CDN for static content 

- Asynchronous processing to avoid blocking the main request thread 

How do you design a system for data consistency across distributed databases? 

To ensure data consistency in distributed databases, techniques like: 

- 2PC (Two-Phase Commit) for strong consistency 

- Eventual consistency using techniques like conflict resolution, quorum reads/writes 

- Using databases with built-in distributed consistency models (e.g., Cassandra, Cosmos DB) 



How do you design a multi-tenant system? What are the key considerations? 

A multi-tenant system allows multiple clients (tenants) to share the same infrastructure while keeping their data isolated. Key considerations include: 

- Tenant isolation (separate databases vs shared databases with tenant IDs) 

- Security for tenant data 

- Customizability per tenant without affecting others 

How do you ensure a system is reliable and stable? 

Reliability can be achieved by performing stress tests, using health checks, and deploying redundant systems. Monitoring tools should track uptime, latency, and error rates to detect issues early and ensure stability. 



###### How do you design a system for fault isolation? 

Fault isolation can be achieved by designing systems using microservices or isolated modules where failure in one part of the system doesn’t propagate to other parts. Circuit breakers, retries, and separate deployment units also help in isolating faults. 

What is an N-tier architecture, and how does it differ from a layered architecture? 

N-tier architecture is a type of layered architecture where each layer (e.g., presentation, business, data) is physically separated, often running on different machines or environments (tiers). Layered architecture, on the other hand, refers to logical separation without requiring physical separation. 

What is the difference between a component and a module in system architecture? 

A component is a smaller, self-contained part of the system responsible for specific functionality, such as a class or method, while a module is a collection of related components that together provide a broader functionality or service. Modules are larger organizational units that can encompass multiple components. 



What are the key components in a three-tier architecture? 

A three-tier architecture consists of: 

- ‘Presentation Layer‘: The user interface or front end. 

- ‘Business Logic Layer‘: Handles the core functionality and logic of the system. 

- ‘Data Access Layer‘: Manages interactions with the database or data source. 



ل‌را‌به‌دو‌نفر‌نمی‌فروشند?‌چطور‌شرکت‌های‌بزرگ‌مطمئن‌می‌شوند‌آخرین‌ک **ا** از تکنیک‌هایی مثل<sup>[</sup> برای کنترل این وضعیت، سیستم‌ها معموال: - Atomic database updates - Optimistic locking <mark>_</mark> - Concurrency control 

‌‌درخواست‌در‌ثانیه‌را1000‌‌دارید‌که‌باید‌بیش‌ازWallet‌Service‌فرض‌کنید‌یک .پردازش‌کند ‌‌به‌صورتTransfer‌‌وDeposit،‌Withdraw‌در‌این‌سیستم‌عملیات‌هایی‌مثل Race‌Condition ‌‌وجود ‌‌احتمال<sup>S</sup> همزمان‌روی‌یک‌کیف‌پول‌انجام‌می‌شوند‌و‌طبیعتا .دارد 

،‌ ‌‌تعادل‌برقرارLatency‌‌وData‌Consistency Throughput‌چطور‌می‌شود‌بین کرد؟‌ 

،)Thread(  تک تردیهRedis اگه <mark>_</mark> پس چطوری می تونه میلیون ها درخواست در ثانیه هندل کنه؟ 

