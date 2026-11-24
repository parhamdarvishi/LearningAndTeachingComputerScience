



CSharp Pro (Let's go, but not by "go", by C#) 





**Parham Darvishi Linkedin:** <u>https://www.linkedin.com/in/parham-darvishi-26b6b8161/</u> **Github:** <u>https://github.com/parhamdarvishi</u> **Phone Number:** +989129564205 **Email:** <u>darvishiparham14@gmail.com</u> **Telegram Channel:** <u>codemasters</u> ~~<mark>pS</mark>~~ Plus 

# Windows applications 

ایجاد واسط گرافیکی ● آشنایی با فرم ● آشنایی با انواع کنترلرها کنترلرهای ساده ● ● کنترلرهای گروه بندی ● کنترلرها گسترش دهنده منوها و نوار ابزارها ● 

آشنایی با اجزای فرم 

● کالس فرم ● فرم Designer کالس ● Resource آشنایی با 

# Windows Application 

نمایش فرم 

Show متد ● ShowDialog متد ● : ● رویدادهای مهم 

- Load 

- ● Activated 

- ● Disactivated 

- FromClosing 

- KeDown 

- KeyUp 

- KeyPress 

- MouseEvent 

Value Type & Reference Type Check Dotnet Fundamental Presentation 



# Programming Paradigms(الگوها) 

These paradigms provide different approaches to structuring and designing programs, each with its own strengths and weaknesses depending on the problem domain and requirements. 

- **Procedural Programming:** In this paradigm, programs are organized around functions or procedures that perform operations on data. It's based on the concept of procedure calls, where functions are defined to perform specific tasks. C and Pascal are examples of languages that support procedural programming. 

- **Functional Programming:** This paradigm focuses on treating computation as the evaluation of mathematical functions and avoids changing state and mutable data. Functions are first-class citizens, meaning they can be passed as arguments and returned as values. Languages like Haskell, Lisp, and Erlang are known for supporting functional programming. 

- ● **Imperative Programming:** In this paradigm, the focus is on specifying the sequence of statements that change a program's state. It encompasses both procedural and object-oriented programming. Languages like C and Java (when used in an imperative style) fall into this category. 

- **Declarative Programming:** This paradigm emphasizes expressing the desired behavior without explicitly specifying the steps to achieve it. SQL, for example, is a declarative language used to query databases. Markup languages like HTML are also declarative. 

- **Logic Programming:** Logic programming involves defining a set of facts and rules, and then posing queries to a system to infer new facts or relationships. Prolog is a popular language for logic programming. 

- **Event-Driven Programming:** In this paradigm, programs are designed to respond to events, such as user input or system events. It's common in graphical user interfaces and real-time systems. Languages like JavaScript (in web development) heavily use event-driven programming. 

- **Concurrent Programming:** This paradigm involves handling multiple tasks or processes concurrently, allowing programs to efficiently utilize multi-core processors and handle tasks in parallel. Languages like Go and Erlang are designed to make concurrent programming easier. 

- **Parallel Programming:** Similar to concurrent programming, parallel programming focuses on dividing a problem into smaller tasks that can be executed simultaneously on multiple processors or cores. Highperformance computing often involves parallel programming. 

- **Aspect-Oriented Programming (AOP):** AOP complements OOP by allowing developers to modularize cross-cutting concerns, like logging or security, into separate units called "aspects." This helps in achieving better separation of concerns. 

- **Dataflow Programming:** In this paradigm, computation is modeled as a directed graph, where nodes represent processing units and edges represent data dependencies. The flow of data through the graph dictates the program's execution. 

- **Reactive Programming:** Reactive programming focuses on managing and reacting to asynchronous data streams and events. It's particularly useful in scenarios involving real-time data, such as user interfaces and streaming data applications. 

#### Software Design Principle: 

**SOLID Principles:** SOLID stands for Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion. These principles aim to make software designs more robust, scalable, and maintainable by focusing on separation of concerns, modularity, and loosely coupled components. 

**KISS Principle:** KISS stands for <mark>Keep It Simple, Stupid</mark> . It emphasizes the importance of <mark>simplicity in software design</mark> , which leads to easier maintenance, debugging, and testing. 

**DRY Principle:** DRY stands for <mark>Don't Repeat Yourself</mark> . It encourages software developers to avoid duplication of code, which can lead to inconsistencies and maintenance issues. 

**YAGNI Principle:** YAGNI stands for <mark>You Ain't Gonna Need It.</mark> It advises developers to <mark>avoid adding unnecessary features or functionality</mark> to software designs, as they can complicate the codebase and increase maintenance costs. 

- Object Oriented Programming OOP is one of the most popular and widely used paradigms in software development. Object-oriented programming has several advantages over procedural programming: ● OOP is faster and easier to execute ● OOP provides a clear structure for the programs 

- ● OOP helps to keep the C# code DRY "Don't Repeat Yourself", and makes the code easier to maintain, modify and debug 

- ● OOP makes it possible to create full reusable applications with less code and shorter 

- <mark>_</mark> development time 



<!-- Start of picture text -->
a Coding<br>© Code<br>aes &© ® Iterative<br>f Agile<br>Design @ SY<br>meen API<br><!-- End of picture text -->

OOP 

Object-Oriented Programming (OOP) An approach to ee designing and building Identifying applications that are: classes *Flexible «Natural : +Well-crafted Separating by focusing*Testable on objects responsibilitiesihilitiihiliti that interact cleanly with oneanotner Establishing 

: Separating responsibilitiesihilitiihiliti Establishing relationships Leveraging reuse 



<!-- Start of picture text -->
Objects<br>Methods<br>& Encapsulation<br>Attributes<br>Delegates OOP Getters<br>Soin<br>CONCEPTS &<br>Access<br>Modifiers<br>Constructors Abstraction,<br>& Interfaces<br>Destructors & Mixins<br>Static Classes<br>& Polymorphism<br>Static Methods<br>Association,<br>Aggregation<br>& Composition<br><!-- End of picture text -->

OOP Concepts 

#### How to develop OOP applications? 



شنیدن(.که دامین به ما میگوید از آن مطلع میشویم اسامی شناسایی مفاهیم دنیای واقعی که معموال از :روش اول ■ )داستان پروژه brainstorming :روش دوم ■ 

● میخوایم برنامه ای برای رستوران بنویسیم، یا برای آموزشگاه یا برای داروخانه یا برای سیستم ورود و خروج .هر موجودیت رو در بیارم )Property( ل من موجودیت هام رو درآوردم وقت این است مه خصوصیت هایح **ا** ● .هر سیستم عملیاتی خصوصیت خاص خود را دارد ○ .در بین موجودیت ها دنبال یه چیزی باشید که خصوصیتتون را منحصر به فرد کند مثل شماره ملی برای افراد ○ رابطه بین موجودیتها ● این نوع موجودیتها به صورت تحلیل در(مثل موجودیت ترم در سیستم آموزشی .گاهی اوقات یک روند را خودش یک موجودیت میگیریم ● )میارد 



#### Define Appropriate Members 

«Name Email address 

- *Home address *Work address 

- *Validate() 

- *Retrieve() 

¢Save() 

Product name «Customer *Description Order date 

- ¢Current price 

   - *Shipping 

- *Validate() 

   - address 

- *Retrieve() 

   - *Order items 

- *Save() 

- °Validate() 

- *Retrieve() 

   - Product Quantity °Validate() *Retrieve() 

   - *Save() 

- ¢Save() 

#### Entity 

. موجودیت هر آن چیزی است که در یک سیستم عملیاتی به صورت مستقل وجود دارد و با ارزش است 

#### Class 

# Class & Object 

Class is a template for objects, and an object is an instance of a class. 

Object/ شی /instance/ نمونه 

An object is an instance of a class. In other words, an object is an implementation of a class! 

###### Go to “2.GetStartWithOop” 



<!-- Start of picture text -->
« Name<br>* Age =<br>:<br>, aa *e OccupationGender Human<br>/ ia<br>Person Be * Walk () a) O\ \ g<br>(class) Functionality ——» °* Eat( ) 7<br>e WorkSleep ()() Jack Carl Kate<br><!-- End of picture text -->



