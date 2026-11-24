





Clean Architecture 

## What is Clean Architecture? 

**Architecture Pattern:** { problem, context } -> architecture approach; در این فضا ما به یک موردی برخوردیم و دنبال راه حل میگردیم.در این مسیر می خوایم از یک .الگو برای حل استفاده کنیم در این حوزه است البته ممکن است در جاهایی برای مثال در این موضوعClean Architecture . است **پترن** فراتر از این حرفا باشد اما در نهایت یک 

**Architecture Style:** architecture structure; 

Clean Architecture It's a layered architecture that splits the project into four layers: ● Domain ● Application ● Infrastructure ● <mark>_</mark> Presentation 

|User Interface<br>:<br>(aka Presentation Layer)|Responsible for showing information to the user and interpreting the<br>user’scommands. Theexternal actormightsometimesbeanother<br>computersystemratherthan ahuman user.|
|---|---|
|Application Layer|Defines thejobs the software is supposed to do and directs the<br>expressive domain objects to work out problems. The tasks this layer is<br>responsible for aremeaningful to the business or necessary for<br>interaction with the application layers ofother systems. This layer is<br>kept thin. It does not contain business rules or knowledge, but only<br>coordinates tasks and delegates work to collaborations ofdomain<br>objects in the next layer down. It does not have state reflecting the<br>business situation, but itcan have state that reflects the progress ofa<br>task for the user or the program.|
|Domain Layer<br>(akaModel Layer)|Responsible for representing concepts ofthe business, information<br>about thebusiness situation,andbusiness rules. State that reflectsthe<br>business situation is controlledandusedhere,eventhoughthetechnical<br>details ofstoring it are delegated to the infrastructure. This layer isthe<br>heartofbusiness software.|
|Infrastructure Layer|Providegeneric technical capabilities thatsupportthehigher layers:<br>message sending for the application, persistence for the domain,<br>drawing widgets forthe UI, etc. The infrastructure layermay also<br>support the pattern ofinteractions between the four layers through an<br>architecturalframework.|



# Clean Architecture advantages 

- Code remains maintainable and extensible over time by separating concerns. 

- Encourages the use of 

   - Design patterns 

   - Dependency injection 

   - Inversion of control. 

- Modularity 

- Testability 

- Clean Architecture disadvantages ● Increased Abstraction and Indirection ● Dependency Injection Overhead ● Increased Complexity ● 

- <mark>_</mark> AI Tokens 





