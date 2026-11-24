





Domain Driven Design 

## References 

Book: Domain Driven Design Tackling Complexity in the heart of software Book: Patterns, Principle, and Practices of Domain Driven Design Site: <u>www.dddhurestic.com</u> 

Github Repo: ddd crew 

Book: Patterns of Enterprise Application Architecture 



## History 

. یک رویکردی شکل گرفت به اسمDDD توی2003 . بود **بحران نرم افزار** این موضوع پیرامون مطلبی بود در زمینه .است **دامنه** لکه موارد مربوط بهب نستی **نرم افزار میشه دانش و تکنولوژی** موضوعی که غالبا باعث شکست 

**.بحران نرم افزار رابطه مستقیم با عدم ارتباط صحیح دارد** 

**Fuzzy But Not Ambiguous** 

مفهوم پیچیدگی 

.همانطور که در اسم رفرنس اصلی آمده مهم ترین کلمه آن پیچیدگی یک صورت مسئله است 

چه زمان پیچیدگی در نرم افزار داریم؟ هر زمان که المان های زیاد داشتیم ● المان ها قوانین متفاوتی دارند ● بین المان ها ارتباط داریم ● . خود است یکی از مواردی که پیچیدگی ایجاد میکندLanguage ● .گاهی اوقات زاویه نگاه باعث پیچیدگی میشود ● 

## What is DDD? 

. این است که ارتباط ها رو درست کنهDDD تمرکز 

DDD is a **software design approach** that focuses on modeling the software to match the domain, or the subject area, that the software is intended for. 

What(چه چیزی) -> Why(چرا) -> How(چگونه) 

# DDD vs Microservice 

###### **Domain-Driven Design (DDD)** 

- **Type** : **Design Approach/Concept/Philosophy** 

- **Category** : It is a **conceptual approach** for designing software systems based on the business domain they aim to serve. 

###### **Microservices** 

- **Type** : **Architectural Style** 

- **Category** : It is an **architecture** for structuring a software system. 

## DDD vs Microservice (Definitions) 

###### **What is DDD?** 

DDD is a set of principles and practices aimed at designing software by closely aligning the software model with the business domain. The primary goal of DDD is to create a shared understanding of the business logic and to structure the system so that it reflects the realworld business domain as accurately as possible. 

###### **What is Microservices?** 

Microservices is an architectural style in which a software system is divided into small, independently deployable services. Each service corresponds to a specific business functionality (e.g., user management, payment processing, etc.) and is typically built, deployed, and maintained by a small, autonomous team. 

# How DDD and Microservice Relate 

**DDD and Microservices Together** : DDD is often used in the design phase of microservices. DDD helps identify the **bounded contexts** (the logical boundaries of services), and microservices often align with these bounded contexts. So, while DDD provides the methodology to divide the domain into smaller parts, microservices provide the architectural pattern to implement these smaller, independent services. 





<!-- Start of picture text -->
الگوها<br><!-- End of picture text -->

**الگوهای استراتژیک** ● 

چه چیزی و چرا نسبت به کسب و کار ○ **الگوهای تکنیکال** ● .چجوری پیاده سازی انجام دهیم ○ 



<!-- Start of picture text -->
experts. domain. of domain. and using patterns from<br>Evan's book.<br>Identifying Finding<br>boundaries ubiquitous<br>of subdomains. language.<br><!-- End of picture text -->

# Domain معنی کلمه 

_an area of interest or an area over which a person has control:_ 

Domain Model میتوان به صورت ساده گفت به کالسهایی که برای یک حوزه میسازیم آن را .میگوییم 



<!-- Start of picture text -->
Shape Domains Colour Domains net ose<br><!-- End of picture text -->

## What is Business Domain? 

Specific area of work or expertise within a business that encapsulates the values and interests of the company. 

.حوزه یا محدوده ای که کسب و کار در آن کار میکند .ممکن هست یه بیزینس در چندین دامنه فعالیت کند 

.احتمال تغییر به مرور در زمینه دامنه وجود دارد 

