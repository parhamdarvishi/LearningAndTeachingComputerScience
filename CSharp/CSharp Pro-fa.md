---
title: CSharp Pro — متن اصلی
lang: fa
dir: rtl
tags:
  - csharp
  - source
created: 2026-11-14
---

CSharp Pro (برویم، ولی نه با «go»، با C#)

**Parham Darvishi** · **LinkedIn:** <u>https://www.linkedin.com/in/parham-darvishi-26b6b8161/</u> · **Github:** <u>https://github.com/parhamdarvishi</u> · **شمارهٔ تلفن:** +989129564205 · **Email:** <u>darvishiparham14@gmail.com</u> · **کانال تلگرام:** <u>codemasters</u>

# Applicationهای Windows

ایجاد واسط گرافیکی ● آشنایی با فرم ● آشنایی با انواع کنترل‌ها: کنترل‌های ساده ● کنترل‌های گروه‌بندی ● کنترل‌های گسترش‌دهنده (منوها و نوار ابزارها) ●

آشنایی با اجزای فرم

● کلاس فرم ● کلاس فرم Designer ● Resource ●

# Application Windows

نمایش فرم

متد Show ● متد ShowDialog ●

رویدادهای مهم:

- Load
- ● Activated
- ● Deactivated
- FormClosing
- KeyDown
- KeyUp
- KeyPress
- MouseEvent

Value Type & Reference Type — Check Dotnet Fundamental Presentation

# Programming Paradigms (الگوها)

این paradigmها رویکردهای متفاوتی برای ساختاردهی و طراحی برنامه‌ها ارائه می‌دهند، که هر کدام بسته به دامنهٔ مسئله و نیازمندی‌ها نقاط قوت و ضعف خودشان را دارند.

- **Procedural Programming:** در این paradigm، برنامه‌ها حول تابع‌ها یا procedureهایی که روی داده عمل می‌کنند سازمان می‌یابند. بر مفهوم procedure call بنا شده، که در آن تابع‌ها برای انجام کارهای مشخص تعریف می‌شوند. C و Pascal نمونه‌هایی از زبان‌هایی هستند که procedural programming را پشتیبانی می‌کنند.

- **Functional Programming:** این paradigm بر در نظر گرفتن محاسبه به‌عنوان ارزیابی تابع‌های ریاضی تمرکز دارد و از تغییر state و دادهٔ mutable پرهیز می‌کند. تابع‌ها شهروند درجه‌یک هستند، یعنی می‌توانند به‌عنوان آرگومان پاس شوند و به‌عنوان مقدار برگردند. زبان‌هایی مثل Haskell، Lisp و Erlang به پشتیبانی از functional programming معروف‌اند.

- ● **Imperative Programming:** در این paradigm، تمرکز روی مشخص کردن دنبالهٔ دستورهایی است که state یک برنامه را تغییر می‌دهند. هم procedural و هم شی‌گرا را در بر می‌گیرد. زبان‌هایی مثل C و Java (وقتی به سبک imperative استفاده می‌شوند) در این دسته‌اند.

- **Declarative Programming:** این paradigm بر بیان رفتار مطلوب بدون مشخص کردن صریح مراحل رسیدن به آن تأکید دارد. SQL مثلاً یک زبان declarative برای query زدن به پایگاه‌های داده است. زبان‌های markup مثل HTML هم declarative هستند.

- **Logic Programming:** در logic programming مجموعه‌ای از factها و ruleها را تعریف می‌کنیم و سپس queryهایی به یک سیستم می‌دهیم تا factها یا رابطه‌های جدید را استنتاج کند. Prolog یک زبان محبوب برای logic programming است.

- **Event-Driven Programming:** در این paradigm، برنامه‌ها طوری طراحی می‌شوند که به رویدادها پاسخ دهند، مثل ورودی کاربر یا رویدادهای سیستمی. در رابط‌های کاربری گرافیکی و سیستم‌های real-time رایج است. زبان‌هایی مثل JavaScript (در توسعهٔ وب) به‌شدت از event-driven programming استفاده می‌کنند.

- **Concurrent Programming:** این paradigm شامل مدیریت هم‌زمان چند task یا process است و به برنامه‌ها اجازه می‌دهد پردازنده‌های multi-core را به‌طور کارآمد استفاده کنند و taskها را موازی انجام دهند. زبان‌هایی مثل Go و Erlang برای آسان‌تر کردن concurrent programming طراحی شده‌اند.

- **Parallel Programming:** شبیه concurrent programming، parallel programming روی تقسیم یک مسئله به taskهای کوچک‌تر تمرکز دارد که می‌توانند هم‌زمان روی چند پردازنده یا core اجرا شوند. High-performance computing اغلب شامل parallel programming است.

- **Aspect-Oriented Programming (AOP):** AOP OOP را با اجازه دادن به developerها برای ماژول‌کردن دغدغه‌های cross-cutting، مثل logging یا security، در واحدهای جداگانه به نام «aspect» تکمیل می‌کند. این به جداسازی بهتر مسائل کمک می‌کند.

- **Dataflow Programming:** در این paradigm، محاسبه به‌شکل یک گراف جهت‌دار مدل می‌شود، که در آن nodeها واحدهای پردازش و edgeها وابستگی‌های داده را بازنمایی می‌کنند. جریان داده در گراف، اجرای برنامه را تعیین می‌کند.

- **Reactive Programming:** reactive programming بر مدیریت و واکنش به جریان‌های دادهٔ ناهمگام و رویدادها تمرکز دارد. به‌ویژه در سناریوهایی مفید است که دادهٔ real-time دارند، مثل رابط‌های کاربری و applicationهای stream داده.

#### اصل طراحی نرم‌افزار:

**SOLID Principles:** SOLID مخفف Single Responsibility، Open-Closed، Liskov Substitution، Interface Segregation و Dependency Inversion است. این اصول با تمرکز بر جداسازی مسائل، modularity و اجزای با coupling شل، هدفشان این است که طراحی نرم‌افزار مقاوم‌تر، مقیاس‌پذیرتر و قابل‌نگهداری‌تر شود.

**KISS Principle:** KISS مخفف <mark>Keep It Simple, Stupid</mark> است. بر اهمیت <mark>سادگی در طراحی نرم‌افزار</mark> تأکید دارد، که به نگهداشت، debug و تست آسان‌تر منجر می‌شود.

**DRY Principle:** DRY مخفف <mark>Don't Repeat Yourself</mark> است. developerهای نرم‌افزار را تشویق می‌کند از تکرار کد پرهیز کنند که می‌تواند به ناسازگاری و مسائل نگهداشت منجر شود.

**YAGNI Principle:** YAGNI مخفف <mark>You Ain't Gonna Need It</mark> است. به developerها توصیه می‌کند <mark>از افزودن قابلیت‌ها یا کارکردهای بی‌نیاز</mark> به طراحی نرم‌افزار پرهیز کنند، چون می‌توانند codebase را پیچیده‌تر و هزینهٔ نگهداشت را بالا ببرند.

- **Object Oriented Programming** — OOP یکی از محبوب‌ترین و پرکاربردترین paradigmها در توسعهٔ نرم‌افزار است. برنامه‌نویسی شی‌گرا چندین مزیت نسبت به برنامه‌نویسی procedural دارد: ● OOP سریع‌تر و آسان‌تر برای اجرا است ● OOP ساختار روشنی برای برنامه‌ها فراهم می‌کند
- ● OOP کمک می‌کند کد C# **DRY** «Don't Repeat Yourself» بماند، و کد را برای نگهداشت، تغییر و debug آسان‌تر می‌کند
- ● OOP امکان ساختن applicationهای کاملاً قابل استفادهٔ مجدد با کد کمتر و زمان توسعهٔ کوتاه‌تر را ممکن می‌کند

<!-- Start of picture text -->
Coding — Code — Iterative — Agile — Design — API
<!-- End of picture text -->

OOP

Object-Oriented Programming (OOP) رویکردی برای طراحی و ساخت applicationهایی که: انعطاف‌پذیر، طبیعی، خوب‌ساخته، قابل تست — با تمرکز بر objectهایی که به‌تمیزی با یکدیگر تعامل می‌کنند. شناسایی کلاس‌ها، جداسازی مسئولیت‌ها، برقراری رابطه‌ها، بهره‌گیری از reuse.

<!-- Start of picture text -->
Objects — Methods & Encapsulation — Attributes — Delegates — Getters — Access Modifiers — Constructors & Destructors — Static Classes & Static Methods — Abstraction, Interfaces & Mixins — Polymorphism — Association, Aggregation & Composition
<!-- End of picture text -->

مفاهیم OOP

#### چطور applicationهای OOP را توسعه دهیم؟

■ روش اول: شنیدن از دامین — شناسایی اسامی مفاهیم دنیای واقعی که معمولاً دامین به ما می‌گوید، از آن مطلع می‌شویم.
■ روش دوم: brainstorming داستان پروژه

● می‌خواهیم برنامه‌ای برای رستوران بنویسیم، یا برای آموزشگاه یا برای داروخانه یا برای سیستم ورود و خروج.
● حال موجودیت‌هام رو درآوردم؛ وقت این است که **خصوصیت‌های (Property)** این‌ها را در بیاورم.
  - ○ هر سیستم عملیاتی خصوصیت خاص خود را دارد
  - ○ در بین موجودیت‌ها دنبال چیزی باشید که خصوصیتتون را منحصر به فرد کند، مثل شمارهٔ ملی برای افراد
  - ● رابطهٔ بین موجودیت‌ها
  - ● گاهی اوقات یک روند خودش یک موجودیت است (مثل موجودیت ترم در سیستم آموزشی). این نوع موجودیت‌ها در تحلیل به وجود می‌آیند.

#### تعریف اعضای مناسب

Customer: Name · Email address · Home address · Work address · Validate() · Retrieve() · Save()
Product: Product name · Description · Current price · Validate() · Retrieve() · Save()
Order: Order date · Shipping address · Order items · Validate() · Retrieve() · Save()
OrderItem: Product · Quantity · Validate() · Retrieve() · Save()

#### Entity

موجودیت هر آن چیزی است که در یک سیستم عملیاتی به صورت مستقل وجود دارد و با ارزش است.

#### Class

# Class و Object

Class یک قالب (template) برای objectهاست، و یک object یک نمونه (instance) از یک class است.

Object / شی / instance / نمونه

یک object یک instance از یک class است. به بیان دیگر، یک object یک implementation از یک class است!

###### برو به «2.GetStartWithOop»

<!-- Start of picture text -->
Person (class) — Name, Age, Occupation, Gender — Walk(), Eat(), Work(), Sleep() — Jack, Carl, Kate
<!-- End of picture text -->

<!-- Start of picture text -->
Object — Mem — Class
<!-- End of picture text -->

    var customer = new Customer();
    customer.FirstName = "Frodo";
    customer.Validate();

    public class Customer
    {
        public int CustomerId { get; set; }
        public string EmailAddress { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public bool Validate() { ... }
    }

<!-- Start of picture text -->
Objects Are Reference Types
<!-- End of picture text -->

<!-- Start of picture text -->
int i1; var c1 = new Customer();
i1 = 5; c1.FirstName = "Bilbo";
int i2 = i1; var c2 = c1;
i2 = 2; c2.FirstName = "Frodo";
What is i1? What is c1.FirstName?
<!-- End of picture text -->

<!-- Start of picture text -->
i1 = 0 — Frodo
<!-- End of picture text -->

<!-- Start of picture text -->
Many — One (and only one) — Zero or one — One or many — Zero or many
<!-- End of picture text -->

ارتباط بین موجودیت‌ها

OOP

# OOP

یک object در دنیای واقعی یک **چیز** است، مثل یک ماشین یا یک شخص، در حالی که یک object در برنامه‌نویسی اغلب چیزی در دنیای واقعی را بازنمایی می‌کند، مثل یک محصول یا حساب بانکی، اما می‌تواند چیزی انتزاعی‌تر هم باشد.

مفاهیم OOP:

- Encapsulation (کپسوله‌سازی)
- ● Composition
- ● Aggregation
- Inheritance (وراثت)
- ● Abstraction (انتزاع)
- ● Polymorphism (چندریختی)

# Abstraction

- این در برنامه‌نویسی، ما از این روش برای مرتب کردن و سازمان‌دهی فکرها و طراحی سیستم استفاده می‌کنیم. است (OOP) یکی از پایه‌های اصلی برنامه‌نویسی شی‌گرا.

**مثال:**

● «حیوان» یک مفهوم انتزاعی است. ● «حیوان» به‌تنهایی یک موجود مشخص نیست، چون خود «حیوان» نمونه‌های واقعی (object) هستند — مثل «گربه» یا «سگ».

Abstraction-Part01

اگر من بگویم «شخص»، شما می‌دانید منظور من چیست — من مشخص نکردم که به چه کسی فکر می‌کردم. حتی شخص را توصیف نکردم، زن یا مرد، بلند یا کوتاه. شاید شخصی را به طور خاص تصور کرده باشید، همچنین ولی لازم نیست که من شخصی که شما تصور کردید رو بشناسم، چون شما مفهوم «شخص» رو می‌دونید. به اندازه کافی افراد واقعی رو می‌شناسید و با اون‌ها برخورد داشتید تا مفهوم انتزاعی «شخص» رو درک کنید.

با استفاده از انتزاع به این معنی است که ما به جای یک مثال خاص روی ویژگی‌های اساسی چیزها تمرکز می‌کنیم. انتزاع، ما به طور خودکار آنچه را بی‌اهمیت یا بی‌ربط است رو رها می‌کنیم. الگوی ذهنی شما از یک شخص ممکن است دارای نام، جنسیت و قد باشد، اما احتمالاً شامل عطر و مزه و تزیینات نمی‌شه. این‌ها چیزهایی هستند که اگر من توصیف یک کلوچه رو کرده بودم، منطقی بود، اما این ویژگی‌ها مربوط به یک شخص نیست.

انتزاع به معنای ایده یا مفهوم شخص کاملاً جدا از هر نمونه خاصی ست — این کاریه که همیشه در گفتگوها انجام می‌دیم، و این در قلب برنامه‌نویسی شی‌گراست، چونکه این همون کاریه که ما هنگام ساختن کلاس انجام می‌دیم: من برای هر شخصی که باید تو برنامه تعریفش کنم یک کلاس جداگانه ایجاد نمی‌کنم.

# Abstraction-Part02

دربارهٔ گرفتن ایدهٔ اصلی یک object و نادیده گرفتن جزئیات یا مشخصات است.

C# کلیدواژهٔ abstract را دارد که این مفهوم را رسمیت می‌بخشد. اگر کلاسی صریحاً abstract نباشد، می‌توان آن را concrete توصیف کرد.

کلاس‌های پایه یا superclassها اغلب abstract هستند؛ مثلاً superclass `Stream` abstract است، و زیرکلاس‌هایش، مثل `FileStream` و `MemoryStream`، concrete هستند.

فقط کلاس‌های concrete می‌توانند برای ساختن object استفاده شوند؛ کلاس‌های abstract فقط می‌توانند پایهٔ کلاس‌های دیگر باشند، چون بخشی از پیاده‌سازی را ندارند.

Abstraction یک تعادل دشوار است. اگر یک کلاس را abstractتر کنی، کلاس‌های بیشتری می‌توانند از آن ارث ببرند، اما در همان زمان کارکرد کمتری برای به اشتراک گذاشتن هست.

# Encapsulation-Part01

**Encapsulation یعنی پنهان کردن یا پوشاندن! در C#، encapsulation با access modifierها به دست می‌آید!**

ایدهٔ کپسوله‌سازی (Encapsulation) در مورد محتوای یک شی (Object) است. نه تنها برای نگه داشتن آن‌ها، بلکه برای محافظت از آن‌ها. ما خصوصیات (attributes) یا داده‌های (data) یک شی را با متدهایی که روی آن داده‌ها کار می‌کنند، در همان واحد یا کلاس جمع (bundle) می‌کنیم.

در اینجا مثال ظرفی از شکلات صدق می‌کند. چنانچه همه خود بتوانند این دسترسی را داشته باشند چه اتفاقی خواهد افتاد؟

Encapsulation-Part02 — به نقل از مرجع: Encapsulation ترکیب داده و عمل‌هایی است که به یک object مربوط‌اند. مثلاً یک نوع BankAccount ممکن است داده‌هایی مثل Balance و AccountName داشته باشد، و همچنین عمل‌هایی مثل Deposit و Withdraw. هنگام encapsulation، اغلب می‌خواهید کنترل کنید چه چیزی می‌تواند به آن عمل‌ها و داده دسترسی داشته باشد؛ مثلاً محدود کردن نحوهٔ دسترسی یا تغییر state درونی یک object از بیرون.

# Composition

به نقل از مرجع: دربارهٔ این است که یک object از چه ساخته شده. مثلاً یک Car از قطعات مختلف ساخته شده، مثل چهار object از نوع Wheel، چند object از نوع Seat، و یک Engine.

# Aggregation

به نقل از مرجع: دربارهٔ این است که یک object از چه ساخته شده. مثلاً یک Car از قطعات مختلف ساخته شده، مثل چهار object از نوع Wheel، چند object از نوع Seat، و یک Engine.

# Inheritance

به نقل از مرجع: Inheritance دربارهٔ استفادهٔ مجدد از کد با مشتق‌شدن یک subclass از یک base یا superclass است. همهٔ کارکرد کلاس پایه توسط کلاس مشتق ارث برده می‌شود و در آن در دسترس می‌شود. مثلاً کلاس پایه یا super `Exception` اعضایی دارد که در همهٔ exceptionها یکسان پیاده‌سازی شده‌اند، و کلاس sub یا derived `SqlException` آن اعضا را ارث می‌برد و اعضای اضافه‌ای دارد که فقط وقتی یک exception پایگاه دادهٔ SQL رخ می‌دهد مرتبط‌اند، مثل یک property برای اتصال پایگاه داده.

# Polymorphism

###### **واژهٔ polymorph به معنای many forms (چند شکل) است.**

به نقل از مرجع: دربارهٔ این است که به کلاس مشتق اجازه دهیم یک عمل ارث‌برده را override کند تا رفتار سفارشی ارائه دهد.

در C# دو نوع polymorphism وجود دارد:

- static polymorphism: در زمان compile مشخص می‌شود
  - Method overloading
  - Operator overloading
- dynamic polymorphism: در زمان اجرا مشخص می‌شود
  - استفاده از کلاس abstract

# اعضای کلاس:

- Fields: برای نگه‌داری داده استفاده می‌شوند.
  - **Constant**: داده هرگز تغییر نمی‌کند.
  - **Read-only:** داده پس از ساختن کلاس نمی‌تواند تغییر کند.
  - **Event:** داده به یک یا چند متد ارجاع می‌دهد که می‌خواهید وقتی *چیزی رخ می‌دهد* اجرا شوند، مثل کلیک روی یک دکمه یا پاسخ به درخواست از کد دیگر.
- Methods: برای اجرای دستورها استفاده می‌شوند.
  - **Constructor:** داده به یک یا چند متد ارجاع می‌دهد که می‌خواهید وقتی *چیزی رخ می‌دهد* اجرا شوند، مثل کلیک روی یک دکمه یا پاسخ به درخواست از کد دیگر.
  - **Property:** دستورها وقتی داده را می‌گیرید یا می‌گذارید اجرا می‌شوند. داده معمولاً در یک field ذخیره می‌شود، اما می‌تواند بیرونی یا در زمان اجرا محاسبه‌شده باشد. Propertyها راه ترجیحی encapsulation fieldها هستند، مگر اینکه آدرس حافظهٔ field باید expose شود.
  - **Indexer:** دستورها وقتی با syntax «آرایه‌ای» `[]` داده را می‌گیرید یا می‌گذارید اجرا می‌شوند.
  - **Operator:** دستورها وقتی از اپراتوری مثل `+` و `/` روی عملوندهای نوع شما استفاده می‌کنید اجرا می‌شوند.

# Property

یک property به‌سادگی یک متد (یا جفتی از متدها) است که وقتی می‌خواهید مقداری را بگیرید یا بگذارید، مثل یک field عمل می‌کند و به نظر می‌رسد — و این‌طور syntax را ساده می‌کند.

#### Interface

###### **Interfaceها بیشتر شبیه یک راهنما (guideline) برای کلاس‌هایی هستند که آن را پیاده‌سازی می‌کنند.**

###### **ویژگی‌های اصلی interfaceها در C# به این شرح است:**

- **Interfaceها نمی‌توانند بدنهٔ متد داشته باشند؛ فقط می‌توانند امضای متد را داشته باشند.**
- ● **Interfaceها می‌توانند متد، property، event و indexer داشته باشند.**
- **یک interface نمی‌تواند sample شود، پس هیچ objectی از یک interface نمی‌توان ساخت.**
- ● **یک کلاس می‌تواند چندین interface را extend کند.**

Required Property — C# 11 modifier `required` را معرفی می‌کند. اگر آن را روی یک property یا field استفاده کنید، کامپایلر تضمین می‌کند که هنگام ساختن نمونه، آن property یا field را مقدار بدهید. نیازمند هدف‌گیری .NET 7 یا بالاتر است.

نکته: توجه کن که هر سه property رشته‌ای nullable هستند. required بودن یک property یا field یعنی نمی‌تواند null باشد نیست. فقط یعنی باید صریحاً به null مقدار داده شود.

#### accessor `init`

accessor `init` در C# 9.0 به propertyها اجازه می‌دهد فقط در زمان initialization شیء مقدار بگیرند، و با جلوگیری از تغییر پس از ساخت شیء، immutability را تقویت می‌کند. راهی فشرده‌تر برای ساختن objectهای immutable ارائه می‌دهد.

<!-- Start of picture text -->
یک مسئولیت = ساده‌سازی، حداکثر انسجام، بهبود testability — جداسازی مسئولیت‌ها
Customer: Name, Email address, Home address, Work address, Validate() — CustomerRepository: Retrieve(), Save()
Product: Product name, Description, Current price, Validate() — ProductRepository: Retrieve(), Save()
Order: Order date, Shipping address, Order items, Validate() — OrderRepository: Retrieve(), Save()
OrderItem: Product, Quantity, Purchase price, Validate() — Address: Street line 1 + 2, City, Postal Code, Country
<!-- End of picture text -->

Single Responsibilities

<!-- Start of picture text -->
ProductRepository — OrderRepository — CustomerRepository — Product — Order — Customer — OrderItem — Address — AddressRepository
<!-- End of picture text -->

رابطه‌ها در OOP

انواع رابطه‌ها (همکاری objectها)

# نمونهٔ رابطهٔ OOP

۱. یک Customer (is a) نوعی از User است. → (User والد Customer است) → Inheritance
۲. Order (has a) item. → در سناریوی شما، می‌توان استدلال کرد که Order Itemها بخشی از یک Order هستند. → Composition (دلالت بر رابطهٔ مالکیت قوی دارد که در آن یک entity بخشی از دیگری است.)
۳. Order item (has a) Product. → رابطهٔ Aggregation.

## Collaboration یا Association → (uses a)

رابطهٔ association را رابطهٔ «uses a» می‌نامند، که در آن یک کلاس از کلاس دیگری برای انجام یک کار مشخص استفاده می‌کند. رابطه‌ای است بین دو object. به بیان دیگر، association بین چند object را تعریف می‌کند. می‌توان آن را collaboration یا delegation هم دید.

# Access Modifier در C#

Access Modifierها کلیدواژه‌هایی در C# هستند که برای محدود کردن availability به object، متد، کلاس و اعضایش درون برنامه یا application استفاده می‌شوند.

از access specifierها می‌توانیم scope عضو کلاس را کنترل کنیم که برای امنیت applicationها به کار می‌روند.

Access modifierها در C#:

۱. Public
۲. Private
۳. Protected
۴. Internal
۵. Protected internal

**Private و protected** یعنی در دسترس این کلاس یا کلاس‌های مشتق هستند. در سطح Namespace کلاسی برای مشتق‌شدن نیست پس بی‌فایده است.

در سطح Namespace فقط می‌توانید از public یا internal استفاده کنید.

## Public

Public پرکاربردترین access specifier در C# است. از هر جا قابل دسترسی است، یعنی محدودیتی در دسترسی نیست. scope دسترسی هم درون کلاس و هم بیرون است. نوع یا عضو توسط هر کد دیگری در همان assembly <u>یا assembly دیگری که</u> به آن ارجاع می‌دهد قابل دسترسی است.

###### نکات کلیدی:

- درون کلاسی که در آن اعلام شده‌اند.
- درون کلاس‌های مشتق آن کلاس موجود در همان assembly.
- ○ بیرون کلاس در همان assembly.
- درون کلاس‌های مشتق آن کلاس موجود بیرون assembly.
- ○ بیرون کلاس بیرون assembly.

Private — scope دسترسی فقط به کلاس‌ها یا structهایی محدود است که در آن اعلام شده‌اند. اعضای private نمی‌توانند از بیرون کلاس دسترسی داشته باشند و کم‌سخاوت‌ترین سطح دسترسی است. نکات کلیدی: ● <mark>_</mark> فقط درون کلاسی که در آن اعلام شده‌اند.

# Access Modifiers — نکته:

- Namespace access modifier ندارد.
- پیش‌فرض access modifier برای class، struct، Interface، Enum، Delegate برابر **Internal** است.
- پیش‌فرض access modifier برای اعضای class و struct برابر **private** است.
- هیچ access modifierی روی اعضای interface اعمال نمی‌شود و اعضای interface همیشه public هستند.
- اعضای Enum همیشه public هستند و هیچ access modifierی اعمال نمی‌شود.

Protected — scope دسترسی به کلاس یا struct و کلاس مشتق از این کلاس محدود است. نکات کلیدی: ۱. درون کلاسی که در آن اعلام شده‌اند. ۲. درون کلاس‌های مشتق آن کلاس موجود در همان assembly. ۳. <mark>_</mark> درون کلاس‌های مشتق آن کلاس موجود بیرون assembly.

Protected Internal — Protected internal همان سطوح دسترسی هر دو protected و internal را دارد. در هر جای همان assembly و در همان کلاس و همچنین کلاس‌های ارث‌برده از همان کلاس قابل دسترسی است. نکات کلیدی: ۱. درون کلاسی که در آن اعلام شده‌اند. ۲. درون کلاس‌های مشتق آن کلاس موجود در همان assembly. ۳. بیرون کلاس در همان assembly. ۴. <mark>_</mark> درون کلاس‌های مشتق آن کلاس موجود بیرون assembly.

# Method Overload

در صورتی که چند متد هم‌نام اما با پارامترهای مختلف در یک کلاس قرار بگیرد، به اصطلاح گفته می‌شود که متدها با هم Overload شده‌اند.

از جمله کاربردهای متدهای Overload ارائه یک متد در حالت‌های مختلف است تا استفاده از آن راحت‌تر باشد.
● لزومی ندارد نوع و سطح دسترسی متدها در Overloading یکسان باشند.

**_Method Overloading_** راه رایج پیاده‌سازی polymorphism است. **چرا به Method Overloading نیاز داریم؟** برای انجام همان نوع عمل به روش‌های مختلف، یعنی برای ورودی‌های مختلف.

#### Static

بنا به محیطی که استفاده می‌شود معنای خود را دارد.

استفاده از «static» عموماً به ساختن عناصری مربوط می‌شود که بین همهٔ نمونه‌های یک کلاس مشترک‌اند یا بدون ساختن نمونه‌ای از کلاس قابل دسترسی‌اند. برای ساختن utility classها، نگه‌داشتن دادهٔ global، یا تعریف constantها به کار می‌رود.

- Static Classes and Members
  - Static class
  - Static Member
- Static Constructors
- Static Methods
- Static Properties
- Static Variables

#### Constructor

● متدی هم‌نام کلاس است. ● نوع خروجی ندارد. ● وظیفهٔ آن مقداردهی اولیه به خصوصیات کلاس است. ● هنگام تعریف شی از کلاس به صورت خودبه‌خود فراخوانی می‌شود. ● می‌توان از آن با امضاهای متفاوت داشت. ● فراخوانی یک متد سازنده از طریق یک متد سازندهٔ دیگر.

تفاوت `finalize` و `dispose` در C# چیست؟ `Dispose` متدی از interface `IDisposable` است که برای آزادسازی resourceهای unmanaged به‌صورت دستی و قطعی استفاده می‌شود. `Finalize` (یا یک destructor) توسط garbage collector برای آزادسازی resourceهای unmanaged هنگام جمع‌آوری object استفاده می‌شود. `Dispose` باید برای مدیریت resource صریح استفاده شود، در حالی که `Finalize` یک تور اطمینان است.

- انواع مختلف constructor
  ۱. <mark>Default constructor</mark>: constructor بدون پارامتری که **به‌طور خودکار** توسط کامپایلر فراهم می‌شود اگر هیچ constructor دیگری تعریف نشده باشد. همهٔ fieldها را به مقادیر پیش‌فرضشان (0، null، false) مقداردهی می‌کند.
  ۲. <mark>Parameterized constructor</mark>: constructorی که یک یا چند پارامتر می‌گیرد. برای مقداردهی object با مقادیر داده‌شده توسط caller استفاده می‌شود.
  ۳. <mark>Copy constructor</mark>: constructorی که با کپی کردن مقادیر از یک object موجود، object جدیدی می‌سازد. برای ساختن object جدیدی که با یک object موجود یکسان است استفاده می‌شود.
  ۴. <mark>Static constructor</mark>: constructor ویژه‌ای که فقط یک بار، وقتی کلاس در حافظه بارگذاری می‌شود، فراخوانی می‌شود. برای مقداردهی fieldهای static کلاس استفاده می‌شود.

# Static Constructor

۱. مقداردهی fieldهای static
۲. وقتی به منطقی نیاز دارید که فقط یک بار به ازای هر نوع اجرا شود
۳. برای تحمیل مقداردهی پیش از نخستین استفاده

- Static constructorها پیش از این‌ها اجرا می‌شوند:
  - نخستین دسترسی به هر عضو static
  - نخستین ساختن instance
  - نخستین استفاده از نوع در reflection

# Propertyها

- Read-Write Property
- Read-Only Property
- Static Property
- Indexer Property

- باید آرایه داشته باشید

Syntax:

- //Define the Properties Accessors
- <mark>Public &lt;type&gt; &lt;Property Name&gt;</mark>
- {
- <mark>Get</mark>
- {
- <mark>Return</mark>
- &lt;var&gt;;
- <mark>}</mark>
- Set
- <mark>{</mark>
- If(Is Valid(Value))
- <mark>&lt;var&gt; = Value;</mark>
- }
- }

# expression-bodied members

expression-bodied memberها وقتی پیاده‌سازی یک عبارت واحد است، syntax فشرده‌ای برای متدها، propertyها و اعضای دیگر فراهم می‌کنند. کد را ساده و خوانایی را بهتر می‌کنند.

# Const

مقادیر تغییرناپذیری که در زمان compile معلوم‌اند و در طول عمر برنامه تغییر نمی‌کنند. `const double pi = 3.14159;`

- نمی‌توانید برای پارامترها از constant استفاده کنید.
- نمی‌توانید برای مقدار برگشتی از constant استفاده کنید.
- نمی‌تواند به یک object ارجاع دهد.
- برای constant کردن یک Field: باید نام کلاس را بنویسید.

`WriteLine($"{bob.Name} is a {Person.Species}");`

تفاوت `const` و `readonly` در C# چیست، و چه وقت از کدام استفاده می‌کنید؟

`const` یک ثابت زمان compile است، یعنی مقدارش ثابت و در **زمان compile** معلوم است و نمی‌تواند تغییر کند. باید **در زمان اعلان مقداردهی شود**. از طرف دیگر، `readonly` یک **ثابت زمان اجرا** است که می‌تواند در زمان اعلان یا درون یک constructor مقدار بگیرد.

`readonly` اجازه می‌دهد مقادیر را به‌صورت پویا در هنگام ساختن object مقداردهی کنید اما پس از آن از تغییر جلوگیری می‌کند.