<!-- Start of picture text -->
The Clean Architecture<br>& Controllers Web<br>RY<br>¥ {_] Enterprise Business Rules<br>Use Cases (1 {_] Application Business Rules<br>‘=(| [_] Interface Adapters<br>[_] Frameworks & Drivers<br>% & Use Case.<br>“ey, iS |renee [> ction<br>‘ty, & Ul<br>Si : ry<br>a Z Ta<br>Interfaces | contoner | Input Port<br><!-- End of picture text -->

- Reference each layer ● Domain should be an independent project. ● Application should depend on Domain. ● Infrastructure should depend on Application and Domain. ● 

- <mark>_</mark> WebApi should depend on Infrastructure and Application. 

### Domain Layer 

The Domain layer sits at the core of the Clean Architecture. Here we define things like: entities, value objects, aggregates, domain events, exceptions, repository interfaces, etc. One thing to note is that the Domain layer is **not allowed** to reference other projects in your solution.    (Application Rules,entreprise Business rule ?) 



<!-- Start of picture text -->
|__ m@ Entities<br>|__ m™ Exceptions<br>|__ ™ Repositories<br>|__ m@ Shared<br>|__ m valueobjects<br><!-- End of picture text -->

## Entities 

به یک<sup>�</sup> یک موجودیت اهمیت معنایی بیشتری دارد و معموًال .کالس یک الگو برای یک شی است و یک مفهوم بسیار کلی است business logic و به  )... در مورد یک شی واقعی به عنوان مثال، یک کارمند یا یک دانشجو و<sup>�</sup> لً **ا** احتم( مفهوم گره خورده است .مرتبط است 

#### Value Object in Domain Layer 

<u>https://www.milanjovanovic.tech/blog/value-objects-in-dotnet-ddd-fundamentals</u> 



A **Value Object** in Clean Architecture follows the principles of **immutability, equality based on values, and selfvalidation** . It is commonly used in **Domain-Driven Design (DDD)** to encapsulate domain-specific logic. 

# Value Objects 

.این اشیا ویژگی های یک چیز را توصیف می کنند .بسیاری از اشیا هویت مفهومی ندارند شما می توانید آنها را به عنوان یک ویژگی پیچیده از یک .آنها به جای یک شناسه با ویژگی های خود تعریف می شوند .موجودیت در نظر بگیرید 

.ها اشیایی هستند که تنها توسط ویژگی ها و مقادیرشان شناخته می شوند Value Object در واقع 

دانشجو می تواند آدرسی داشته باشد که شامل نام شهر، خیابان، شماره .فکر کنید Entities به مثال دانشجو در بخش تغییر یکی از ویژگی‌ها باعث می‌شود که .خواهد بود Value Object در دامنه برنامه ما، آدرس یک .خیابان، کدپستی است )، و غیرهstring، bool به جای یک نوع داده اولیه مانند( یک آدرس بیشتر شبیه یک نوع ویژگی پیچیده .آدرس آن متفاوت باشد 



# Hold value object in DB 



اول از همه، جدول آدرس حاوی یک .معتبر است، دو اشکال عمده دارد<sup>�</sup> چنین طراحی، اگرچه از دیدگاه پایگاه داده کامال Address با نام Value Object جداگانه در Id به این معنی که برای کار صحیح با چنین جدولی باید یک فیلد .شناسه است Value و این تعریف  .هویت خاصی ارائه می کنیم Address این به نوبه خود به این معنی است که ما به کالس .معرفی کنیم .را نقض می کند Object Value .ها را از موجودیت ها جدا کنیمValue Object اشکال دیگر این است که با این راه حل، ما به طور بالقوه می توانیم را از پایگاه داده بدون حذف Person اکنون می تواند به تنهایی زندگی کند زیرا ما می توانیم یک ردیف Address با نام Object به<sup>�</sup> ها باید کامالValue Object این قانون دیگری را نقض می کند که می گوید طول عمر .ردیف آدرس مربوطه حذف کنیم .طول عمر موجودیت های اصلی آنها بستگی داشته باشد 

### What is Value Object? 

In **DDD** , a **Value Object (VO)** is an **immutable type** that represents a concept in the domain **by its attributes only** (not by identity). 

- **Identity-less** → Two VOs with the same data are considered _equal_ . 

- **Immutable** → Once created, it cannot change (you replace it with a new instance). 

- **Self-validation** → It enforces its own invariants (e.g., an Email VO always holds a valid email). 

# Value Object in Clean Architecture 

In Clean Architecture, Value Objects live in the **Domain Layer** (the core). 

- **Domain Layer** → Contains **Entities** and **Value Objects** . 

- **Application Layer** → Uses them in use cases (commands/queries). 

- **Infrastructure Layer** → Maps them to EF Core **Owned Types** (as we discussed). 



# Aggregate 

An **Aggregate** is a **cluster of domain objects** (entities + value objects) that you treat as a **single consistency boundary** . 

- Exactly **one Aggregate Root (AR)** per aggregate. 

- **External code** can only hold references to the **root** (not inner entities directly). 

- **Invariants** (business rules that must always hold) are enforced **inside** the aggregate. 

Think of an aggregate as: **“one unit of change + one transaction boundary.”** 

باEntity چیست؟ تفاوتAggregate .)  یاProduct : فقط یک موجودیت است که شناسه دارد (مثلCustomer **Entity** 

**ها ریشه یکی از اونEntity** هاست که با هم یک واحد سازگار تشکیل میدن و  ها وValue Object : یک گروه ازEntity **Aggregate** . **Root) میشه(** 



# Why Aggregates? 

- Keep invariants consistent **atomically** (within a single transaction). 

- Reduce coupling by hiding internals behind the root. 

- Make concurrency manageable (smaller write hotspots). 

- Give you clear places for repositories and domain events. 



Key Rules (the “golden seven”) 

- **One root** ; all external access goes through it. 

- **Transaction = one aggregate** (avoid multi-aggregate transactions). 

- **Protect invariants** inside the boundary. 

- **Small is beautiful** : keep aggregates as small as possible to reduce locking and contention. 

- **References** : only store **IDs** to other aggregates (no object graphs). 

- **Repositories** per aggregate root (not per entity). 

- Cross-aggregate operations use **domain events** / **sagas/process managers** (eventual consistency). 

# Application Layer 

The Application layer sits right **above** the Domain layer. It acts as an orchestrator for the Domain layer, containing the most important use cases in your application. 



<!-- Start of picture text -->
™ Application<br>|__ m Abstractions<br>| m pata<br>|_ m Email<br>|__ m Messaging<br>|__ m Behaviors<br>|__ m Contracts<br>|_ m entity<br>|__ m Commands<br>|_ m Events<br>|__ m Queries<br>|__ mm Entity2<br>|__ ™ Commands<br>|_ m Events<br>|_ mm Queries<br><!-- End of picture text -->

# Infrastructure Layer 

What would fall into this category? 

- Databases - PostgreSQL, MongoDB 

- ● Identity providers - Auth0, Keycloak ● Notification providers (Email,sms,push,..) 

- ● Storage services - AWS S3, Azure Blob Storage ● Message queues - RabbitMQ 



<!-- Start of picture text -->
m Infrastructure<br>|__ mm Background3obs<br>|__ m Services<br>|_ mm Email<br>| mm messaging<br>|__ m Persistence<br>|__ mm Entityconfigurations<br>|_ m Migrations<br>| m Repositories<br>|__ Hl Applicationbbcontext .cs<br>lom...<br><!-- End of picture text -->

### Presentation Layer 

The Presentation layer is the entry point to our system. Typically, you would implement this as a Web API project. 



## Contracts 

را نیز را میبینیم زمانی پیش میآید که که الیه هایApplication.contract زمانی که الیه هایی مثلApplication .میبینم .این موضوع زمانی ارزش دارد که بدانیم علت ساخت آن چیست به دو دلیل 

Stable Dependency Principle (SDP) Stable Abstration Principle (SAP) 

. را کم کنیم از این روش استفاده میکنیم را بدانیم و میخواهیم وابستگی الیهApplication 

# Principle of package cohesion 

- The Release Resuse Equivalency Principle (REP) 

- Common Reuse principle (CRP) 

- Common-Closure Principle (CCP) 





<!-- Start of picture text -->
an.<br>ar<br>a}<br>Fa) Ss<br>Sis<br>g*<br>3 3<br>=<3 &a<br>~~ @ e<br>Ss Project AuctionManagement Restapi<br>“5 | Abstracness <0<br>instantSq) instabiityDist <0 4<br><!-- End of picture text -->

ابزاری داریم به اسمNDepend که در آن میتوانیم وابستگی ها را های یک برنامه وdll .ببینیم 