### What is SubDomain? 

. به فعالیت های داخلی در یک حوزه گفته می‌شود .را کامل میکند تا به یک هدف خاص برسد Domain قسمت‌های داخلی کامل که . SubDomain Typeمجموعه فعالیت های خاص که در خدمت رسیدن به یه هدف است ● Generic 

- Core SubDomain 

- ● Supporting Subdomain 

Core Domain/Core SubDomain? This is the central focus of the business and represents the primary source of competitive advantage. It is where the most significant business value is concentrated and where investment in custom software development can yield the most benefit. .حوزه کاری اصلی و منبع درآمد اصلی و چیزی که باعث تفاوت میشه ● .مهم ترین ویژگی آن پیچیدگی آن باشد ● .مزیت رقابتی سازمان هست ● .تغییرات تو این زمینه تموم نمیشه ● . یه کسب و کار همیشه بحث فنی نیستCore Domain **:تذکر** داشته باشیم؟ بلهCore Domain آیا میتوان چند **:تذکر** )؟ بله ممکن هستShort Term Core Domain( میتواند به صورت موقت بایدCore Domian آیا یک **:تذکر** <mark>_</mark> .میتواند به صورت موقت باشد 

## Generic SubDomain? 

: **ویژگی‌ها** ● 

.این بخش از دامنه ها معموًال شامل قابلیت هایی است که برای اکثر سیستم ها و کسب وکارها ضروری هستند<sup>!</sup> ○ 

**‌خاص‌یک‌دامنه‌خاص** : به این معنا که در اکثر صنایع و کسب وکارها کاربرد دارند و به نوعی عملکردهایی هستند که **نیاز‌عمومی** ○ . **نیستند** 

.معموًال پیاده سازی این بخش ها می تواند در سیستم های مختلف مشابه باشد<sup>!</sup> ○ 

: **مثال‌ها** ● 

: یک سرویس پرداخت ممکن است در بسیاری از سیستم ها مانند فروشگاه های آنالین، بانک ها و **)(‌پرداختPayment‌Processing** ○ .سیستم های اشتراکی مورد استفاده قرار گیرد 

: سیستمی که برای تایید هویت کاربران به کار می رود، مانند ورود به حساب کاربری یا تایید هویت دو **)(‌احراز‌هویتAuthentication** ○ .مرحله ای 

. در بسیاری از کسب وکارها، چه در خرده فروشی و چه در تولید، مشابه است **)(‌مدیریت‌موجودیInventory‌Management** ○ 

Generic SubDomain? These areas of the business are required, but they do not offer differentiation in the marketplace. In many cases, generic subdomains can be satisfied with off-the-shelf solutions or by using industry-standard practices/models. Examples may include billing systems or inventory management. .،مالی که برگ برنده نیستند اما ما بهش نیاز داریمAuthentication،Log روال هایی ثابت مثل ● .پیچیدگی آن زیاد است و ارزش دارد که یکبار یکی آن را بنویسد ● برای مثال سایتی مثل میلی گلد آیا سایتش قسمت اصلی کار هست یا نحوه تامین و تسویه و ● <mark>_</mark> .. خرید و 

# Supporting Sub Domain 

: **ویژگی‌ها** ● 

**‌‌برای‌ارائه‌ارزش‌اصلی‌به**<sup>**C**</sup> **مستقیما** می پردازد، اما خودشان **حمایت‌از‌عملکرد‌اصلی‌سیستم** این بخش شامل قابلیت هایی است که به ○ . یا کسب وکار طراحی نشده اند **مشتری** 

. **در‌برخی‌دیگر‌اهمیت‌کمتری‌دارند** این قابلیت ها ممکن است در برخی کسب وکارها مهم باشند اما ○ .معموًال به صورت غیرمستقیم به بخش های دیگر کمک می کنند تا سیستم به خوبی عمل کند<sup>!</sup> ○ 

: **مثال‌ها** ● 

: سیستم هایی که برای پشتیبانی مشتری (مانند چت آنالین، تماس تلفنی) استفاده **)(‌پشتیبانی‌مشتریCustomer‌Support** ○ می شوند. این بخش از سیستم برای تعامل با مشتریان و حل مشکالت آن ها ضروری است، اما مستقیما به ایجاد یا فروش محصول<sup>!</sup> .ارتباط ندارد 

: بخش هایی که به مدیریت کارکنان، حقوق و دستمزد، حضور و غیاب و کارهای اداری **)(‌مدیریت‌منابع‌انسانیHR‌Management** ○ .پرداخته اند. این ها مهم اند ولی برای انجام فرآیندهای اصلی کسب وکار مثل فروش یا تولید نیستند<sup>!</sup> : این ویژگی ها برای کمک به بهبود خدمات هستند، اما مستقیما **)(‌نظرسنجی‌ها‌و‌بازخورد‌مشتریانCustomer‌Feedback/Survey** ○ .به فروش یا عملیات تجاری نپرداخته اند 

# Supporting Sub Domain 

These are important to the business but are not the primary focus. They need to be well designed and implemented but do not necessarily provide a competitive advantage like the core domain does. These may still be unique to the business but are not as central to its strategy. 

- . مثل دیتاهای پایهCRUD از جنس اپلیکیشن های ساده .مثل چنل تایپ های ورودی اطالعات ولی ضرورتی ندارد 

را  کمک میکند. و حالت های مختلف آن را میتوانید با عنوانCore domain Pattern این تصویر خیلی به ما درStartegy design .بیابید 





<!-- Start of picture text -->
  ها می برای مثال برایGeneric<br>خیلی بسیار تغییرات<br> توانیم<br>.زیاد<br> مثال ابزارهای حسابداری را معموال بهترین اعضا رو<br>.بزنیم .<br>اینجا میاریم<br><!-- End of picture text -->



<!-- Start of picture text -->
تغییرات کم<br>میباشد<br>پیچیدگی<br><!-- End of picture text -->

**بیزینس** 

# SubDomain Distilling subdomain 

.برای اینکه بتوانیم دامنه ها را شناسایی کنیم باید ابتدا محدوده هر دامنه را تشخیص دهیم 



مسئله (What is Problem?) کمک به تصمیم گیری صحیح و مدیریت منابع . داشته باشیم و ممکن است بخشی از آن باشد ممکن است درباره کلDomain 

:برای مسئله دو مورد وجود دارد .راه حل غلط برای مسئله درست ● .راه حلی برای مسئله ای که درست تشخیص داده نشده یا ممکن است اشتباه باشد ● 

# Communication 

. کمک بگیریم در فرآیند توسعه باید باbusiness expert 

.باید کلمات را متوجه بشم 



What is Ubiquitous language(UL)? 

ارتباط صحیح یعنی همه باید دید یکسانی نسبت به موضوع داشته باشند و اگر ارتباط یکی نباشد فاجعه در آینده/حال .رخ خواهد داد . است  همانUL زبان مشترک درDDD 

.نکته این است که ترجمه باعث تغییر مفهوم اصلی میشود ها ادبیات فنی استفاده نمی شود در ارتباط باBusiness Term و همچنین نباید کلمه ابهام دار استفاده کرد یا کالماتی 

.که چندین معنا دارند را استفاده نکنیم . تعریف میشود به ازای هرBounded Context 

F 

# What is Model? 

مدل نمایشی ساده از یک پدیده است که عمدا بر جنبه های خاصی تاکید میکند در حالی که جنبه های دیگر را ● .نادیده میگیرد 

.هر مدل را می توان با یک هدف متناظر کرد ● 

.مدلسازی با حذف پیچیدگی موارد مختلف است و در یک سطح از انتزاع میباشد ● . را استفاده کنیم  یاUseCase  داریم که میتوان از اکسل یاWiki ابزارهایی برایUL . بهترین راه میتواند باشد زیرا فرآیندها نیز در داخل آنهاست مستند به وسیلهUseCase 

# What is Bounded Context? - Part 01 

.ها را شناسایی میکنیم  ما موارد مربوط بهSubDomain در  دنیایProblem Space . آشنا میشویم  با مبحثBounded Context حال زمانی که که بخواهیم راه حلی ارائه کنیم در دنیایSolution Space 

**حال این جمله که به این معنی است که تناظر یک به یک بین این دو صادق نیست. البته که ممکن است یک** ● **.به یک هم باشه . یک واحد خودمختار است که دارای تیم و سورس و معماری و زبان خاص خود میباشد الزم به ذکر استBC** ● **را میتوان به بخش ها(سرویس های) کوچک تر شکاند ولی تجربه نشان میدهد که این کار پشتیبانی را هرBC** ● **.سخت تر میکند** 



# What is Bounded Context? 

**Bounded Context** is a _boundary_ within which a particular domain model is defined and applicable. It provides a **clear scope** for a model, ensuring that terms, rules, and concepts have a precise meaning _only within that context_ . 



# معیارهای تشخیصBC 

زبان تخصصی ● نگاه ● 

   - افراد متخصص متفاوت ● 

   - تراکنش ها و فرآیند و داده ● 

      - ارزش های بیزنسی ● 

- ساختار فعلی سازمان/شرکت ● 

# What is Bounded Context? (Martin Fowler) 

Bounded Context is a central pattern in Domain-Driven Design. It is the focus of DDD's strategic design section which is all about dealing with large models and teams. DDD deals with large models by dividing them into different Bounded Contexts and being explicit about their interrelationships. 



<!-- Start of picture text -->
eco TT Tm ee eccceee<br>/ Sales Context 2 Toy<br>Opportur ‘ Support Context",<br>| L— I Hd '<br>:<br>‘= H ;<br>| 3<br>\ '<br>H ''<br>F '<br>\‘<br>.5 :<br>nm :<br>Si. = Si 5 ’<br>i, — .<br><!-- End of picture text -->

ه دوتاƒک کلمƒا یƒر کجƒه مفهوم بیزینس درست را داشت می توان به این که با یBounded Context ک **ƒ** روبرو هستیم اشاره کنیم :مثال محصول در انبار و فروش .معانی متفاوتی دارد 

Bounded Context اندازه زیاد معیار دقیقی نمی تواند باشد اما در تعیین آن باید دقت کرد زیرا اگر بزرگ و کوچک بودن یهBounded Context خا خواهیم بود و اگر بزرگ باشد با کوچک باشد به تنهایی همه مسئله را حل نمیکند و دائما دچار ارتباط بینContext .یک سورس بزرگ روبرو میشویم 

. درستی را تعریف کرده باشیم برمیگردد  به اینکه ماUL اندازه یکBounded Context کمک میکند بحث شناسایی درست و دسته بندی درست یک مورد دیگری که به ما در تشخیصBounded Context . هاستUseCase 

###### Ubiquitous Language 



<!-- Start of picture text -->
SEDBUN 2d AreJ. Ena<br>GOAL eR ARSoI@) BOUNDARY<br>Sountion’UNEESINTENGUN,INesanseneseNT| SSNSWh< enisi PEN(@ovaMieee= eee] Tarevoas wineCOSTERSHENTION<br>Aae NSecicey fous’<br>WiJg|(Q)e<br><!-- End of picture text -->



