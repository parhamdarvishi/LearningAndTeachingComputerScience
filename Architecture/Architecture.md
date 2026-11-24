





Architecture 

There is NO path for software architecture The industry does not have a good definition of software architecture. 

Ralph Johnson: Architecture is about the important stuff…whatever that is. 





<!-- Start of picture text -->
Architectureby implication<br>Witches brew ae “Shs<br>BigDesignLast10%UpFront Trap , Se,‘Anti pat/ e rs e eaN \\ eeaear<br>! Ly Radiators a<br>* Meties < SS<br>Visualizations Probes SS<br>Application Architecture Ss. ~ | Enterprise integration Patterns, %\,<br>AALS. CE) \,<br>sectermentripstcns ow = \<br>“ Sy Architecture Common —< \<br>a . * SN \<br>a % yy SN Service-oriented Architecture \<br>e \  / NS ‘<br>yi?va Moretocome... \ ‘> \ae N,Se Integration Hubs \\<br>“ \ Mw ss, \<br>a \ YY SS \<br>/ \ \ 2 Pipes anders \<br>/ DecisionScope \ \, . \<br>/ i \ \ ESBSOA Hl<br>/ — ! \ H<br>Hi Correspondence a) Soft skis A \n Distributed Microservices |t<br>\ Change Management }i ii ‘\ Service-based !i<br>\ Presentation sil // H 1i serene, i!<br>&‘, J/ 1i igBallot Mud /<br>SS.Sy 7> Fitnessfunction x“f +a vA ayered /i<br>mah aisAppropriate coupling Evolutionary Architecture Styles = Modular J//<br>°S\ incremental change ,<br>ao Space-based architecture<br>SA Mitecrl characterises<br>a<br><!-- End of picture text -->

# Defining Software Architecture 

1. Software Architecture as blueprint of the system. 

2. Roadmap for developing system. 



Software Soft    =>  Easy to change <mark>_</mark> Ware  =>  Product 

+m Architecture characteristics -t-———————> S(EeEEeEEE S| =4 i) 8. 5 a ‘=aoO 

—————— Structure ——————————___> 

If They ask you what is your architecture? 

“it’s a microservices architecture.” Here, the architect is only talking about the structure of the system, but not the architecture of the system. 

Knowledge of the architecture characteristics, architecture decisions, and design principles is also needed to fully understand the architecture of the system. 



<!-- Start of picture text -->
eee<br>(Conponent)} |(Component)<br>ineWE laa falTe e e eeS<br>eo |) a es<br>[qa ae Go) ogee! ole<br>Ae ear ele<br>a =e ome ecm le :<br>Architecture StylesUsed 9“<br>mM——_ Structure ———————————_»<br><!-- End of picture text -->

Architecture characteristics are another dimension of defining software architecture 



# Architecture decisions 

The next factor that defines software architecture is architecture decisions. Architecture decisions define the rules for how a system should be constructed. 





<!-- Start of picture text -->
md<br>= J ?<br>oO -<br>i<br>Cc<br>=<br>a<br>8.<br>S Only the business and services layer can<br>a access the persistence layer<br><!-- End of picture text -->

# Architectural Thinking 

● **First** , it’s understanding the difference between architecture and design and knowing how to **collaborate with development** teams to make architecture work. 

- **Second** , it’s about having a **wide breadth of technical knowledge** while still maintaining a certain level of technical depth, allowing the architect to see solutions and possibilities that others do not see. 

- **Third** , it’s about understanding, analyzing, and reconciling **tradeoffs** between various solutions and technologies. 

- **Finally** , it’s about understanding the importance of business drivers and how they translate to architectural concerns. 



Architecture Versus Design 



# Technical breadth & Technical depth 



As an architect, breadth is more important than depth. 

# Modularity 

- **Cohesion(انسجام)** 

   - It is measure of how related the parts are to one another. 

   - Module is one where lol the parts should be packaged together. 

- **Coupling(جفت)** 

- **Connascence** : 

   - Two components are connascent if a change in one would require the other to be modified in order to maintain the overall correctness of the system. 