<!-- Start of picture text -->
Object °Mem Class<br><!-- End of picture text -->

var customer = new Customer(); customer.FirstName = "Frodo"; 

public class Customer ‘ public int CustomerId { get; set; } 

customer .Validate(); 

public string EmailAddress { get; set; } public string FirstName { get; set; } public string LastName { get; set; } public bool Validate(){ ... } } 



<!-- Start of picture text -->
Objects Are Reference Types<br><!-- End of picture text -->



<!-- Start of picture text -->
int i1; var cl = new Customer();<br>Ti. = .425 cl.FirstName = "Bilbo";<br>int i2 = i1; Var ‘C2 = ‘15<br>i2 = 2; c2.FirstName = "Frodo";<br>What is i1? What is cl.FirstName?<br><!-- End of picture text -->



<!-- Start of picture text -->
ta i Frodo<br><!-- End of picture text -->



<!-- Start of picture text -->
rr ae Many<br>—_—_— tH One (and only one)<br>— —O+ Zero or one<br>— One or many<br>———_———Oo< Zero or many<br><!-- End of picture text -->

ارتباط بین موجودیت‌ها 







OOP 

# OOP 

An object in the real world is a **thing** , such as a car or a person, whereas an object in programming often represents something in the real world, such as a product or bank account, but it can also be something more abstract. 



Concepts of OOP: 

- Encapsulation(کپسوله سازی) 

- ● Composition 

- ● Aggregation 

- Inheritance (وراثت) 

- ● Abstraction(انتزاع) 

- ● Polymorphism(چند ریختی) 

# Abstraction 

- . 

- این در برنامه‌نویسی، ما از این روش برای مرتب کردن و سازمان‌دهی فکرها و طراحی سیستم استفاده می‌کنیم .است (OOP) مفهوم یکی از پایه‌های اصلی برنامه‌نویسی شی‌گرا 

**:مثال** 

یک مفهوم انتزاعی است »حیوان« ● .به‌تنهایی یک موجود مشخص نیستWچون خود »حیوان« .هستند (object) نمونه‌های واقعی »گربه«  »یا سگ« اما ● 



Abstraction-Part01 . . " من من مشخص نکردم که به چه کسی فکر می کردم شما می دانید منظور من چیست "شخص اگر من بگویم . ،بZحتی شخص را توصیف نکردم، زن یا مرد، بلند یا کوتاه، شاید شخصی را به طور خاص تصور کرده باشیدخ . همچنین ولی الزم نیست که من شخصی که شما تصور کردید رو بشناسم چون شما مفهوم شخص رو می دونید . " " رو درک کنید شخص به اندازه کافی افراد واقعی رو می شناسید و با اون ها برخورد داشتید تا مفهوم انتزاعی . با استفاده از انتزاع به این معنی است که ما به جای یک مثال خاص روی ویژگیهای اساسی چیزها تمرکز می کنیم . الگوی ذهنی شما از یک شخص انتزاع، ما به طور خودکار آنچه را بی اهمیت یا بی ربط است رو رها می کنیم شامل عطر و مزه و تزیینات نمیشه، اینها چیزهایی هستند<sup>_</sup> لممکن است دارای نام، جنسیت و قد باشد، اما احتم **ا** . که اگر من توصیف یک کلوچه رو کرده بودم، منطقی بود، اما این ویژگی ها مربوط به یک شخص نیست . این کاریه که همیشه در گفتگوها انجام جدا از هر نمونه خاصی ست<sup>_</sup> انتزاع به معنای ایده یا مفهوم شخص کامال . میدیم، و این در قلب برنامه نویسی شی گراست چونکه این همون کاری که ما هنگام ساختن کالس انجام میدیم . <mark>_</mark> من برای هر شخصی که باید تو برنامه تعریفش کنم یک کالس جداگانه ایجاد نمیکنم 

# Abstraction-Part02 

is about capturing the core idea of an object and ignoring the details or specifics. 

C# has the abstract keyword that formalizes this concept. If a class is not explicitly abstract, then it can be described as being concrete. 

Base or superclasses are often abstract; for example, the superclass Stream is abstract, and its subclasses, like FileStream and MemoryStream, are concrete. 

Only concrete classes can be used to create objects; abstract classes can only be used as the base for other classes because they are missing some implementation. 

Abstraction is a tricky balance. If you make a class more abstract, more classes will be able to inherit from it, but at the same time, there will be less functionality to share. 

# Encapsulation-Part01 

**Encapsulation means hiding or covering! In C#, encapsulation is achieved by access modifiers!** 

نه تنها برای نگه داشتن آنها، بلکه .است (Object) در مورد محتوی یک شی (Encapsulation) ایده کپسوله سازی . برای محافظت از آنها یک شی را با متدهایی که بر روی آن داده ها در همان واحد یا کالس (data) یا داده های  (attributes) ما خصوصیات .می کنیم (bundle) کار می کنند، جمع 

. چنانچه همه خود بتوانند این دسترسی را داشته باشند چه اتفاقی در اینجا مثال ظرفی از شکالت صدق میکند خواهد افتاد؟ 

Encapsulation-Part02 By Reference: Encapsulation is the combination of the data and actions that are related to an object. For example, a BankAccount type might have data, such as Balance and AccountName, as well as actions, such as Deposit and Withdraw. When encapsulating, you often want to control what can access those actions and the data; for example, restricting how the internal state of an object can be accessed or modified from the outside. 



# Composition 

By Refrence : is about what an object is made of. For example, a Car is composed of different parts, such as four Wheel objects, several Seat objects, and an Engine. 



# Aggregation 

By Reference: is about what an object is made of. For example, a Car is composed of different parts, such as four Wheel objects, several Seat objects, and an Engine. 



# Inheritance 

By Reference: Inheritance is about reusing code by having a subclass derive from a base or superclass. All functionality in the base class is inherited by, and becomes available in, the derived class. For example, the base or super Exception class has some members that have the same im-plementation across all exceptions, and the sub or derived SqlException class inherits those members and has extra members only relevant to when a SQL database exception occurs, like a property for the database connection. 

# Polymorphism 

###### **The word polymorph means many forms.** 

By Reference: is about allowing a derived class to override an inherited action to provide custom behavior. 

In C#, there are two kind of polymorphism: 

- static polymorphism: determined at compilation time 

   - Method overloading 

   - Operator overloading 

- dynamic polymorphism: determined at runtime 

   - Use of the abstract class 

# Class Members: 

- Fields: are used to store data. 

   - **Constant** : The data never change. 

   - **Read-only:** The data can not change after the class is instantiated. 

   - **Event:** The data references one or more methods that you want to execute when some-thing happens, such as clicking on a button or responding to a request from some other code. 

- Methods: Are used to execute statements. 

   - **Constructor:** The data references one or more methods that you want to execute when some-thing happens, such as clicking on a button or responding to a request from some other code. 

   - **Property:** The statements execute when you get or set data. The data is commonly stored in a field, but could be stored externally or calculated at runtime. Properties are the preferred way to encapsulate fields unless the memory address of the field needs to be exposed. 

   - **Indexer:** The statements execute when you get or set data using “array” syntax [] 

   - **Operator:** The statements execute when you use an operator like + and / on operands 

   - ○ of your type. 

# Property 

A property is simply a method (or a pair of methods) that acts and looks like a field when you want to 

get or set a value, thereby simplifying the syntax. 



#### Interface 

###### **Interfaces are more like a guideline for classes that implement the interface.** 

###### **The main features of interfaces in C# are as follows:** 