Bounded Context VS SubDomain 

# Integration Bounded Context 

. میباشد میتوان گفت راهی برایContext Mapping 

1. Cooperation a. Partnership 

   - b. Shared Kernel 

2. Customer-Supplier a. Conformist 

3. Separate Way 

4. Open Host Service 



# Partnership 

In this model, the integration between bounded contexts is done on the fly. If a team decides it needs to modify its API, it will inform the other teams, and they will make the necessary changes. No drama, no fuss. In this scenario, no team dictates the ubiquitous language that is used. They cooperate and find the most appropriate solution. Teams also work together to solve any integration conflict that might arise rapidly. 



Using the sharing model, you create components used by multiple bounded contexts. When the sharing kernel gets modified, it affects all bounded contexts that depend on it. Thus, it creates strong coupling. There are a couple of things you can do to mitigate this downside: ● Keep the shared kernel small, as small as you can ● Ideally, only data structures that are shared between bounded contexts should be kept in the shared kernel ● Continuous Integration — each time the shared kernel changes, the bounded contexts need to be updated as well and verified for conformity . میشودcode dependency توجه داشته باشید که این روش باعث ایجاد <mark>_</mark> Shared Kernel 



<!-- Start of picture text -->
Bounded ContextA { Shared Components | Bounded ContextA<br>Shared Kernel model<br><!-- End of picture text -->

Shared Kernel 

# **Conformist** 

You might be wondering why a team would give away control and autonomy to another? If the integration contract provided by the upstream team adheres to an industry-recognized standard or if it is good enough for the downstream team, then this might be a pragmatic choice. Ego is a dangerous thing in software development. You have to know when to let it go. 



#### **Anti-Corruption Layer (ACL)** 

When the downstream bounded context is a core sub-domain(vital to the business), the conformist approach does not work, even if the power scale is still inclined towards the upstream team. 

In this case, the downstream team refuses to conform. It can not dictate the integration contract but decouple itself from it. It can translate the integration contract the supplier 

team created into something meaningful and valid for them. This layer of abstraction protects their bounded context from outside interference and allows their domain model to 

<mark>evolve and not be dependent on external factors.</mark> 



<!-- Start of picture text -->
Bounded ContextA 3 Bounded Context B<br>(SUPPLIER / UPSTREAM) <= |\(CONSUMER / DOWNSTREAM)<br>ACL model<br><!-- End of picture text -->

**Anti-Corruption Layer (ACL)** 

#### **Open-Host Service (OHS)** 

This integration model addresses cases where the balance of power favors the consumers. The supplier decouples its implementation logic from its public API to better serve 

consumers. It’s the reverse of the ACL situation. 

The supplier’s public interface does not have to conform to its ubiquitous language. Instead, the integration contract is built to serve downstream bounded contexts best. 



<!-- Start of picture text -->
Bounded Context A Bounded Context B<br>(SUPPLIER / UPSTREAM) (CONSUMER / DOWNSTREAM)<br>Open-Host Service model<br><!-- End of picture text -->

# Bubble Context 

زمانی که با یک کدبیس قدیمی روبرو هستیم میتوانیم از این روش استفاده کنیم. در این روش روی سرویسLegacy یک کانتکسی قرار میدهیم که داده را از سامانه قبلی در می آورد و بهیته میکنیم و شکلش رو درست میکنیم و به .بیرون میدهیم 



Life cycle of domain object 

Search this title 



# Implementing Business Logic 

1. Transaction Script 

2. Active Record 

3. Domain Model 

# Transaction Script 



این نوع پیاده سازی مناسب زمانی است که شما پیچیدگی عجیبی چه از لحاظ بیزینس و چه از لحاظ فنی . داریم  خیلی مناسب است یا روالETL ندارید.برای مثال برای پیاده سازی هایCRUD . رعایت شود هیچ قاعده به خصوصی ندارد و فقط زمانیست که بایدConsistency 

# Transactional Script (Problems) 

. نیاز داریم یا خیر و اگر نیاز داریم به نحو درستی پیاده سازی شود حتما باید توجه شود که آیا بهTransaction ● . ما توزیع شده است یا خیر باید توجه داشته باشیم که آیاTransaction ● 

. استفاده کرد در اینجا باید بدبین بود و از پترنهایی مانندOutBox Pattern ○ .اگر پیچیدگی داشته باشی این الگو زیاد مناسب نیست ● 



(Rails مشهور در) Active Record 



.میتوان اینطور برداشت کرد که یک کالس که نماینده یک ردیف از دیتابیس است . ها این مورد بسیار مورد استفاده است امروزه با وجودORM .این روش هم زمانی کاراست که دامنه ما ساده باشد و بیزنس پیچیده ای پشت آن نباشد 

Active Record Design Pattern ■ The Active Record design pattern was named by **Martin Fowler** in 2003 in his book **_Patterns of Enterprise Application Architecture_** . ■ Active Records are commonly used in Ruby as a means of persisting data, i.e., of saving data persistently, so that it can be recalled for later use, even after you’ve closed the program that created the data, and turned off your computer. ■ More specifically, the Active Record pattern is used to access data stored in relational databases — it allows you to perform CRUD operations without worrying about the specific underlying database technology (e.g., SQLite, MySQL, PostgreSQL, SQL Server, Oracle, etc). ■ Most software applications today are written using some OO language, and often it is necessary to persist (i.e., save and later retrieve) the objects associated with <mark>_</mark> these applications. 

■ There’s a big problem: The classes and objects associated with an OO language are incompatible with the structure of relational databases. ■ Active Records to the Rescue: This design pattern encapsulates that notion an object-relational mapping (ORM), i.e., a mapping between OO language constructs and relational databases constructs. ■ The ORM provided by Active Records automatically converts object into constructs that can be stored in a database (and converts them back upon retrieval). ■ This creates, in effect, a “virtual object database” that can be used from within an OO language. <mark>_</mark> Active Record Design Pattern 



<!-- Start of picture text -->
Seripts/<br>Services<br>——<br>Web — :<br>(Houser)Client  ee eee: WebServer Seripts/Services<br>Seripts/ 2 ieee<br>Services<br>Clrent Web Presentation Business Data Data<br>T; T; Logic Logic Access T;<br>a ‘er Tier Tier Tier gai<br><!-- End of picture text -->

Active Record 

توضیحاتی قبل از ورود به مطالب پیچیده تر تا اینجا زمانی که صحبت از پیاده سازیLogic Business بود راه هایی را یاد گرفتیم که احتم ل این مدل ها **ا** زمانی به کار ما می آیند که پیچیدگی ما کم باشد در اینجا زمانی که پیچیدگی مسئله ما افزایش پیدا کند باید .راه هایی پیاده سازی مدل را تغییر دهیم میشناسیم و با همین **Tactical Domain-Driven Design** تحت این ادبیات و پترنها را آقایEric Evans .میشناسیم **Domain Model** ما با ادبیاتMartin Fowler مفهوم در دنیای نرم افزار طبق نظر آقای <mark>_</mark> .هر دو اسم گذاری و رفرنس راجع به مفاهیم درست هستند 

# Domain Model 

.در واقع یک آرتیفکت میباشد : ما دارای اجزایی هستیم حال درDomain Model Entity ● Value Object ● 



## Entities 

کالس یک الگو برای یک شی است و یک مفهوم بسیار کلی است. یک موجودیت اهمیت معنایی بیشتری دارد در مورد یک شی واقعی به عنوان مثال، یک کارمند یا یک<sup>w</sup> ل به یک مفهوم گره خورده است (احتم **ا**<sup>w</sup> و معموال . مرتبط استbusiness logic دانشجو و...) و به .با تغییر ویژگی ها ماهیت عوض نمی شود 



<!-- Start of picture text -->
Object diagram Database representation<br>matriculationNumber = 1 MATRICULATION_ NUMBER EMAIL<br>name = "Wempe”<br>Smalls mal@example.<br>com | + | mee | matesansecon<br><!-- End of picture text -->

##### Value Object in Domain Layer 

<u>https://www.milanjovanovic.tech/blog/value-objects-in-dotnet-ddd-fundamentals</u> 



A **Value Object** in Clean Architecture follows the principles of **immutability, equality based on values, and selfvalidation** . It is commonly used in **Domain-Driven Design (DDD)** to encapsulate domain-specific logic. 

# Value Objects 

.بسیاری از اشیا هویت مفهومی ندارند. این اشیا ویژگی های یک چیز را توصیف می کنند آنها به جای یک شناسه با ویژگی های خود تعریف می شوند. شما می توانید آنها را به عنوان یک ویژگی پیچیده از یک موجودیت .در نظر بگیرید ها اشیایی هستند که تنها توسط ویژگی ها و مقادیرشان شناخته می شوند. و هویت مستقل در واقعValue Object .ندارند اما تکمیل کننده موجودیت است 

- ، فکر کنید. دانشجو می تواند آدرسی داشته باشد که شامل نام شهر، خیابان، شماره خیابانEntities به مثال دانشجو در بخش خواهد بود. تغییر یکی از ویژگی ها باعث می شود که آدرس آنValue Object کدپستی است. در دامنه برنامه ما، آدرس یک )، و غیرهstring، bool متفاوت باشد. یک آدرس بیشتر شبیه یک نوع ویژگی پیچیده (به جای یک نوع داده اولیه مانند . باشدEntity باید تکمیل کننده 

Why we use Value Object in our Domain? 

. ها را میکشیم بیرون چرا که میشه بین این موارد منطق داشته باشیم به این دلیل که مجموعه ازPrimitive Data . و .. را بر روی آن در نظر بگیریم حال در صورتی که مجزا دیده شود میشود روی آن منطق وValidation 



ها چرخه عمر داریم؟ Value Object آیا بر روی . ببینیم Entity اگر چرخه عمر دارد و می خواهیم مدیریت داشته باشیم روش پس آن را 



# Hold value object in DB 



اول از همه، جدول آدرس حاوی یک .معتبر است، دو اشکال عمده دارد<sup>F</sup> چنین طراحی، اگرچه از دیدگاه پایگاه داده کامًال Address با نام Value Object جداگانه در Id به این معنی که برای کار صحیح با چنین جدولی باید یک فیلد .شناسه است Value و این تعریف  .هویت خاصی ارائه می کنیم Address این به نوبه خود به این معنی است که ما به کًالس .معرفی کنیم .را نقض می کند Object Value .ها را از موجودیت ها جدا کنیمValue Object اشکال دیگر این است که با این راه حل، ما به طور بالقوه می توانیم را از پایگاه داده بدون حذف Person اکنون می تواند به تنهایی زندگی کند زیرا ما می توانیم یک ردیف Address با نام Object به<sup>F</sup> ها باید کامًالValue Object این قانون دیگری را نقض می کند که می گوید طول عمر .ردیف آدرس مربوطه حذف کنیم .طول عمر موجودیت های اصلی آنها بستگی داشته باشد 

### What is Value Object? 

In **DDD** , a **Value Object (VO)** is an **immutable type** that represents a concept in the domain **by its attributes only** (not by identity). 

- **Identity-less** → Two VOs with the same data are considered _equal_ . 

- **Immutable** → Once created, it cannot change (you replace it with a new instance). 

- **Self-validation** → It enforces its own invariants (e.g., an Email VO always holds a 

   - valid email). 

- If Value Object change so we must change it as new Value Object 

- Please Implement equality in Value Objects 

# Value Object in Clean Architecture 

In Clean Architecture, Value Objects live in the **Domain Layer** (the core). 

- **Domain Layer** → Contains **Entities** and **Value Objects** . 

- **Application Layer** → Uses them in use cases (commands/queries). 

- **Infrastructure Layer** → Maps them to EF Core **Owned Types** (as we discussed). 



Aggregate . باشد  حتما بایدEntity  دانست. وaggregate Root  را نوعیEntity میتوانAggregate . میشود که از بیرون به آن دسترسی داشت فقط بهAggregateRoot An **Aggregate** is a **cluster of domain objects** (entities + value objects) that you treat as a **single consistency boundary** . ● Exactly **one Aggregate Root (AR)** per aggregate. ● **External code** can only hold references to the **root** (not inner entities directly). ● **Invariants** (business rules that must always hold) are enforced **inside** the aggregate. Think of an aggregate as: **“one unit of change + one transaction boundary.” Aggregate == Trasnacton Boundary در واقع میتوان گفت حالت درست زمانی است که یک تراکنش یکaggregate** <mark>_</mark> **. باشد** 

باEntity چیست؟ تفاوتAggregate 

.)  یاProduct : فقط یک موجودیت است که شناسه دارد (مثلCustomer **Entity** 

An object defined primarily by its identity is called an entity. 

- **ها ریشه یکی از اونEntity** هاست که با هم یک واحد سازگار تشکیل میدن و  ها وValue Object : یک گروه ازEntity **Aggregate** .. این نیازمند این است که زیرمجموعه یک سری قوانین باشد **Root) میشه(** 





<!-- Start of picture text -->
Theory Identity Practice<br>Has ———_-»f ) _<br>y 7» Op<br>Equality=  defined by t Options<br>| Entity [tHas>{ atpibutes Product +—» Retail price<br>[. (entities/valueobjects) —<br>Can Methods i Selling price<br>have —> ! | Changes<br>State changing ill Price_To<br>methods alle es<br><!-- End of picture text -->

Entity 

# Why Aggregates? 

- Keep invariants consistent **atomically** (within a single transaction). 

- Reduce coupling by hiding internals behind the root. 

- Make concurrency manageable (smaller write hotspots). 

- Give you clear places for repositories and domain events. 



## Communication in Aggregation 

. ها سه حالت مختلف وجود دارد Aggregation برای ارتباط بین 

- Internal of Aggregation 

○ In This Scenario we don't Use Event Domain 

- Aggregation to Aggregation in current Bounded Context 

کردن Dispatch .کار میکند و دنیای بیرون قرار چیزی را متوجه شود Aggregate Root با یک Application برای مثال الیه○ یکی و است Internal آن یکی که باشد حالت دو است ممکن Dispatch این حال .میگیرد صورت application الیه در . External 

.INotification MediatR در حالت داخلی مانند○ 

- Aggregation of bounded context to another aggregation of bounded context ○ Integration Event -> Event Driven 

. را Domain Event برای مثال زمانی که یک رویداد اتفاق می افتد یک است Domain Event پایه همه این ها یک . اضافه میکنیم 

Key Rules (the “golden seven”) 

- **One root** ; all external access goes through it. 

- **Transaction = one aggregate** (avoid multi-aggregate transactions). 

- **Protect invariants** inside the boundary. 

- **Small is beautiful** : keep aggregates as small as possible to reduce locking and contention. 

- **References** : only store **IDs** to other aggregates (no object graphs). 

- **Repositories** per aggregate root (not per entity). 

- Cross-aggregate operations use **domain events** / **sagas/process managers** (eventual consistency). 

# Domain Event 

By Eric Evans: 

_A domain event is a full-fledged part of the domain model, a representation of something that happened in the domain. Ignore irrelevant domain activity while making explicit the events that the domain experts want to track or be notified of, or_ . _which are associated with state changes in the other model objects_ 



Domain Service Domain services are objects that implement business logic in the domain layer, utilizing multiple entities and value objects. They’re primarily used for calculation logic that requires multiple “aggregates” (although “aggregates” won’t be explained in detail in this article, they can be lightly described as units of objects that maintain consistency while updating data, and are conceptual bundles of related entities and value objects. Entities belonging to one aggregate generally don’t belong to other aggregates. It’s the responsibility of application services to pass domain services to <mark>_</mark> aggregates), or for complex logic within a single aggregate. 

چه چیزی را میتوانیم پیچیدگی بنامیم؟ میتوانیم بگوییم زمانی که تغییر وضعیت  یک آبجکت ،نیازمندی زیاد به همراه قواعد زیاد داشته باشد را می توانیم .پیچیدگی بنامیم 





<!-- Start of picture text -->
Architecture<br>;<br>ly & Design .<br>Improvement Speeds up<br>of design and right<br>with Domain N<br>\. architecture Communication development<br>. Experts<br>Developers<br>ewiback Development<br>N < N<br><!-- End of picture text -->

DDD Cycle 

<mark>_</mark> 