<!-- Start of picture text -->
DS 7<br>Bee Sw<br>o | 3<br>Without With<br><!-- End of picture text -->

Modularity 

Architecture Characteristics Defined 

Software solution consists of both domain requirement and architecture characters. 



# Architecture characteristic criteria: 

An architecture characteristic meets three criteria: 

- Specifies a non domain design 

###### consideration 

- Influences some structural 

###### aspect of the design 

- Is critical or important to application success 



Architecture Characteristics Types: 

- Operational 

- Strcutural 

- Cross-Cutting 



# Operational Architecture Characteristics 

● Availability 

● Continuity(تداوم) 

● Performance 

- Recoverability 

● Reliability/Safety 

● Robustness 

● Scalability 



# Structural Architecture Characteristics 

● Configurability 

● Extensibility 

● Install ability 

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



|Extracting Arch<br>Understanding th<br>architect to transl<br>the basis for corre  i<br>Domain Concern<br>|itecture Characteristics from Domain Concerns<br>e key domain goals and domain situation allows an<br>ate those domain concerns to “-ilities,” which then forms<br>ct and justifiable architecture decisions.<br>Architecture Characteristics<br>|
|---|---|
|Mergers and<br>acquisition<br>Time to market<br>User satisfaction<br>|Interoperability, scalability, adaptability, extensibility<br>Agility,  testability, deploy ability<br>Performance, availability, fault tolerance, test ability,agility,security<br>|
|Competitive<br>advantage<br>|Agility, testability, deployability, scalability, availability, fault<br>tolerance<br>|
|Time and budget<br>|Simplicity, feasibility<br>|



### Architecture Style 

An architecture style describes the topology, assumed and default architecture characteristics, both beneficial and detrimental. Monolithic 

- Pipeline architecture 

- Microkernel architecture 

Distributed 

- Event-driven architecture (EDA) 

- Space-based architecture 

- Service-oriented architecture 

- Microservices architecture 

● Event-driven micro architecture 

# Layered Architecture Style 

The layered architecture, also known as the **n-tiered** architecture style, is one of the most common architecture styles. 

Simplicity,Familiarity,Low cost 

Components within the layered architecture style are organized into logical horizontal layers, with each layer performing a specific role within the application (such as presentat Logic or business login) 





<!-- Start of picture text -->
ntPresentation Layer j<br>A<br>Presentation Layer a<br>Co<br>Presentation Layer<br>Persistence Layer Persistence Layer<br>Ts<br>ET Persistence Layer<br>Database Layer | Database Layer | Database Layer<br><!-- End of picture text -->

# Layers of Isolation 

Each layer in the layered architecture style can be either closed or open. A closed layer means that as a request moves top-down from layer to layer, the request cannot skip any layers, but rather must go through the layer immediately below it to get to the next layer. 



# Pipeline Architecture Style 

One of the fundamental styles also known as the pipes and filters architecture. 



# Types: 

Pipes:Pipes in this architecture form the communication channel between filters. Each pipe is typically unidirectional and point-to-point (rather than broadcast) for performance reasons, accepting input from one source and always directing output to another. The payload carried on the pipes may be any data format, but architects favor smaller amounts of data to enable high performance. 

Filters: Filters are self-contained, independent from other filters, and generally stateless. Filters should perform one task only. Composite tasks should be handled by a sequence of filters rather than a single one. 

- Producer 

- Transformer 

- Tester 

● Consumer 



Architecture Characteristics Ratings 

#### Microkernel Architecture Style 