- **Interfaces can't have a method body; they can only have the method signature.** 

- ● **Interfaces can have methods, properties, events, and indexes.** 

- **An interface can't be instantiated, so no object of an interface can be created.** 

- ● **One class can extend multiple interfaces.** 

Required Property C# 11 introduces the required modifier. If you use it on a property or field, the compiler will ensure 

that you set the property or field to a value when you instantiate it. It requires targeting .NET 7 or later 

Note:.Note that all three string properties are nullable. Setting a property or field to 

be required does not mean that it cannot be null. It just means that it must be explicitly set to null. 

#### ‘init‘ accessor 

The ‘init‘ accessor in C# 9.0 allows properties to be set only during object initialization, enhancing immutability by preventing changes after the object is constructed. It provides a more concise way to create immutable objects. 



<!-- Start of picture text -->
responsibilities = «Simplifies«Maximizes cohesionmaintenance<br>*Improves testability<br>Separating Responsibilities<br>== ic<br>*Name *Product name +Customer *Product<br>*Email address *Description *Order date *Quantity<br>*Home address *Current price *Shipping addr. *Purchase price<br>*Work address *ValidateQ) *Order items *Validate()<br>*Validate() *Validate()<br>Customer Product Order<br>Repository Repository Repository Street line 1+ 2<br>*Retrieve()*Save() *Retrieve()*Save() *Retrieve()*Save() Cit!ao*Postal CodeReais<br>Country<br><!-- End of picture text -->

Single Responsibilities 



<!-- Start of picture text -->
Product Order Customer<br>Repository Repository Repository<br>Product NN Order VEE<br>Order Item Address<br>Address<br>Repository<br><!-- End of picture text -->

Relation in OOP 



Type Of Relations (object collaboration) 

# OOP Relation Example 

1. A Customer (is a) type of User. -> (User is Parent if Customer) -> Inheritance 2. Order (has a) item.  -> In your scenario, it could be argued that Order Items are part of an Order. ->  Composition(implies a strong ownership relationship where one entity is part of another.) 

3. Order item (has a) Product. -> Aggregation relationship. 



## Collaboration or Association -> (uses a) 

An association relationship is called a “uses a” relationship, where one class uses another class to perform a specific action. It is a relationship between two objects. In other words, it defines the association between multiple objects. It can also be seen as collaboration or delegation. 



# C# Access Modifier 

Access Modifiers are keywords in C# which are used to restrict avaibility of object,method,class and its members into the program or in application. 

We can control the scope of the member object of a class using access specifiers which are used to  provide security of applications. 

Access modifiers in C#: 

1. Public 

2. Private 

3. Protected 

4. Internal 

5. Protected internal 

**Private and protected** means they will be accessible to this class or to the derived classes. In the Namespace level there is no class to derived from so it useless. 

You can use only public or internal in the Namespace level 

## Public 

Public is the most commonly used access specifier in C# . It can be access from anywhere, that means there is no restriction on accessibility. The scope of the accessibility is inside class as well as outside. The type or member can be accessed by any other code in the same assembly <u>or another assembly that</u> references it. 

###### Key Points: 

- within  the class in which they are declared. 

- within  the derived classes of that class available within the same assembly. 

- ○ Outside the class within the same assembly. 

- Within  the derived classes of that class available outside the assembly. 

- ○ Outside the class outside the assembly. 

Private The scope of the accessibility is limited only inside the classes or struct in which they are declared. The private members cannot be accessed outside the class and it is the least permissive access level. Key Points: ● <mark>_</mark> Only Within the class in which they are declared. 

# Access Modifiers Note: 

- Namespace will not have access modifier. 

- Default access modifier for class ,struct, Interface, Enum, Delegate is **Internal** . 

- Default access modifier for class and struct members is **private** . 

- No access modifier can be applied to interface members and always interface members are public. 

- Enum members are always public and no access modifier can be applied. 



Protected The scope of accessibility is limited within the class or struct and the class derived from this class. Key points: 1. within the class in which they are declared. 2. within  the derived classes of that class available within the same assembly. 3. <mark>_</mark> within  the derived classes of that class available outside the assembly. 

Protected Internal Protected internal is the same access levels of both protected and internal. It can access anywhere in the same assembly and in the same class also the classes inherited from the same class. Key Points: 1. Within the class in which they are declared. 2. Within the derived classes of that class available within the same assembly. 3. Outside the class within the same assembly. 4. <mark>_</mark> Within the derived classes of that class available outside the assembly. 

# Methods Overload 

درصورتیکه چند متد هم نام اما با پارامترهای مختلف در یک کالس قرار بگیرد به اصطالح گفته می شود .شده اند Overload که متد ها با هم 

ارائه یک متد در حالت های مختلف می باشد تا استفاده از Overload از جمله کاربرد های متد های ● . آن راحت تر است . ● با یکدیگر یکسان باشند Overloading لزومی ندارد نوع و سطح دسترسی متد ها در **_Method Overloading_** is the common way of implementing polymorphism. **Why do we need Method Overloading?** same kind of the operation in different ways i.e. for different inputs. 

#### Static 

: بنا به محیطی که استفاده میشود معنای خود را دارد 

The use of "static" is generally related to creating elements that are shared among all instances of a class or are accessible without creating an instance of the class. It's used to create utility classes, maintain global data, or define constants. 

- Static Classes and Members 

   - Static class 

   - Static Member 

- Static Constructors 

- Static Methods 

- Static Properties 

- Static Variables 

#### Constructor 

● .متدی هم نام کالس میباشد .نوع خروجی ندارد ● ● .وظیفه آن مقدار دهی اولیه به خصوصیات کالس میباشد ● .در هنگام تعریف شی از کالس به صورت خود به خود فراخوانی میشود .میتوان از آن با امضاهای متفاوت داشت ● .فراخوانی یک متد سازنده از طریق یک متد سازنده دیگر ● 



What is the difference between ‘finalize‘ and ‘dispose‘ in C#? ‘Dispose‘ is a method from the ‘IDisposable‘ interface used to release unmanaged resources manually and deterministically. ‘Finalize‘ (or a destructor) is used by the garbage collector to release unmanaged resources when the object is being collected. ‘Dispose‘ should be used for explicit resource management, while ‘Finalize‘ is a safety net. 

- Different Type of constructor 1. <mark>Default constructor</mark> : The default constructor is a parameterless constructor that is provided <mark>automatically</mark> by the compiler if no other constructor is defined. It initializes all fields to their default values (0, null, false). 

- 2. <mark>Parameterized constructor</mark> : A parameterized constructor is a constructor that takes one or more parameters. It is used to initialize the object with values provided by the caller. 

- 3. <mark>Copy constructor</mark> : A copy constructor is a constructor that creates a new object by copying the values from an existing object. It is used to create a new object that is identical to an existing object. 

- 4. <mark>Static constructor</mark> : A static constructor is a special constructor that is called only once when the class is loaded into memory. It is used to initialize static fields of the class. 

- ~~<mark>=</mark>~~ <mark>|</mark> 

# Static Constructor 

1. Initialize static fields 

2. When you need logic executed only once per type 

3. To enforce initialization before first use 

   - Static constructors run before: 

      - First access to any static member 

      - First instance creation 

      - First use of the type in reflection 

# Properties 

- Read-Write Property 

- Read-Only Property 

- Static Property 

- Indexer Property 



- You must need array 

Syntax: 

- //Define the Properties Accessors 

- <mark>Public < type > < Property Name ></mark> 

- { 

- <mark>Get</mark> 

- { 

- <mark>Return</mark> 

- <var > ; 

- <mark>}</mark> 

- Set 

- <mark>{</mark> 

- If(Is Valid(Value)) 

- <mark><var > = Value;</mark> 

- } 

- } 

# expression-bodied members 

Expression-bodied members allow concise syntax for methods, properties, and other members when the implementation is a single expression. They simplify the code and enhance readability. 



# Const 

Immutable values which are known at compile time and do not change for the life of the program. const double pi = 3.14159; 

- You can not use constant for your parameters. 

- You can not use constant for return value. 

- Can not refer to an object. 

Making a Field constant: you must write the name of class. 

WriteLine($"{bob.Name} is a {Person.Species}"); 

What is the difference between ‘const‘ and ‘readonly‘ in C#, and when would you use each? 

‘const‘ is a compile-time constant, meaning its value is fixed and known at **compile-time** and cannot be modified. It must be **initialized at the time of declaration** . On the other hand, ‘readonly‘ is a **runtime constant** , which can be assigned either at the time of declaration or within a constructor. 

‘readonly‘ allows you to set values dynamically during object instantiation but prevents modification after that. 



# this 

. ● دسترسی به اعضای تعریف شده در کالس . ● دسترسی به اعضای ارث برده شده در کالس . ● تمایز قائل شدن بین اعضا کالس و سایر متغیرها 



<!-- Start of picture text -->
.<br><!-- End of picture text -->

# JSON 

- JSON stands for JavaScript Object Notation 

- JSON is a lightweight format for storing and transporting data 

- JSON is often used when data is sent from a server to a web page 

- JSON is "self-describing" and easy to understand 

- JSON is semi structure data. 

# JSON Rule 

- Data is in name/value pairs 

- Data is separated by commas 

- Curly braces hold objects 

- Square brackets hold arrays 



<!-- Start of picture text -->
format (e.g,, rows structure markers, or hierarchy)<br>& columns)<br>Storage Stored in relational Stored in data lakes, NoSQL databases,<br>databases, spreadsheets _ cloud storage, and NoSQL_| XML, and JSON files<br>databases<br>Ease of Easy to enter, search, Needs to be cleaned first, | Requires specialized<br>Processing and analyze using and may require advanced | parsers or lightweight<br>traditional tools tools (Al, ML, NLP) for processing<br>analysis<br>Data Types Numbers, dates, strings | Text, images, audio, video, | Emails with headers,<br>emails, social media posts | XML, JSON, CSY, with<br>iregular structure<br>Volume Generally smaller and Typically large volumes Medium to large;<br>more manageable and continuously growing | moderate complexity<br>Examples CRM records, sales data, | Emails, videos, customer | XML documents, JSON<br>and financial reports reviews, and social media | APIs, system logs<br>content<br>Insight Depth Limited to available Rich in insights but requires | Offers structured insight<br>fields and formats advanced processing with some customization<br><!-- End of picture text -->

Type of Data 

#### Class 

Classes are user-defined data types that represent the **state** and **behavior** of an object. The state represents the properties, and **behavior** is the action that objects can perform. 

###### **Access modifiers:** 

- Public 

- Private 

- Protected 

- Internal 

- Protected internal 

###### **Some Key points about classes:** 

- Classes are reference types that hold the object created dynamically in a heap. 

- All classes have a base type of **System.Object** . 

- The default access modifier of a class is **Internal** . 

- The default access modifier of methods and variables is **Private** . 

- Directly inside the namespaces, declarations of private classes are not allowed. 



<!-- Start of picture text -->
Abstract<br><!-- End of picture text -->

Type of class 

# Abstract class 

An abstract class is a special type of class that cannot be instantiated and acts as a base class for other classes. 

An abstract class is a class that provides a common definition to the subclasses, and this is the type of class whose object is not created.we use it as blueprint for other class. 

###### **Some key points of Abstract classes are:** 

- Abstract classes are declared using the abstract keyword. 

- We cannot create an object of an abstract class. 

- It must be inherited in a subclass if you want to use it. 

- An Abstract class contains both abstract and non-abstract methods. 

- The methods inside the abstract class can either have an or no implementation. 

- We can inherit two abstract classes; in this case, implementation of the base class method is optional. 

- An Abstract class has only one subclass. 

- Methods inside the abstract class cannot be private. 

- If there is at least one method abstract in a class, then the class must be abstract. 

What is the difference between ‘abstract‘ classes and ‘interfaces‘ in C#, and when would you use each? 