microkernel architecture style (also referred to as the plug-in architecture) was coined several decades ago and is still widely used today. fit for product-based applications (packaged and made available for download and installation as a single, monolithic deployment, typically installed on the customer's site as a third-party product) 





<!-- Start of picture text -->
Plug-in Cy Core System cy Plug-in<br>Component Component<br>Presentation Layer<br>Plug-in Plug-in<br>Component LH a Component<br>Component Component<br>Layered Core System (Technically Partioned)<br>Ce<br>Plug-in Cc Core System 4 Plug-in<br>Component = - Component<br>Domain Domain<br>Plug-in Domain —" Plug-in<br>Component LH LH Component<br>lug-in Component} |Component} lug-in<br>Component LH ee we H Component<br>Modular Core System (Domain Partioned)<br><!-- End of picture text -->



Architecture Characteristics Ratings 

# Service-Based Architecture Style 

Service-based architecture is a hybrid of the microservices architecture style and is considered one of the most pragmatic architecture styles, mostly due to its architectural flexibility. Although service-based architecture is a distributed architecture, it doesn’t have the same level of complexity and cost as other distributed architectures, such as microservices or event-driven architecture, making it a very popular choice for many business-related applications. 

One important aspect of service-based architecture is that it typically uses a centrally shared database. 



<!-- Start of picture text -->
ZoUser Interface j<br><!-- End of picture text -->



<!-- Start of picture text -->
ZC ZC ZY ZU<br>Database<br><!-- End of picture text -->

|KeRK|
|---|
|deste|
|desis|
|desis|
|desk|
|dite|



# Event-Driven Architecture Style 

The event-driven architecture style is a popular distributed asynchronous architecture style used to produce highly scalable and high performance application. 

Event-driven architecture is made up of decoupled event processing components that asynchronously receive and process events. 

Most applications follow what is called a request-based. 



<!-- Start of picture text -->
Request JugEOERequest Request Orchestrator j<br>ZO ZO ZO<br>Request Request Request<br>Processor Processor Processor<br>Request Request Request<br>State State L 7 State<br>Database<br><!-- End of picture text -->

# Topology 

Two type of event-driven architecture topology: 

● Mediator topology 

● Broker Topology 

# Broker Topology 

There is no central event mediator. 

This topology is useful when you have a relatively simple event processing flow and you do not need central event orchestration and coordination. (such as RabbitMQ,ActiveMQ,HornetQ,..) 

Architecture Components: 

- Initiating event 

- Event broker 

- Event processor 

- Processing event 



Trade-offs of the broker topology 

# Mediator Topology 

Central to this topology is an event mediator, which manages and controls the workflow for initiating events that require the coordination of multiple event processors. 

The architecture components: 

- initiating event 

- Event queue 

- Event mediator 

- Event channels 

- Even processors 

Table 14-2. Trade-offs of the mediator topology 

Workflow control More coupling of event processors Error handling Lower scalability Recoverability Lower performance Restart capabilities Lower fault tolerance Better data consistency Modeling complex workflows 

# Asynchronous Capabilities 

The event-driven architecture style offers a unique characteristic over other architecture  styles in that it relies solely on asynchronous communication for both fire-and-forget processing (no response required) as well as request/reply processing(response required from the event consumer). 



What is _<u>variance</u>_ in software design? If a particular architecture decision cannot be implemented in one part of the system due to some condition or other constraint, that decision (or rule) can be broken through something called a variance. 



Design Principles Design principle is a guideline. 





<!-- Start of picture text -->
ee|<br>25 ee<br>— _—— _——<br>Database Database | Database 3a.<br>Workflow Owner ss<br>Whenever possible, leverage async messaging “<br>between services toincrease performance |<br><!-- End of picture text -->

# Expectations of an Architect 

- Make architecture decisions 

- Continually analyze the architecture 

- Keep current with latest trends 

- Ensure compliance with decisions 

- Diverse exposure and experience 

- Have business domain knowledge 

- Possess interpersonal skills 

- Understand and navigate politics 

# Make Architecture Decisions 

Guide is the key operative word in this first expectation. An architect should guide rather than specify technology choices. For example, an architect might make a decision to use React.js for frontend development. In this case, the architect is making a technical decision rather than an architectural decision or design principle that will  help the development team make choices. 



<!-- Start of picture text -->
team make choices.<br><!-- End of picture text -->

# Diverse Exposure and Experience 

This expectation **does not** mean an architect **must be an expert** in every framework, platform, and language, but rather that an architect must at least be familiar with a variety of technologies. 



# Laws of software architecture 

**First Law:** Everything in software architecture is a trade-off. **Second Law:** Why is more important than how. 

Don’t try to find the best design in software architecture; instead,Don’t try to find the best design in software architecture; instead, strive for the least worst combination of trade-offs. 

# The Importance of Data in Architecture 

For many in architecture, data is everything. Every enterprise building any system must deal with data, as it tends to live much longer than systems or architecture, requiring diligent thought and design. 

This reliance on data means that all software architecture is in the service of data, ensuring the right data is available and usable by all parts of the enterprise. Separation is important for us: 

- Operational Data 

   - Operation of business 

   - Sales 

   - Transaction Data 

   - Inventory 

- Analytic Data 

Architect doesn’t need to know any details about the domain. 

But what is Domain in Software? 

Why we don't need to know the domain?because for example when we say we want “elasticity” it's not important that its ecommerce website or online game. 

# Software  Architecture History 

**The 1950s -> assembly** 

اوایل ایجاد نرم افزار ،در این برهه چون زبان برنامه نویسی به شکل فعلی وجود نداشت خوب . طبیعتا معماری هم وجود نداشت . همیشه اول کانسپت‌ها شکل گرفته و رفته رفته بحث‌های پیاده سازی صورت گرفته است **1960 -> OO Concepts** 

. شکل گرفت البته اینکه دقیقا از چه تاریخی Monolithic در واقع توی همین بازه بوده که معماری . این معماری استارت خورده است تاریخ مکتوبی ندارد **1968 -> Software Architecture Concepts, Modularity & Layering Concepts,Components(as libraries)** 

###### **The 1970s -> Microkernel Architecture** 

رو بسیار کوچک کنند و Base Code در این بازه بود که تصمیم گرفتن در نرم‌افزارها بیان و گفته . Plugin Architecture مابقی اون رو به عنوان پالگین بهش اضافه کنند به این نوع معماری . می شود 

**1970 -> Event-Driven Programming** 

حال در اینجا ارتباط بین این کرنل و پالگین ها به چه صورت باشد و در همین حین به کانسپت . رسیدند Event-Driven Programming معماری 

**1978 -> 2-Tier Client/Server Architecture** 

. در این سال بود که ادبیات کالینت و سرور رشد کرد 

پیچیدگی که در معماری کالینت سرور بود این بود که ما آیا میتوانیم چالش‌های بخش سرور و کالینت را از هم جدا کنیم یا نه؟ .شد MVC همین موضوع باعث معرفی **1979 -> Model-View-Controller (MVC): Model, View,Thing and Editor 1988 -> Command Query Separation 1990 -> Client/Server became popular 1991 -> First Web Browser, Message Bus** 

**1992 -> Architecture Style Concept** )سال مهمی بود(.در این سال کانسپت معماری شکل گرفت **1996 -> Architecture Patterns Concept** 

###### **2003 -> Domain-Driven Design,SOA** 

**2006 -> CQRS(Derived from CQS)** 

**2008 -> Onion Architecture** 

**2009 -> Microservices** 

**2012 -> Clean Architecture** 

**چالشی که برای ما یادگیرنده ایجاد شده است این است که با جنگلی از کلمات . به معماری چیست؟ Pattern و Style مثال برای هستیم حال روبرو معماری‌ها و . الت کدام یک گفته میشود؟ و از این قبیل سو** 

##### **Architecture VS Design** 

را دامین میشناخت، را بیزنس و بود شده پروژه وارد معمار گذشته در رو میشناخت و طبق شناخت به دست NFR،میشناخت، اسکوپ را میشناخت . Architecture Characteristic به این فرآیند آمده سیستمی را طراحی می کرد . گفته می شود . ارتباط نحوه کنیم به می اشاره معماری یک استراکچر به بعد مرحله در حال . مایکرو یا باشد مونولوتیک که این مثال کنیم برای می اشاره کامپننت‌ها بین .سرویس 

. حال بعد از انتخاب شروع به ساخت قانون و ایجاد کامپوننت میکند . در گذشته ارتباطی میان معمار و دولوپر وجود نداشت .س در جزئیات است)معمار در کلی نگریست و دیزاین طراحی( 

##### **What is Architecture?** 

Architecture is about the important stuff.. Whatever that is.)Ralph Johanson( . اگر هر چیزی برای شما مهم است می‌تواند در معماری شما تاثیر داشته باشد مثل ...,Cost,Performance,test های یک معماری وقتی ما میگیم معماری ما مایکروسرویس است یعنی همه جنبه رو در نظر گرفتم؟ !نه جواب Design Principle  ، Architecture مثل موارد سایر جواب این در ما زیرا ! ها رو در نظر نمیگیریم characteristics, Architecture decisions 

##### **Architecture Pattern vs Architecture Style** 

**Architecture Pattern:** { problem, context } -> architecture approach; 

. در این فضا ما به یک موردی برخوردیم و دنبال راه حل میگردیم در این مسیر . می‌خوایم از یک الگو برای حل استفاده کنیم در این حوزه است البته ممکن است Clean Architecture برای مثال در این موضوع .است **پترن** در جاهایی فراتر از این حرفا باشد اما در نهایت یک **Architecture Style:** architecture structure; 

##### **Architecture Pattern vs Architecture Style** 

**:)سبک معماری( Architecture Style** ### برای ساختاردهی کل سیستم **ل **ا** الگوی کلی و سطح ب** یک **:تعریف** - کل سیستم را پوشش می‌دهد **:محدوده** - مفهومی و کلی است **:انتزاعی‌تر** - **:مثال‌ها** - Microservices - Event-Driven - )الیه‌ای( Layered - 

- Monolithic 



<!-- Start of picture text -->
Style Pattern<br>Modular Monolithic<br>CQRS<br>Microservice<br>Circuit Breaker<br>Service Oriented<br>Clean Architecture<br>Layered<br>Hexagonal Architecture<br>7<br><!-- End of picture text -->

Style Layered if 

##### **Clean Architecture** 

Clean architecture is an architecture pattern that provides a set of guidelines and principles for designing software system that are modular, maintainable, and testable. 



##### **Frozen Caveman Antipattern** 

لن کاری رو انجام بده بیس **ا** آنتی پترنی مرد غارنشین یخ زده میگه فردی بیاد از قدیم بخواد . کاری که انجام میده شبیه گذشته است این موضوغ در زمینه معمارهای نرم افزار هم صدق می کند چنانچه اگر فردی خودش را .های گذشته است٬آپدیت نکند پس معماری که انجام میدهد با معماری . در حال حاضر معماران و مهندسین بسیار به هم نزدیک هستند 



**Architecture** 

● Architecture Characteristics .معمار کمتر درگیر است .بیشتر برنامه نویس درگیر آن است :Design Principles ● Architecture Decisions ● Structure ● وقتی میگه برای مثال معماری ما مونولیتیک است فقط از این جنبه : .دیدیم 



##### **Architecture  Characteristics** 

: از صحبتهای بیزنس به ویژگیهای آن میرسیم 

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

   - به صورت کلی ابتدا باید ویژگیهای نرم افزار را دربیاوریم و بر اساس این ویژگی ها استایل و معماری نرم . . برای مثال اینکه مایکروسرویس را انتخاب میکنیم بر اساس این ویژگی هاست افزار را انتخاب میکنیم 

##### **Architecture Decisions** 

. . یک نیستید تمام موارد سازی پیاده به موظف شما اینکه یعنی است trade off یک معماری سری و قوانین را شما می توانید بزارید ولی به صورت کلی این معمار است که به نسبت تیم . میاد تعیین میکند .. و 

. کجا از مینمایید حال انتخاب را معماری یک نظر مورد کاراکتر به بنا کنید فرض شما حال معلوم که این ویژگی به صورت درست و کامل پیاده سازی میشود؟ . میتوانند رسیدن به این ویژگی را تضمین میکنند Design Principles اینجاست که تیم فنی با .نشان دهید Performance برای مثال معماری میکروسرویس را با بحث 

##### **Layered** 

User Business Data Interface Login Access 

. وجود Layered مشکل اصلی که در هر چیزی در الیه اینفرا در این قسمت قرار میگیرد .کوبل شده است DataAccess به Business دارد این است که . است و نمیداند چه کسی باید این را فراخوانی کند Data مشکل دیگر مرکزیت . را عوض کنیم Data centeric در معماری‌های بعدی میخوایم 



<!-- Start of picture text -->
Services<br>User Data<br>Interface Access<br>IRepository Repository<br><!-- End of picture text -->

و شد حذف Data Access به وابستگی دیگر که است این دارد روش این که خوبی در نتیجه اگر فردا Data Access اینترفیس در الیه سرویس شد و پیاده سازی آن در الیه . این نگرش روزی بخواهیم پیاده سازی را عوض کنیم به راحتی این اتفاق صورت میگیرد .است Port and adapter pattern بسیار شبیه 

Services User Data Interface Access Port Adapter <mark>ro</mark> **Port and adapter pattern** 

###### **Hexagonal Architecture** 

Primary / Driving 



<!-- Start of picture text -->
User<br>Data Access<br>Interface<br>Secondary/<br>Driven<br>API Application  Data Access<br>Core<br>Command<br>Sms Service<br>Line<br><!-- End of picture text -->

حول همین موضوع میچرخد با این تفاوت که گفت من میخوام Onion معماری .را هم دسته بندی کنم Core حتی 

<mark>_</mark> Onion Architecture 

. قرار گیرد Domain عمده هدف ما این است که تمرکز و مرکزیت بر روی 

و Domain معماری من که بود این کرد پیازی به نسبت کلین معماری که کاری اولین . Domain Service ها دیپندنسی به کامال وابستگی‌ها کلین معماری میبینم در الیه یک را . . استفاده میکرد DI وابسته است از 



# CQRS + MediatR 

. تفاوت هایی وجود دارد CQRS , CQS بین دو معماری چندین سال قبل این تفکر در سطح متد بود بدین معنی که نمیشه هم شما کوئری . داشته باشی هم کامند یعنی در یک خط بیای و یک واکشی از دیتابیس داشته باشی و . چند خط بعد بیای و یک اکشن به دیتابیس 

لتری رفت و در سطح سرویس و اپلیکیشن نیز مطرح **ا** این تفکر در ادامه به سطوح ب .شد حل می کند این است که وابستگی بین اپ ها را حذف CQRS یک مشکلی که .دیگر میزنیم tech را با یک command و tech را با یک read میکند یعنی. 

.انجام داد event sourcing خیلی خوب میشه CQRS با 

<mark>_</mark> Materialized Pattern 

یک الگویی را ایجاد میکند مه این الگو را CQRS حال جدا کردن این اینترفیس ها در .است MediatoR .تبدیل شد command به dto در این فرآیند از اسم گذاریها از 



# Microservices 

. Service Call را تبدیل کردیم به method call ما در این معماری 

an approach to developing a single application as a suite of small services, each running in its own process and communicating with lightweight mechanisms. […] built around business capabilities and independently deployable by fully automated deployment machinery  Martin Fowler A microservice is an independently deployable component of bounded scope that supports interoperability through message-based communication. Microservice architecture is a style of engineering highly automated, evolvable software systems made up of capability-aligned microservices. 

# Up and running steps 

- Team design 

- Microservice design 



- Data design 

- ● Cloud platform 

- Microservice development 

- ● Release and change 

## Good decision attribute 

● **Context:** What is the challenge? What is the problem that we are trying to solve? What are the constraints? A decision record should give us a summary of these contextual elements. That way we can understand the rationale for a decision and why it may need to be updated. 

- **Alternatives:** A decision isn’t a decision unless there is a choice to be made. A good decision record should help us to understand what the choices are. This helps us to better understand the context and the “selection space” at the time the decision was made. 

- **Choice:** At the heart of a decision is the choice. Every decision record needs to document the choice that was made 

- **Impact:** Decisions have consequences and a decision record should document the important ones. What are the trade-offs? How will our decision choice impact the way we work or other decisions that need to be made?. 

###### **Key Decision: Team Size Should Be Limited** 

The teams that perform work in our system should have no more than eight people each. 

**Key Decision: Principles for Team Membership Should Be Defined** 

Teams should be cross-functional and consist only of members who can add value to the team’s deliverable, service, or product. 

Service= software component 

SEEDs methods (Seven essential evolution of design) 

1.  Identifying actors 

2.  Identifying jobs that actors have to do 

3.  Discovering interaction patterns with sequence diagrams 

4.  Deriving high-level actions and queries based on jobs to be done (JTBDs) and the interaction patterns 

Deriving high-level actions and queries based on jobs to be done (JTBDs) and the interaction patterns 

5.  Describing each query and action as a specification, with an open standard (such as the OpenAPI Specification [OAS] or GraphQL schemas) 

Describing each query and action as a specification, with an open standard (such as the OpenAPI Specification [OAS] or GraphQL schemas) 

6.  Getting feedback on the API specification 

7.  Implementing microservices 

# Data isolation 

در حالت و معماریهای قبلی یک دیتابیس داشتیم ولی در مایکروسرویس مالکیت دیتا در . . یعنی دیتا پخش نشه هر یک مخصوص خود آن سرویس است 



# API Layer 

. این یک مورد آپشنال است و میتواند داشته باشد یا خیر . جزو هویت های اصلی نیست آیا ما میتوانیم مایکروفر انت اند داشته باشیم؟ این امکان فراهم است ولی آپشنال . است 



# Operational Reuse 

. . . مثل مانیتورینگ مثل الگین بشن Reuse ما یک سری عملیات داریم که باید آیا اینکه یک فرآیند یا سرویس مشترک برای این تیپ نیازمندی ها داشته باشیم :سوال درست است؟ ! میبرد سوال زیر را مایکروسرویس کاراکترهای سایر گفت توان می حدی :تا پاسخ شما فکر کن وابسته میشوی به یک سرویس دیگر و از طرفی ارتباط یا تراکنش به آن . سرویس نیز صورت می گیرد . فضای شویم در سازی پیاده توانیم می را SideCar Pattern که است بین این در .است Deployment 

# Orchestration vs Choreography 

. را داریم در فضای ارتباط این دو دسته هر سرویس کار خود را انجام میدهد فقط یک واسطه برای هماهنگی Orchestration در . . هر پترنی که یک نیاز است پس هر چیزی که بیاد وسط و مدیریت انجام دهد را گویند . Mediator بیاد وسط جزوی از این است ما یک رهبر واحد نداریم و خود هر سرویس به صورت جداگانه choreography در .event sourcing هست مثل. 

# Transaction and Saga 

. تراکنشها باید ایزوله باشند 

. پیشنهاد میشه تا جای امکان تراکنش ها رو انجام ندید بین تراکنش هاتون . اگر مجبور هستید این کار را انجام دهید روی دانه بندی تون فکر کنید 

. را کامیت کند local transaction میگه هر کس Saga در 

Fallacy: The Network is Reliable! . داشته باشیم Rest در ساده ترین حالت بین دو سرویس میخوایم یک ارتباط به . برای اطمینان از انجام عملیات است Retry الگو برای هندل اینکه اگر سرویس اصن پایین بوود همینطوری کاربر Circuit Breaker الگوی . ثانیه جواب بدیم X داریم که طی SLA رو نگه نداریم و . این مکار مردیم Polly با پکیج 



<!-- Start of picture text -->
.<br>این مکار مردیم<br><!-- End of picture text -->

<mark>_</mark> Circuit Breaker Pattern 



Circuit Breaker Pattern States 

Fallacy: Latency is zero . این Avg آیا واقعیت این است که وقتی مه داریم سرویس مال اتفاق می افتد یک زمانی برای کال اتفاق می افتد دو سرویس را میدانیم؟ . کردن اینها بسیار مهم است chain فایده دارد؟ بله چون در Avg آیا دانستن این 



# What is Service Discovery? 

DNS 

Dynamic server-side environment (IP address and port) 

. داریم و می رسیم به یک سرور IP مثل یک دیتابیس که در یک رکورد نام دامنه و 



<mark>_</mark> Scalability vs Elasticity 