An ‘abstract‘ class can provide both implementation and abstract members (methods or propertieswithout implementation), while an ‘interface‘ can only define method signatures (starting with C#8.0, interfaces can also have default implementations). You use an abstract class when classes share common behavior, but you want to force them to implement certain methods. Use an interface when you want to define a contract for behavior without prescribing any specific implementation. 



# Partial class 

It is a type of class that allows dividing their properties, methods, and events into multiple source files, and at compile time, these files are combined into a single class. 

Key points: 

- All the parts of the partial class must be prefixed with the partial keyword. 

- If you seal a specific part of a partial class, the entire class is sealed, the same as for an abstract class. 



- Inheritance cannot be applied to partial classes. 

- The classes written in two class files are combined at run time. 

## Partial class 

###### **Key Points:** 

- You need to use a partial keyword in each part of the partial class. 

- The name of each part of the partial class should be the same but the source file name for each part of the partial class can be different. 

- All parts of a partial class should be in the same namespace. 

- Each part of a partial class should be in the same assembly or DLL, in other words, you can't create a partial class in source files of a different class library project. 

- Each part of a partial class has the same accessibility. 

- If you inherit a class or interface on a partial class then it is inherited on all parts of a partial class. 

- If a part of a partial class is sealed then the entire class will be sealed. 

- If a part of the partial class is abstract then the entire class will be an abstract class. 

#### Sealed class 

Sealed classes are used to restrict the inheritance feature of object-oriented programming. Once a class is defined as a **sealed class,** this class cannot be inherited. Key Points: 

- A Sealed class is created using the sealed keyword. 

- Access modifiers are not applied to a sealed class. 

- To access the sealed members, we must create an object of the class. 



#### Static Class 

A static class is a class that contains only static members and cannot be <mark>instantiated</mark> . It is used to provide utility functions or constants that can be accessed without creating an object of the class. 



# Static in Memory 

**ممکن است وجود داشته باشد؟ static چرا نیاز به یک کالس** نمی‌کند تعریف را رفتاری نوع هیچ استاتیک کالس یک شد عنوان که همانطور اعضای سایر به که کمکی متدهای تعریف برای است مکان بهترین بنابراین .هستند خود به متکی و مستقل بوده، عمومی نداشته، وابستگی ما کالس‌های عموما متدهای کمکی در یک برنامه به صورت مکرر فراخوانی شده و نیاز است تا به سرعت در دسترس قرار داشته باشند و حداقل یک مرحله ایجاد وهله کالس در .اینجا برای راندمان بیشتر حذف گردد 



Advantage of using getter and setter? 

- Getters and setters provide <mark>encapsulation</mark> of behavior. 

- Getters and setters provide a <mark>debugging point</mark> for when a property changes at runtime. 

- Getters and setters permit different <mark>access levels.</mark> 



#### Extension Method in c# 

In C#, the **extension method** concept allows you to add new methods in the existing class or in the structure <u>without modifying the source code of the original type and you do not require any kind of</u> special permission from the original type and there is no need to re-compile the original type. It is introduced in _C# 3.0_ . 



<!-- Start of picture text -->
:<br>.<br><!-- End of picture text -->

: نیاز داشته باشیم Extention Method حالت هایی که ممکن است ما به . ● ما دسترسی به سورس کد نداریم . sealed ● باشد اما باز شما بخواهید متدی به آن اضافه کنید کالس یک 



#### Collection in C#: 

- Array 

- ArrayList 

- List 

- LinkedList 

- Queue 

- Stack SortedSet 

- SortedDictionary 

- SortedList 

- Dictionary NameValueCollection 

- ConcurrentBag 

- ConcurrentQueue ConcurrentStack 

- ● ConcurrentDictionary 

- Generic and Non-generic Collection 

**Generic:** List, Dictionary, SortedList,Stack,Queue,Hashset. **Non-generic:** ArrayList,Hashtable,SortedList,Stack,Queue 

# Collection by action 

- List 

پیدا میشوند index بر اساس ○ 

- Dictionary 

بر اساس یک کلید پیدا میشوند ○ 

- Set 

مجموعه محور هستند ○ 



Generic Not specific to a particular data type. **_Generic_** is a class which allows the user to define classes and methods with the placeholder. Generics were added to version 2.0 of the C# language. The basic idea behind using Generic is to allow type (Integer, String, … etc and user-defined types) to be a parameter to methods, classes, <mark>_</mark> and interfaces. 

Array An array is a <mark>fxed-size collection</mark> i of elements of the <mark>same type</mark> . Arrays are useful when you need to work with a <mark>fxed-size collection of elements</mark> i , and you know the size of the collection in advance. Methods of Array: **CopyTo:** Copies the elements of the array to another array starting at the specified index. **IndexOf:** Returns the index of the first occurrence of the specified value in the array. **Reverse:** Reverses the order of the elements in the array. **Sort:** Sorts the elements in the array. **Clone:** Creates a new array with the same elements as the original array. **BinarySearch:** Searches the array for a specified value using a binary search algorithm. **Good point:** Fixed size continuous block of memory ~~<mark>a</mark>~~ provides fast element access 

# ArrayList 

An ArrayList is a <mark>dynamically sized</mark> collection of objects of <mark>any type</mark> . ArrayLists are useful when you need to work with a collection of objects that can grow or shrink in size. 

Good Point: Resizable array stores elements of any type 



<!-- Start of picture text -->
{<br>9 Y<br>} y<br>Provide Defaults with the Null-Coalescing Operator (??) wv<br>Use ThrowlfNull for Cleaner Argument Validation ry<br><!-- End of picture text -->

CSharp null handling 

# List<T> 

A List<T> is a **generic dynamically sized collection** of objects of a  specific type. Lists are useful when you need to work with a collection of  objects that can grow or shrink in size. 

**Main top List<T> methods:** 

**Add():** Adds an object to the end of the List<T>. 

**Contains():** Determines whether an element is in the List<T>. Count: Gets the number of elements actually contained in the List<T>. 

**Insert():** Inserts an element into the List<T> at the specified index. Remove(): Removes the first occurrence of a specific object from the List<T>. **ToArray():** Copies the elements of the List<T> to a new array. 

# LinkedList<T> 

A LinkedList<T> is a generic collection of objects of a specific type that  can be efficiently inserted or removed at any position in the list. 

**Main top LinkedList<T> methods:** 

**AddFirst(T value):** Adds the specified value to the beginning of the LinkedList<T>. AddLast(T value): Adds the specified value to the end of the LinkedList<T>. AddBefore(LinkedListNode<T> node, T value): Adds the specified value before  the specified node in the LinkedList<T>. 

**AddAfter(LinkedListNode<T> node, T value):** Adds the specified value after the  specified node in the LinkedList<T>. 

**GetEnumerator():** Returns an IEnumerator<T> for the LinkedList<T>. 

#### Queue<T> 

The **Queue<T>** class is a collection of objects arranged in a **first-in,  first-out (FIFO)** order. It is useful when you want to process elements in  a specific order. **Main top Queue<T> methods: Enqueue(T):** adds an element to the end of the queue. **Dequeue():** removes and returns the element at the beginning of the queue. **Peek():** returns the element at the beginning of the queue without removing it. **TrimExcess():** reduces the capacity of the queue to match the number of elements. 

# Stack<T> 

The **Stack<T>** class is a collection of objects arranged in a **last-in,  first-out (LIFO) order** . It is useful when you want to process elements in  the reverse of the order in which they were added. 

**Main top Stack<T> methods:** 

**Push:** Adds an item to the top of the stack. 

**Pop:** Removes and returns the item at the top of the stack. 

**Peek:** Returns the item at the top of the stack without removing it. CopyTo: Copies the stack elements to an array. 

**GetEnumerator:** Returns an enumerator for iterating through the stack elements. 

# HashSet<T> 

The HashSet<T> class is a collection of **unique objects** that do not have  a specific order. It is useful when you want to ensure that the elements  in the collection are unique. **Main top HashSet<T> methods:** 

**Add(T item):** Adds an item to the HashSet if it does not already exist. 

**UnionWith(IEnumerable<T> other):** Modifies the current HashSet object to contain all elements  that are present in itself, the specified collection, or both. 

**IntersectWith(IEnumerable<T> other):** Modifies the current HashSet object to contain only elements that are present in both itself and the specified collection. 

**ExceptWith(IEnumerable<T> other):** Modifies the current HashSet object to contain only elements that are present in itself and not in the specified collection. 

# SortedSet<T> 

A collection that stores unique elements in sorted order. It is  implemented as a tree-based data structure, which provides a fast search  and retrieval of elements. 

**Main top SortedSet<T> methods:** 

**Add(T item):** Adds the specified item to the sorted set. 

**Remove(T item):** Removes the specified item from the sorted set. Max: Gets the maximum item in the sorted set. 

**Min:** Gets the minimum item in the sorted set. 

**UnionWith(IEnumerable<T> other):** Modifies the sorted set so that it contains all  elements that are present in both the sorted set and the specified collection. 







LINQ 

What is LINQ? Language-Integrated Query (LINQ) is a powerful set of technologies based on the integration of query capabilities directly into the C# language. LINQ Queries are the first-class language construct in C# .NET, just like classes, methods, events. It Provides: ● Linq to Object ● Linq to Sql ● Linq to Xml LINQ (Language Integrated Query) is uniform query syntax in C# and VB.NET to retrieve <mark>_</mark> data from different sources and formats. 



<!-- Start of picture text -->
Object Collection LINQ to Objects<br>_——<—<——<.<br>ADO.Net Dataset LINQ to DataSet<br>L os<br>\_ Uses T ueru<br>{ ee . I i: —EEEEEEEE<br>oe i. XML Document | LINQtoXML —<br>Q |<br>Developer = Se<br>Entity Framework | LINQ to Entities<br>3<br>SQL Database | LINQto SQL<br>ee<br>Other data sources.. By implementing<br>: =<br>LINQ Usage<br><!-- End of picture text -->

LINQ queries r **eturn results as objects** . It enables you to uses **object-oriented approach** on the result set and not to worry about transforming different formats of results into objects. 



<!-- Start of picture text -->
caeSN ea<br>: Returns ° Execute Que<br>u<br>Objects{ Linq Query Fey ose<br><!-- End of picture text -->

تاریخچه استفاده 2: قبل سی شارپ ورژن میتوانستیم آیتم های مورد نظر خود را از یک دیتا سورس استخراج loop با استفاده از حلقه ها و با استفاده از .نماییم 

. اما خوب این کار بهینه، خوانا نبود 



### تاریخچه استفاده 

اضافه شد که به ما این توانایی رو میداد که بتوانیم بدون نیاز به delegate قابلیتی به اسم 2 در سی شارپ ورژن . شرط درون حلقه آیتم مورد نظر خود را پیدا کنیم 



تاریخچه استفاده قابلیت 3 همچنان این موضوع احساس میشد که میتوان راه های بهتری داشت و برای همین سی شارپ در ورژن : class Program های زیر را معرفی کرد 



<!-- Start of picture text -->
:<br>class Program های زیر را معرفی کرد<br>{<br>static void Main(string[] args)<br>t<br>Student[] studentArray = {<br>new Student() { StudentID = 1, StudentName = "John", age = 18} ,<br>new Student() { StudentID = 2, StudentName = "Steve", age = 21} ,<br>new Student() { StudentID = 3, StudentName = "Bill", age = 25},<br>new Student() { StudentID = 4, StudentName = "Ram" , age = 20} ,<br>new Student() { StudentID = 5, StudentName = "Ron" , age = 31},<br>new Student() { StudentID = 6, StudentName = "Chris", age = 17 } ,<br>new Student() { StudentID = 7, StudentName = "Rob",age = 19 } ,<br>a<br>// Use LINQ to find teenager students<br>Student[] teenAgerStudents = studentArray.Where(s => s.age > 12 && s.age < 20).ToArray();<br>// Use LINQ to find first student whose name is Bill<br>Student bill = studentArray.Where(s => s.StudentName == "Bill").FirstOrDefault();<br>// Use LINQ to find student whose StudentID is 5<br>Student student5 = studentArray.Where(s => s.StudentID == 5).FirstOrDefault();<br>+<br>+<br><!-- End of picture text -->

- extension method 

- lambda expression 

- expression tree 

- anonymous type 

- query expression 

Advantages of LINQ **Familiar language:** Developers don't have to learn a new query language for each type of data source or data format. **Less coding:** It reduces the amount of code to be written as compared with a more traditional approach. **Readable code:** LINQ makes the code more readable so other developers can easily understand and maintain it. **Standardized way of querying multiple data sources:** The same LINQ syntax can be used to query multiple data sources. **Compile time safety of queries:** It provides type checking of objects at compile time. **IntelliSense Support:** LINQ provides IntelliSense for generic collections. **Shaping data:** <mark>_</mark> You can retrieve data in different shapes. 

#### Linq API in .net 

We can write LINQ queries for the classes that implement IEnumerable<T> or IQueryable< <u>T> interface. The</u> _<u>System.Linq</u>_ namespace includes the following classes and interfaces require for LINQ queries. 

LINQ queries uses extension methods for classes that implement <mark>IEnumerable</mark> or <mark>IQueryable</mark> interface. The <mark>Enumerable</mark> and <mark>Queryable</mark> are two static classes that contain extension methods to write LINQ queries. 



<!-- Start of picture text -->
O Ienumerable<br>IQueryable v ParallelQuery = ¥ 1 Queryable YY { Eumerable vy<br>Interface Class 1 Staticclass {I Staticclass t<br>emamerate a [.as -<br>O IEnumerable<TSource> _—{ Lookup<TKey, T... ¥ ) { ILookup<TKey,... ¥<br>Enumerable GenerieClass GenericInterface<br>a ; Le + IEnumerable dGo..<br>IQueryable<T>¥ TOrderedQuerya... ¥ ParallelQuery<T... ¥ ) ——<br>lEnumerable<T>GenericInterface iQueryableIntertace ~GenericParalielQueyClass geeeso---~-,ee , —_J<br>>P1Quer2b1lEnumerableueryable 42lEnumerable SS2 gas r, atic Classee |(C=)IQueryProvider—¥Interface ,<br>(1Grouping<TKe.. ¥<br>( OrderedParallel... ¥ ) Seed ParallelMerge0... ¥<br>( fonseaQueya. v \ GenericClass J Erumerable a Enum<br>~iQueryable<T>Genericintertace ‘2FaraletQuery<Tsout. 3 J) |p<br> lEnumerabie<T> OO<br>2? iEnumerable 1Quenable aEnumerableExecutr ¥ } ( /eeaed<br>OrderedQueryable Br con 2 Tenumerable<TEeme. nn<br>(a — —x Plknumerable2 ) EnumerablequeyAbstract Clas ¥ ||<br>ParallelExecutio.... ¥ a<br>Enum<br>—eEEs 2 © 1OrderedQueryable<T><br>EnumerableExec... ¥ IQueryable<t><br>Penmerbietreatorpeecces KEnumerable<T>eee<br>et IQueryable<br>TOrderedQueryable<br>IQuenyProvider<br>( GenericEnumerableQue.. Class ¥<br>+ ErumerableQuery<br><!-- End of picture text -->



<!-- Start of picture text -->
LINQ API<br><!-- End of picture text -->

##### Enumerable & Linq 

The <u>Enumerable class includes extension methods for the classes that implement</u> <mark>IEnumerable<T></mark> interface, for example all the built-in collection classes implement <mark>IEnumerable<T></mark> interface and so we can write LINQ queries to retrieve data from the builtin collections. 



<!-- Start of picture text -->
&Haye a<br> Alk> List<T><br>OA Dictionary<T><br>dae HashSet<T><br>9 Astnumesablec><br>©, IsTezte Gikieer>ane<br>@ Averagec>Average aethodsFor SortedList<T>SortedDictionary<T><br>@ty Cate> SortedSet<T>LinkedList<T><br>® Concate> Stack<T><br> Containse> ohCustom !Enumerable <T> Class<br><!-- End of picture text -->

## Queryable 

The Queryable class includes extension methods for classes that implement <u>IQueryable<t> interface. The</u> <mark>IQueryable<T></mark> interface is used to provide querying capabilities against a specific data source where the type of the data is known. For example, Entity Framework api implements <mark>IQueryable<T></mark> interface to support LINQ queries with underlying databases such as MS SQL Server. 



<!-- Start of picture text -->
System. Ling.Queryable.<br>8 pagegateo 4 ]<br>8 Alo LINQto SQL<br>8 AsQuesyable<br>, AsQueryablec> a ee<br>ana LINQ to LDAP<br>©, Avengeo<br>@ Cato PLINQ<br>@ conato> .<br><!-- End of picture text -->



<!-- Start of picture text -->
1 concatTSouce> ' 18 com touce> (Lee H<br>15 CounteTSource><br>| etattinpy(+1 oveoas) H 1 & Septet con H<br>Toure (1 vend H | & Daneecsonce i<br>1 amen cTSouce> { |S ence i<br>1% eemennaordetautcsource> j 1 & eeaciouces<br>1 excepteTSources (1ood '<br>181 Frecrscuees Fastordetait(ot(1oe oven’) HH 1| eonFrntsoues (eden | HH<br>| Group <Soureesource Thy (+7(- 1 ovond) oven) H{ 1S1 orpcottonneytm ennacreowmaad |(toe |<br>11 9%@ inenerctsouce>GrvploncTonte, Ter Tey, Rent (Loven) f | Saree sowing |<br>| sinctOuter(1 evens H 1 3 comers '<br>Ter Ty, Test Loveoas) —f |e eeeag H<br>1 LasorDetatcTSouce><br>1% LengCountcSouce(1 eon j | tenemos '<br>| &% Max<TSource>(«1 ovetond H | & Mec dts {<br>1 (+ 1 overload) 1 Hl 2Suc re setenv {<br>1, onjpectenit>cree Toure Tay (+1 oven '} |1 owseeu ||<br>1 Rvenectooucer H 1G Socacooce<br>1%1, scectctSouceStectnycTSoueeTReat> Test (1 oreo) { 1 StettayctinwceMenteMeu toacromieas) — i|<br>(3 ovat) H | Speedaccn cises '<br>1G1 @ Single<TSource>Seemrctowictionce Loven { 1 & Srpeoteutciouceto vod |<br>1 SneleOietatTSouce>(+1 overioad) t 1 & stipctsouce> '<br>1% (1 ovetoed H 1 Siecle (ete i<br>1 Shipctsouce>skipuilecScuce> H 1 Senet toa |<br>1| @ sum(~19.reont)(+1 ovtond H} || & Tinnedmnceuces 'H<br>1|Gee TacwnacttTaketthiecTSouce> tenayeouce (+1 vend) \H || © merB/onceningcHowceRebonng  Raye |<br>eyo totes i | 8 Rowse aptesonmay |<br>|1 &% nion<TourceThetsouconingeTauce Tp (otovtand —f 1 & Sedona H<br>1 Wee<TSouce>(~(+1 evens H 1 Tolesupctice Nap(rotons<br>| % ZipcTFirst Second, 1TResult> everoad) H' 11 & UnerctnwcenWere<TSource> (otto(+1 overioad) Ht<br>nnn ann neem nnnnnnnmnnnnnn! 1 @ 2pcttnn Toa Tew H<br><!-- End of picture text -->

Enumerable & Queryable 

Summery ● Use System.Linq namespace to use LINQ. ● LINQ api includes two main static class Enumerable & Queryable. ● The static Enumerable class includes extension methods for classes that implements the IEnumerable<T> interface. ● IEnumerable<T> type of collections are in-memory collection like List, Dictionary, SortedList, Queue, HashSet, LinkedList. ● The static Queryable class includes extension methods for classes that implements the IQueryable<T> interface. ● <mark>_</mark> Remote query provider implements e.g. Linq-to-SQL, LINQ-to-Amazon etc. 

Linq Query Syntax There are two basic ways to write a LINQ query to IEnumerable collection or IQueryable data sources. 1. Query Syntax or Query Expression Syntax 2. <mark>_</mark> Method Syntax or Method Extension Syntax or Fluent 

# Query Syntax 

Query syntax is similar to SQL (Structured Query Language) for the database. It is defined within the C# or VB code. 



## Linq method syntax 

<u>Enumerable</u> Method syntax (also known as fluent syntax) uses extension methods included in the or Queryable static class, similar to how you would call the extension method of any class. 

The compiler converts query syntax into method syntax at compile time. 



<!-- Start of picture text -->
“Java"<br>35<br>// LINQ Method Syntax<br>var result = stringList.Where(s => s.Contains("Tutorials"));<br>var result = strList.Where(s => s.Contains("Tutorials"));<br>Extension method | amabda expression<br>LINQ Method Syntax Structure<br><!-- End of picture text -->

##### Lambda Expression 

C# 3.0(.NET 3.5) introduced the lambda expression along with LINQ. The lambda expression is a shorter way of representing anonymous method using some special syntax. 



Mutable & Immutable Mutable and immutable are English words that mean "can change" and "cannot change" respectively. The meaning of these words is the same in C# programming language; that means the mutable types are those whose data members can be changed after the instance is created but Immutable types are those <mark>_</mark> whose data members can not be changed after the instance is created. 



<!-- Start of picture text -->
No Key ref keyword out keyword<br>1 Purpose ref keyword is used whena called method outmethod keywordhas tois usedupdatewhenmultiplea called<br>has to update the passed parameter. parameter passed.<br>2 Direction ref keyword is used to pass data in bi- out keyword is used to get data in uni-<br>directional way. directional way.<br>3 Initializationstilioaty —requiredstto be initialized otherwise as ref, —compiler7 No need to. initialize variable if out<br>- keyword is used.<br>will throw error.<br>4 Initializationde eas In called method, it is not required to Ininitialtcalled method, it is required to<br>initialize the parameter passed as ref. initialize the parameter passed as out.<br><!-- End of picture text -->

Ref & Out 

# Understanding async and await 

C# 5 introduced two C# keywords when working with the Task type that enables easy multithreading. The pair of keywords are especially useful for the following: 

- Implementing multitasking for a graphical user interface (GUI). 

- Improving the scalability of web applications and web services. 

- Preventing blocking calls when interacting with the filesystem, databases, and remote services, all of which tend to take a long time to complete their work. 

## Understanding how foreach works internally 

creator of any type that represents multiple items, like an array or collection, should make sure that a programmer can use the foreach statement to enumerate through the type’s items. 

Technically, the foreach statement will work on any type that follows these rules: 

- The type must have a method named GetEnumerator that returns an object. 

- The returned object must have a property named Current and a method named MoveNext. 

- The MoveNext method must change the value of Current and return true if there are more items to enumerate through or return false if there are no more items. 

There are interfaces named IEnumerable and IEnumerable<T> that formally define these rules, but technically the compiler does not require the type to implement these interfaces. 



Adding packages to a project 

- Tuple in C# C# tuple is a data structure in C#. If you need to return multiple values from a method in C#, there are three ways to do so without using tuples. 1. Using 0ut parameters 2. Using a class, struct, or a record type 3. 

- <mark>_</mark> Anonymous types returned through a dynamic return type 

# Record 

In C#, the record type is used when you want to **create immutable reference types** that are especially well-suited for: 

- Data models 

- Value-based equality 

- ● Pattern matching ● Concise syntax 

‘with‘ expression work with record types The ‘with‘ expression in C# 9.0 allows you to create a new instance of a record while copying values from an existing record and **modifying only specific properties** . This is useful for **maintaining immutability** while **changing selected values** . 

#### Immutable 

. **»«تغییرناپذیر** به فارسی یعنی **Immutable** کلمه ی **.بعد از ساخته شدن، نمی تونیم مقادیر داخلش رو تغییر بدیم** : هست، یعنی ) در برنامه نویسیImmutable( وقتی می گیم یک شیءObject **:جاهایی که به کار میاد** 

.‌چون‌داده‌ها‌بعد‌از‌ساخت‌تغییر‌نمی‌کنن **:امنیت بیشتر** ● .‌چون‌مطمئنی‌که‌شیء‌تغییر‌نمی‌کنه **:سادگی در دیباگ** ● .‌چون‌وقتی‌داده‌تغییر‌نمی‌کنه،‌تداخل‌بین‌نخ‌ها‌کمتر‌می‌شه **:)( مناسب برای برنامه نویسی موازیmulti-threaded** ● 

C# tuple is a data structure that provides an easy way to represent a single set of data. The System.Tuple class provides static methods to create tuple objects. 

Tuples in C# are a lightweight data structure used to group multiple values. C# 7.0 introduced 

**value tuples**, which are mutable and allow naming of fields. 

Tuples allow us to, 

- Create, access, and manipulate a data set 

- Return a data set from a method without using the out parameter 

- ● Pass multiple values to a method through a single parameter 



<!-- Start of picture text -->
public (int, string) GetPerson()<br>{<br>return (1, "John Doe"); r i<br>3<br>var person = GetPerson();<br>Console.WriteLine($"ID: {person.Item1}, Name: {person.Item2}");<br><!-- End of picture text -->

#### Controlling how parameters are passed into a method 

By value (this is the default): Think of these as being in-only. 

As an out parameter: Think of these as being out-only. out parameters cannot have a default value assigned in the parameter declaration and they cannot be left uninitialized. They must be set inside the method or the compiler will give an error. 

By reference as a ref parameter: Think of these as being in-and-out. Like out parameters, ref parameters also cannot have default values, but since they can already be set outside the method, they do not need to be set inside the method. 

# Adding package with command 

navigate to **Terminal:** 

Dotnet add package xxxxxx 

# Virtual in C# 

The virtual keyword is used to modify a method, property, indexer, or event declaration and **allow for it to be overridden in a derived class** . For example, this method can be overridden by any class that inherits it. 

When a virtual method is invoked, the run-time type of the object is checked for an overriding member. The overriding member in the most derived class is called, which might be the original member, if no derived class has overridden the member. 

By default, methods are non-virtual. **You cannot override a non-virtual method** . 

Type of usage Virtual in C# 

● virtual : Base method can be overridden 

● override: Derived method replaces base method 

● new: Hides base method (not recommended unless necessary) 

● abstract: Must be overridden (no body) 

● sealed override: Prevent further override 

# Types of testing 

Unit: Tests the smallest unit of code, typically a method or function. Unit testing is performed on a unit of code isolated from its dependencies by mocking them if needed. Each unit should have multiple tests: some with typical inputs and expected outputs, some with extreme input values to test boundaries, and some with deliberately wrong inputs to test exception handling. 

Integration Tests if the smaller units and larger components work together as a single piece of software. Sometimes involves integrating with external components that you do not have source code for. 

System: Tests the whole system environment in which your software will run. 

Performance: Tests the performance of your software; for example, your code must return a web page full of data to a visitor in under 20 milliseconds. 

# Types of testing 

Load: Tests how many requests your software can handle simultaneously while maintaining required performance, for example, 10,000 concurrent visitors to a website. 

User Acceptance: Tests if users can happily complete their work using your software. Page 186 of PDF(Refrence) 





Access modifiers 

#### Delegates 

We use it when: 

● Want to pass a function as a parameter ● Handles the callback functions or event handler ● Defines the method signature ● Declare an Event 

● Declare Anonymous Type 

Syntax: 

[access modifier] delegate [return type] [delegate name]([parameters]) A delegate can be declared outside of the class or inside the class. Practically, it should be declared out of the class. 

## What is Func & Action 

In .NET, Func and Action types are built-in generic delegates that should be used for most common delegates instead of creating new custom delegates. 

- Func<T, TResult> is a delegate that takes parameters and returns a value. 

- Action<T> is a delegate that takes parameters but returns nothing. 

- Predicate<T> is a delegate that returns a boolean and takes a single parameter. 



<!-- Start of picture text -->
Func<int, int, int> add = (a, b) => a + b; é ir<br>Action<string> print = message => Console.WriteLine(message);<br>Predicate<int> isEven = number => number % 2 == 0; t<br><!-- End of picture text -->



<!-- Start of picture text -->
public int Customertd { get; private set; } Barat class CustomerTes<br>public string FirstName { get; set; } [Testtethod]<br>public void FullNameTestvalid()<br>public string FullName {<br>t //-- Arrange<br>{ Customer customer = new Customer();<br>i customer.LastName = "Baggins";<br>beiehihtie feritamy string expected Baggins, Bilbo";<br>{<br>get WI-- pet<br>{ string actual = customer.FullName;<br>+<br>set //-- Assert<br>{ “tastione = values Assert. AreEqual(expected, actual);3<br>}<br>}<br>t<br>Our class Test for our class<br><!-- End of picture text -->

Test class 

- Record A record in C# is a class or struct that provides special syntax and behavior for working with data models. When to use Record? Consider using a record in place of a class or struct in the following scenarios: ● You want to define a data model that depends on value equality. ● 

- ~~<mark>_</mark>~~ You want to define a type for which objects are immutable. 

# Runtime vs Compile Time 

Compile time is the period when the programming code (such as C#,  Java, C, Python) is converted to the machine code (i.e. binary code). **Runtime is the period of time when a program is running and generally occurs after compile time** . 



<!-- Start of picture text -->
( Java:  ) class a ON ustin- | Machine<br>Ulcompiler code<br>. exe, Assembly. Le<br>dll code<br>Language Runtime<br>~Z<br>Compile Time Run Time<br><!-- End of picture text -->

##### Single Responsibility Principle (SRP) 

A class should have only one reason to change, meaning it should have only one job or responsibility. In this example, ‘ReportGenerator‘ is responsible for generating the report, and ‘ReportPrinter‘ is responsible for printing the report. This follows SRP by separating the responsibilities. 



# Open/Closed Principle (OCP) Example 

Software entities (classes, modules, functions) should be open for extension, but closed for modification. Here, the ‘Shape‘ class is open for extension by adding new shapes (like ‘Circle‘ and ‘Rectangle‘), but the base ‘Shape‘ class itself does not need to be modified. 



# Liskov Substitution Principle (LSP) 

Objects of a superclass should be replaceable with objects of a subclass without affecting the correctness of the program. 

Here, the ‘Ostrich‘ class violates the LSP because it throws an exception when trying to ‘Fly‘.It is not a proper substitution for the ‘Bird‘ class. 



# Interface Segregation Principle (ISP) 

Clients should not be forced to depend on methods they do not use. Split large interfaces into smaller, more specific ones. Here, ‘IPrinter‘ and ‘IScanner‘ are separate interfaces. A simple printer does not need to implement scanning capabilities, adhering to ISP. 



# Lock Keyword 

The ‘lock‘ statement in C# is used to ensure that a block of code is executed by only one thread at a time. It helps prevent **race conditions** by ensuring that only one thread can access the locked section of code. ‘lock‘ is typically used in scenarios where shared resources need to be accessed by multiple threads simultaneously. 



What is covariance and contravariance in C#, and how do they apply to generics? 

Covariance allows a method to return a more derived type than originally specified, while contravariance allows a method to accept parameters that are less derived than originally specified. In 

C#, covariance and contravariance are used with generics, delegates, and interfaces. They allow 

you to implicitly convert types in inheritance hierarchies. 



What is the difference between ‘Task‘ and ‘Thread‘ in C#? 

A ‘Task‘ represents an asynchronous operation and is part of the **Task Parallel Library (TPL)**. Tasks are higher-level abstractions over threads and provide better control over asynchronous code execution. A ‘Thread‘, on the other hand, represents an individual thread of execution. Tasks are preferred for background work, as they are more efficient and offer more features such as cancellation and continuation. 



What is ‘IDisposable‘ and the purpose of the ‘using‘ statement in C#? ‘IDisposable‘ is an interface that provides a mechanism for releasing unmanaged resources. The ‘using‘ statement ensures that ‘Dispose‘ is called on an object that implements ‘IDisposable‘, typically to release file handles, database connections, or network resources. The ‘using‘ block automatically calls ‘Dispose‘ at the end of the block. 

What is the ‘volatile‘ keyword in C#, and when would you use it? 

The ‘volatile‘ keyword is used on **fields** that are **accessed by multiple threads** . It ensures that the most up-to-date value of the variable is always read by the threads, preventing optimizations that might cause stale values to be used. 



What are asynchronous streams in C# and how do they work? 

Asynchronous streams, introduced in C# 8.0, allow you to iterate over asynchronous data sources using ‘await foreach‘. They are useful when data is being fetched or generated asynchronously and you want to process items as they become available. 



#### params 

The ‘params‘ keyword allows you to pass a variable number of arguments to a method. The method treats the ‘params‘ parameter as an array, but you can pass individual arguments without explicitly creating an array. 

How does the ‘in‘ parameter modifier affect value types in C#? 

The ‘in‘ keyword is used to pass value types by reference but prevents modification. It is especially useful for passing large structs without copying them while ensuring the callee cannot modify the value. 



What are the key differences between shallow copy and deep copy in C#? 

A shallow copy duplicates the top-level object, but any references within that object still point to the original objects. A deep copy duplicates the object and all the objects it references, creating an entirely independent copy. 



What are the different generations in the .NET garbage collector, and why is this generational model important? 

.NET uses a generational garbage collector with three generations: Gen 0, Gen 1, and Gen 2. 

Objects are categorized based on their lifetime: 

- Gen 0: Short-lived objects (like temporary variables) are collected frequently. 

- Gen 1: Medium-lived objects. 

- Gen 2: Long-lived objects (like static data). 

The generational model optimizes performance by collecting short-lived objects frequently while avoiding frequent collections of long-lived objects. 

How do you identify performance bottlenecks in a C# application? 

Performance bottlenecks can be identified using profiling tools such as Visual Studio Profiler, dotTrace, or PerfView. These tools can provide detailed insights into CPU usage, memory allocation, garbage collection, and I/O operations, helping to pinpoint the slowest parts of the application. 



What is memory pooling, and how can it be used to optimize performance in C#? 

Memory pooling involves reusing objects or memory buffers instead of frequently allocating and deallocating them. ‘ArrayPool<T>‘ and ‘ObjectPool<T>‘ in .NET are examples of pooling mechanisms that can reduce the pressure on the garbage collector and improve performance in highallocation scenarios. 



What are the benefits of using ‘readonly‘ fields in terms of performance optimization? 

Marking fields as ‘readonly‘ allows the compiler to optimize them more aggressively since it guarantees that the value won’t change after initialization. This can lead to better performance, especially in cases where the field is frequently accessed. 



