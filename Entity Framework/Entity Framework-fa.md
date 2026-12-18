---
title: Entity Framework — متن اصلی
lang: fa
dir: rtl
tags:
  - entity-framework
  - source
created: 2026-11-14
---

Entity Framework

> [!note] دربارهٔ این فایل
> این فایل ترجمهٔ فارسی مطالب منبع اصلی (`Entity Framework.md`) است. متن اصلی ترکیبی از انگلیسی و فارسی است (و بخش‌هایی از آن به‌هم‌ریخته/دوبار encode شده بود)؛ در این نسخه **هر جمله به فارسی روان ترجمه شده** و **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند**. بلوک‌های تصویر (picture text) و عبارت‌های انگلیسی اصلی همان‌طور که هستند آمده‌اند.

###### What is Entity Framework?

Entity Framework یک object-relational mapper (O/RM) است که به توسعه‌دهندگان .NET اجازه می‌دهد با یک دیتابیس از طریق objectهای .NET کار کنند. نیاز به بیشتر کدهای data-access را که توسعه‌دهندگان معمولاً باید بنویسند از بین می‌برد.

Entity Framework از expression treeها برای تبدیل lambda expressionها به queryهای SQL خام استفاده می‌کند. می‌توانیم queryها را در C# بنویسیم که روی سرور دیتابیس اجرا شوند بدون نوشتن رشته‌های SQL خام.

###### **What is an ORM?**

Object Relational Mapping (ORM) یک تکنیک است که برای ساختن یک «پل» میان برنامه‌های شیءگرا و — در بیشتر موارد — دیتابیس‌های relational استفاده می‌شود.

**Popular ORM Tools** برای **Java**: Python: PHP:

- Hibernate
- Apache OpenJPA
- EclipseLink
   - Django — Laravel
   - — web2py — CakePHP — — SQLObject Qcodo
   - — SQLAlchemy — RedBeanPHP
- Oracle TopLink
- jOOQ
- .Net ORMs 1. Entity Framework: Entity Framework یک multi-database object-database mapper است. از SQL، SQLite، MySQL، PostgreSQL و Azure Cosmos DB پشتیبانی می‌کند. 2. NHibernate: NHibernate یک object relational mapper متن‌باز با انبوهی از pluginها و ابزارهاست که توسعه را راحت‌تر و سریع‌تر می‌کنند. 3. Dapper: Dapper یک micro-ORM است. عمدتاً برای نگاشت queryها به objectها به کار می‌رود. این ابزار بیشتر کارهایی که یک ORM می‌کند را انجام نمی‌دهد، مثل تولید SQL، cache کردن نتیجه، lazy loading و غیره. 4. Base One Foundation Component Library (BFC): BFC یک framework برای ساخت برنامه‌های دیتابیسی شبکه‌ای با Visual Studio و DBMS است.

- <mark>_</mark> نرم‌افزار از Microsoft، Oracle، IBM، Sybase و MySQL

**Some History** — Entity Framework اولین‌بار در سال ۲۰۰۸ به‌عنوان بخشی از .NET Framework منتشر شد. از آن زمان چند تکامل را از سر گذرانده:

- نسخهٔ اول Entity Framework و Entity Framework 4 کاملاً درون .NET Framework هستند
- Entity Framework 4.1، 4.2، 4.3 و 5.0 بخشی از کدشان در .NET Framework و بخشی به‌شکل بسته‌های NuGet عرضه می‌شوند
- Entity Framework 6.0، 6.1، 6.2، 6.3، 6.4 و 6.5 کاملاً به‌شکل بسته‌های NuGet عرضه می‌شوند
- Entity Framework Core (همهٔ نسخه‌ها) یک codebase کاملاً جدا است و به‌شکل بسته‌های NuGet عرضه می‌شود

- **Database** — یک دیتابیس مجموعه‌ای سازمان‌یافته از اطلاعات ساخت‌یافته، یا داده، است که معمولاً به‌صورت الکترونیکی در یک سامانهٔ کامپیوتری ذخیره می‌شود. یک دیتابیس معمولاً توسط یک database management system (DBMS) کنترل می‌شود. با هم، داده و DBMS، به‌همراه برنامه‌های مرتبط با آن‌ها،

- <mark>_</mark> به‌عنوان یک database system نامیده می‌شوند، که اغلب به سادگی database کوتاه می‌شود.

**What is Structured Query Language (SQL)?** — SQL یک زبان برنامه‌نویسی است که تقریباً همهٔ دیتابیس‌های relational از آن برای query، manipulate و define داده، و ارائهٔ access control استفاده می‌کنند.

**Types of databases - Part 01**

- **Relational databases:** دیتابیس‌های relational در دههٔ ۱۹۸۰ غالب شدند. آیتم‌ها در یک دیتابیس relational به‌شکل مجموعه‌ای از جدول‌ها با ستون‌ها و سطرها سازمان می‌یابند. فناوری دیتابیس relational کارآمدترین و انعطاف‌پذیرترین راه برای دسترسی به اطلاعات ساخت‌یافته را ارائه می‌دهد.
- **Object-oriented databases:** اطلاعات در یک دیتابیس object-oriented به‌شکل objectها نمایش داده می‌شوند، مثل برنامه‌نویسی شیءگرا.
- **Distributed databases:** یک دیتابیس distributed از دو یا چند فایل در سایت‌های مختلف تشکیل می‌شود. دیتابیس ممکن است روی چند کامپیوتر در یک مکان فیزیکی ذخیره شود، یا روی شبکه‌های مختلف پخش شده باشد.
- **Data warehouses:** یک مخزن مرکزی برای داده، data warehouse نوعی دیتابیس است که به‌طور خاص برای query و تحلیل سریع طراحی شده است.

**Types of Databases - Part02**

- **NoSQL databases:** یک دیتابیس NoSQL، یا غیر-relational، اجازه می‌دهد دادهٔ غیرساخت‌یافته و نیمه‌ساخت‌یافته ذخیره و دستکاری شود (برخلاف دیتابیس relational که تعریف می‌کند همهٔ دادهٔ درج‌شده باید چه شکلی باشد). دیتابیس‌های NoSQL با رایج‌تر و پیچیده‌تر شدن وب‌اپلیکیشن‌ها محبوب شدند.
- **Graph databases:** یک دیتابیس graph داده را به‌شکل entityها و رابطه‌های میان entityها ذخیره می‌کند.
- **OLTP databases:** یک دیتابیس OLTP یک دیتابیس سریع و تحلیلی است که برای تعداد زیاد تراکنش توسط چند کاربر طراحی شده است.


**Types of Databases - Part03**

- **Open source databases:** یک سامانهٔ دیتابیس متن‌باز سامانه‌ای است که کد منبعش متن‌باز است؛ چنین دیتابیس‌هایی می‌توانند SQL یا NoSQL باشند.
- **Cloud databases:** یک دیتابیس ابری مجموعه‌ای از داده، ساخت‌یافته یا غیرساخت‌یافته، است که روی یک platform رایانش ابری خصوصی، عمومی یا هیبرید قرار دارد. دو نوع مدل دیتابیس ابری وجود دارد: سنتی و database as a service (DBaaS). در DBaaS، کارهای مدیریتی و نگهداری توسط یک ارائه‌دهندهٔ سرویس انجام می‌شود.

**Types of Databases - Part04**

- **Multi-model database:** دیتابیس‌های multi-model انواع مختلف مدل‌های دیتابیس را در یک back end واحد و یکپارچه ترکیب می‌کنند. یعنی می‌توانند انواع دادهٔ مختلف را جا دهند.
- **Document/JSON database:** دیتابیس‌های سندمحور، طراحی‌شده برای ذخیره، بازیابی و مدیریت اطلاعات سندمحور، راهی مدرن برای ذخیرهٔ داده به‌شکل JSON به‌جای سطر و ستون هستند.
- **Self-driving databases:** جدیدترین و پیشگام‌ترین نوع دیتابیس، دیتابیس‌های self-driving (که autonomous database هم نامیده می‌شوند) ابری‌اند و از machine learning برای خودکار کردن tuning دیتابیس، امنیت، backup، به‌روزرسانی و سایر کارهای مدیریتی معمول که سنتاً توسط database administratorها انجام می‌شد استفاده می‌کنند.

###### How is Data stored in SQL database?

داده در جدول‌ها در سطح منطقی به‌شکل سطر و ستون ذخیره می‌شود، اما به‌شکل فیزیکی داده را در چیزی به نام data page ذخیره می‌کند. یک data page واحد بنیادین ذخیره‌سازی داده در SQL Server است و اندازهٔ آن 8KB است. وقتی داده‌ای در یک جدول دیتابیس SQL Server درج می‌کنیم، آن داده را در مجموعه‌ای از data pageهای 8 KB ذخیره می‌کند.

<!-- Start of picture text -->
& iN iN IN &<br>DataPage ||<————> ||Jf DataPage |<—J—ffJ] DataPage J]¢—JJ—]] DataPage J|¢—J Jj DP a tage<br>8 KB 8 KB 8 KB 8 KB 8 KB<br><!-- End of picture text -->

###### Data in SQL Server is stored in a tree like structure

- EmployeeId ستون primary key است

- پس به‌طور پیش‌فرض یک clustered index روی همین ستون EmployeeId ساخته می‌شود

- یعنی داده‌ای که به‌شکل فیزیکی در دیتابیس ذخیره شده بر اساس ستون EmployeeId مرتب است

<!-- Start of picture text -->
1 Mark mark@pragimtech.com<br>2 John john@pragimtech.com<br>3 Sara sara@pragimtech.com<br>4 Mary mary@pragimtech.com<br>5 Dave dave@pragimtech.com<br>1200 Steve steve@pragimtech.com<br><!-- End of picture text -->

<!-- Start of picture text -->
prot one-------------------] Index |-------------------------4<br>H =— HH<br>H<br>H<br>11<br>t<br>Intermediate Levels + ک +<br>Rows Rows Rows<br>[| et<br>=}——_{=}---=)<br>Data Data Data<br>= = = =<br>1-200 201 - 400 401 - 600 601 - 800 801 - 1000 1001 - 1200<br>Data Pages - 8KB (Leaf Pages or Leaf Nodes)<br><!-- End of picture text -->

Where is the data actually stored

How SQL Server finds a row by ID

Create First App With EF

<!-- Start of picture text -->
ry | Translates<br>ک a al LING@-to-entities<br>2 oe ae Queries to SQL<br>Sana and executes it<br>Changes to Database<br>| Tracks Saves Changes<br>(in cee<br><!-- End of picture text -->

<!-- Start of picture text -->
LENG Query readyprocessed to be<br>is Processed by the<br>by BF database provider, The database provide A query is sent<br>identities, Ree heentranslatiect crortieteincatnce!<br>which parts, sie to database-specific oer ars<br>Cvaluated in suery language seb reterrest<br>the database<br>The result is ready to be<br>passed to processed<br>database by the<br>provider database provider<br>query are translated coneA theis \<br>| to database-specific database and the<br>\ query language cesult set retumed<br>i Next Page |<br><!-- End of picture text -->

**DbContext LifeTime** — طبق پیش‌فرض، contextهای Entity Framework با <u>lifetime از نوع scoped به service container اضافه می‌شوند چون عملیات دیتابیس در web app معمولاً</u> به client request محدود است. برای استفاده از یک lifetime متفاوت، lifetime را با یک <u>overload مربوط به AddDbContext مشخص کنید. سرویس‌های با یک lifetime داده‌شده نباید از</u> database context با lifetime کوتاه‌تر از lifetime خود سرویس استفاده کنند. ~~<mark>pS</mark>~~

###### When queries are executed

- پیمایش نتایج در یک حلقهٔ for

— استفاده از operatorهایی مثل ToList، ToArray، Single، Count یا overloadهای async معادلشان

**Step by step (Console Application)**

1. گام اول: یک پروژهٔ console app بسازید (`dotnet new console`)
2. نصب > `dotnet add package Microsoft.EntityFrameworkCore.SqlServer` (برای دستورهای SQL)
3. نصب > `dotnet add package Microsoft...`
4. modelهایتان را بسازید (Entity)
5. `DbContext` سفارشی خود را بسازید و از کلاس `DbContext` ارث ببرید
6. `DbSet` را اضافه کنید
7. `OnConfiguring` را اضافه کنید:
   a. <mark>protected override void OnConfguring(DbContextOptionsBuilder optionsBuilder){}</mark>
8. یک migration اضافه کنید:
   a. <mark>dotnet ef migrations add CreateDatabase</mark>
9. دیتابیس را به‌روز کنید:
   a. <mark>dotnet ef database update</mark>


**Step by step (Web API)**

1. گام اول: یک پروژهٔ web app بسازید
2. نصب > `dotnet add package Microsoft.EntityFrameworkCore.SqlServer` (برای دستورهای SQL)
3. نصب > `dotnet add package Microsoft.EntityFrameworkCore.Tools` (برای ؟)
4. modelهایتان را بسازید
5. `DbContext` سفارشی خود را بسازید و از کلاس `DbContext` ارث ببرید
6. `DbSet` را اضافه کنید
7. `OnConfiguring` را اضافه کنید:
   a. <mark>protected override void OnConfguring(DbContextOptionsBuilder optionsBuilder){}</mark>
8. یک migration اضافه کنید:
   a. <mark>dotnet ef migrations add CreateDatabase</mark>
9. دیتابیس را به‌روز کنید:
   a. <mark>dotnet ef database update</mark>

- **DBContext** — یک نمونه از <mark>DbContext</mark> نمایان‌گر یک نشست با دیتابیس است که می‌تواند برای query و ذخیرهٔ نمونه‌های entityهای شما در یک دیتابیس استفاده شود. <mark>DbContext</mark> ترکیبی از الگوهای Unit Of Work و Repository است. 1. مدیریت اتصال دیتابیس 2. پیکربندی model و relationship

- 3. query به دیتابیس 4. ذخیرهٔ داده در دیتابیس 5. پیکربندی change tracking

- 6. Caching 7.

- ~~<mark>p</mark>~~ مدیریت تراکنش <mark>S</mark>

**DbSet<TEntity>** — می‌توانیم کلاس‌های domain را به entity تبدیل کنیم با مشخص کردنشان به‌شکل propertyهای نوع <mark>DbSet<TEntity></mark>. این به Entity Framework اجازه می‌دهد تغییراتشان را track کند و عملیات CRUD را متناسب انجام دهد. queryهای LINQ روی یک <mark>DbSet<TEntity></mark> به queryهایی ~~<mark>=</mark>~~ علیه دیتابیس ترجمه می‌شوند. <mark>|</mark>

**Database schema** 1. استفاده از متد <mark>EnsureCreated()</mark> 2. ~~<mark>_</mark>~~ استفاده از Migration API

## Tracking Changes in EF

`DbContext` در Entity Framework Core شامل property مربوط به **ChangeTracker** از نوع کلاس <mark>ChangeTracker</mark> است که مسئول track کردن state هر entity بازیابی‌شده با نمونهٔ <mark>DbContext</mark> است.

- Added

- Modified

- Deleted

- Unchanged

- Detached

**EF Migration**

Migration راهی برای هم‌گام نگه داشتن schema دیتابیس با model در EF Core با حفظ داده است.

**Adding a Migration** — برای استفاده از EF Core Migrations API باید بستهٔ NuGet <mark>Microsoft.EntityFrameworkCore.Tools</mark> را نصب کنیم. ● add-migration dbInit ● ~~<mark>p</mark>~~ dotnet ef migrations add dbInit <mark>S</mark>

- **Migration Folder** — دستور <mark>Add-Migration</mark> دیتابیس را نمی‌سازد. فقط دو فایل snapshot در پوشهٔ Migrations می‌سازد. 1. `<timestamp>_<Migration Name>.cs`: فایل اصلی migration که عملیات migration را در متدهای <mark>Up()</mark> و <mark>Down()</mark> دارد. متد <mark>Up()</mark> کد ساختن objectهای DB را دارد و متد <mark>Down()</mark> کد حذف objectهای DB را.

- 2. `<contextclassname>ModelSnapshot.cs`: یک snapshot از model فعلی شما. برای تعیین اینکه چه چیزی تغییر کرده هنگام ساختن

- <mark>[</mark> ~~<u><mark>=</mark></u>~~ migration بعدی استفاده می‌شود. ~~<mark>=</mark>~~ <u>-|</u>

- **Update database** ● update-database -verbose ● dotnet ef database update

- گزینهٔ <mark>-verbose</mark> هنگام ساختن دیتابیس logها را نشان می‌دهد. دیتابیسی با نام و مکان مشخص‌شده در connection string در متد <mark>UseSqlServer()</mark> می‌سازد. یک جدول به ازای هر entity می‌سازد، <mark>Student</mark> و <mark>Grade)</mark>. همچنین جدول <mark>_EFMigrationHistory</mark> را می‌سازد که تاریخچهٔ

- ~~<mark>pS</mark>~~ migrationهای اعمال‌شده در طول زمان را ذخیره می‌کند.

## Generate SQL Script

توصیه می‌شود migrationها را با تولید SQL scriptها به دیتابیس production منتقل کنید.

# Saving Data ● Connected ● <mark>_</mark> Disconnected


**Give configuration to DBContext**

1. OnConfiguring
2. Constructor
3. In IoC container

**Declare class as Entity for DB**

1. DbSet<T>
2. OnModelCreating
3. Navigation Property

## Fluent Validation

1. Model-Wide configuration: در سطح کل اپ 2. Type Configuration: در سطح entity 3. Property Configuration: در سطح property

## Ef State

> <mark>`context.Entry(x).State` Pe</mark>

<!-- Start of picture text -->
| Aumaatanetied | UPDATE=—|<br>EntityState.Deleted<br>ae<br>Entity State in Entity Framework<br><!-- End of picture text -->

##### CSharp Data Types mapping SQl Server Data Type

<u>htps://learn.microsoft .com/ent</u> -us/dotnet/framework/data/adonet/sql-server-data-type-mappings

## Querying

- Eager loading

- Explicit loading -> _deferred loading_

- Select Loading

- Lazy Loading -> _deferred loading_

###### Lazy loading

وقتی entity اولین‌بار خوانده می‌شود، دادهٔ مرتبط بازیابی نمی‌شود. اما اولین‌بار که تلاش می‌کنید به یک navigation property دسترسی پیدا کنید، دادهٔ لازم برای آن navigation property به‌طور خودکار بازیابی می‌شود. این به چندین query فرستاده‌شده به دیتابیس منجر می‌شود — یکی برای خود entity و یکی هر بار که دادهٔ مرتبط آن entity باید بازیابی شود.

#### Eager loading

وقتی entity خوانده می‌شود، دادهٔ مرتبط به‌همراه آن بازیابی می‌شود. این معمولاً به یک query از نوع join منجر می‌شود که همهٔ دادهٔ لازم را بازیابی می‌کند. eager loading را با استفاده از متد `Include` مشخص می‌کنید.

#### Explicit

این شبیه lazy loading است، با این تفاوت که شما دادهٔ مرتبط را صریحاً در کد بازیابی می‌کنید؛ وقتی به یک navigation property دسترسی پیدا می‌کنید به‌طور خودکار رخ نمی‌دهد. دادهٔ مرتبط را دستی بار می‌کنید با گرفتن entry مربوط به object state manager برای یک entity و صدا زدن متد `Collection.Load` برای collectionها یا متد `Reference.Load` برای propertyهایی که یک entity واحد نگه می‌دارند. (در مثال زیر، برای بار کردن navigation property `Administrator` باید `Collection(x => x.Courses)` را با `Reference(x => x.Administrator)` عوض کنید.)

<!-- Start of picture text -->
departments = context.Departments.ToList();<br>foreach (Department d in departments) «<= Query: all Department rows<br>{<br>foreachcontext.Entry(d).Collection(x => x.Courses).Load();Query: Course rows<br>{ (Course ¢ in d.Courses) related to<br>courseList.Add(d.Name + c.Title); Department d<br>t<br>}<br><!-- End of picture text -->

#### Explicit

https://ray.so/s10vNp8

<!-- Start of picture text -->
{<br>blog -Blogs<br>-Single(b -BlogId ab)A<br>. Entry (blog)<br>-Collection(b -Posts)<br>-Load();<br>.Entry (blog)<br>-Reference(b - Owner)<br>-Load();<br>}<br><!-- End of picture text -->

<!-- Start of picture text -->
DbContext \<br>=<br>\ j<br>————— SaveChanges()<br><!-- End of picture text -->

Connected scenario

<!-- Start of picture text -->
Entity Attach r | INSERT.<br>Entity Entity — EntityState.Modified — sare ea<br>Database<br>Entity asco Entity DELETE<br>Disconnected Entities See” On SaveChanges(}<br><!-- End of picture text -->

Disconnected scenario

## Convention In EF

Conventionها قواعد پیش‌فرضی هستند که Entity Framework با آن‌ها یک model بر پایهٔ کلاس‌های domain (entity) شما می‌سازد.

**Nullable Column** — EF Core برای همهٔ propertyهای reference data type و nullable primitive type مثل string، Nullable<int>، decimal? ستون‌های null می‌سازد.

**Not Nullable Column** — EF Core در دیتابیس برای همهٔ propertyهای primary key و propertyهای primitive type مثل int، float، decimal، DateTime و … ستون‌های NotNull می‌سازد.

**PK** — EF Core برای propertyای به نام `Id` یا <mark><Entity Class Name>Id</mark> ~~<mark>_</mark>~~ ستون primary key را می‌سازد (بی‌توجه به حروف بزرگ/کوچک).

<!-- Start of picture text -->
string nvarchar(Max)<br>decimal decimal(18,2)<br>float real<br>byte[] varbinary(Max)<br>datetime datetime<br>bool bit<br>byte tinyint<br>short smallint<br>long bigint<br>double float<br>char No mapping<br>sbyte No mapping (throws exception)<br>object No mapping<br><!-- End of picture text -->

Column DataType

One-to-many convention

<!-- Start of picture text -->
public int Id { get; set; }<br>public string Name { get; set; }<br>public StudentAddress Address { get; set; }<br>}<br>public class StudentAddress<br>{<br>public int StudentAddressId { get; set; }<br>public string Address { get; set; }<br>public string City { get; set; }<br>public string State { get; set; }<br>public string Country { get; set; }<br>public int StudentId { get; set; }<br>public Student Student { get; set; }<br>}<br><!-- End of picture text -->

One-to-One convention


**Configuration in EF** 1. با استفاده از Data Annotation Attributeها ( _<u>System.ComponentModel.DataAnnotations</u>_ .) 2. <mark>—</mark> با استفاده از Fluent API ~~<mark>_</mark>~~

<mark>_</mark> Data Annotation attribute

<!-- Start of picture text -->
it Tent ityTypeConfigurationcessage><br>Configure(EntityTypeBuilder<Message> builder)<br>{<br>builder. ToTable(t => t.HasConment("information about each message"));<br>builder-HasIndex(x => x.SubscriptionId) .HasDatabaseName("IX_Ens_Message(SubscriptionId)");<br>builder<br>Haskey(x => x.Id)<br>IsClustered()<br>HasNane("PK_Ens Message");<br>builder<br>HasOne(x => x.Subscription)<br>WithMany(s => s.Messages)<br>HasConstraintName("FK_Ens Message Ens Subscription");<br>builder<br>Hastany(x => x.NessageStatus)<br>WithOne(s => s.Nessage)<br>HasForeignKey(s => s.MessageId)<br>HasPrincipalkey(x => x.Id)<br>HasConstraintName("FK_Ens_MessageStatus_Ens Message");<br>builder. Property(x => x.Receiver)<br>HasMaxLength(100);<br>builder.Property(m => m.CcmsCode)<br>HasMaxLength(15)<br>IsUnicodeCfalse);<br>builder. Property(m => m.Attributes)<br>HasConversion(Dictionary JsonConversion< 20);<br>}<br>B<br><!-- End of picture text -->

Fluent API

#### Shadow Property

Entity Framework Core نوع تازه‌ای از property را معرفی کرد به نام property «Shadow» که در EF 6.x وجود نداشت.

Shadow propertyها propertyهایی هستند که مستقیماً در کلاس entity شما در .NET تعریف نشده‌اند؛ به‌جایش، آن‌ها را برای نوع entity مشخص در entity data model پیکربندی می‌کنید. می‌توان آن‌ها را در متد `OnModelCreating()` کلاس context پیکربندی کرد.

<!-- Start of picture text -->
context class.<br><!-- End of picture text -->

## Interceptor

در واقع `Interceptor` خودش یک **Extensibility Point** است؛ برای اینکه طراح این را گذاشته تا اگر شما خواستید چیزی را به سیستم اضافه کنید، راحت باشید.

<!-- Start of picture text -->
{<br>DbSet<Author> Authors { 8 a<br>OnModelCreating(ModelBuilder modelBuilder)<br>nt<br>mode Builder. Entity<Author>()<br>.Property<byte[]>("Version")<br>.IsRowVersion();<br>P<br>ip<br>Author<br>{<br>int AuthorId { get; i}<br>string FirstName { get; it<br>string LastName { 5 5 Ip<br>ICollection<Book> Books { ; i}<br>bp<br><!-- End of picture text -->

Shadow Property Example

Change Tracker + Shadow Property <u>Image path</u>

## Relations

- One to One

- One to Many

- Many to Many

**Other Relations Type**

- Owned Type

- Table Splitting

- Table Per Hierarchy

- Table Per Type

- Hierarchical

<!-- Start of picture text -->
id Integer MPI id Integer MPI<br>name Varchar(128) M name Varchar(128) M<br><!-- End of picture text -->

One to One Relation

## Owned Type

یک Owned Type در EF Core یک type است که هویت خود (primary key) را ندارد و نمی‌تواند بدون entity صاحبش وجود داشته باشد.

- معمولاً یک Value Object است (الگوی DDD).

   - a. اگر چیزی بخشی از یک entity باشد و چرخهٔ حیات مستقل نداشته باشد.

   - b. برای اعمال کپسوله‌سازی قوی‌تر

- c. به‌جای ساختن جدول تازه برای هر شیء کوچک، می‌توانید ستون‌هایش را درون جدول والد inline کنید.

- EF آن را در همان جدول صاحبش (`OwnsOne`) یا در یک جدول جدا مرتبط با FK (`OwnsMany`) ذخیره می‌کند.

<!-- Start of picture text -->
[Owned]<br>public class StreetAddress<br>{<br>public string Street { get; set; }<br>public string City { get; set; }<br>}<br>c# & copy<br>public class Order<br>{<br>public int Id { get; set; }<br>public StreetAddress ShippingAddress { get; set; }<br>}<br><!-- End of picture text -->

Owned Type

### What is Table Splitting?

- در EF Core، table splitting یعنی:

   - دو (یا بیشتر) entity type در model دامنهٔ شما به همان سطر جدول دیتابیس نگاشت می‌شوند.

   - همان primary key را به اشتراک می‌گذارند (relationship از نوع one-to-one).

   - EF Core آن‌ها را به‌شکل objectهای جدا در C# materialize می‌کند، اما داده در یک جدول واحد ذخیره می‌شود.

### Why use Table Splitting?

- برای جدا کردن دغدغه‌ها در model دامنه (مثلاً propertyهای core در برابر detail).

- وقتی می‌خواهید یک جدول در DB نگه دارید (برای پرفورمنس، schema قدیمی، یا سادگی).

- وقتی بعضی بخش‌های یک entity اختیاری‌اند، و می‌خواهید فقط وقتی لازم شد بارشان کنید.

- وقتی از DDD پیروی می‌کنید، گاهی یک Aggregate Root را به چند کلاس تقسیم می‌کنید، اما DB یک جدول می‌ماند

Table Splitting

یک جدول را به دو entity نگاشت کنید.

#### TPH

- **TPH** یک **استراتژی inheritance mapping** در EF Core است که در آن:

   - یک **جدول واحد** در دیتابیس داده را برای **کل سلسله‌مراتب وراثت** entityها ذخیره می‌کند.

   - EF یک **ستون discriminator** اضافه می‌کند تا تشخیص دهد هر سطر متعلق به کدام subtype است.

   - همهٔ propertyهای کلاس‌های پایه و مشتق در **یک جدول** تخت می‌شوند.


- یک **جدول واحد** در دیتابیس داده را برای **کل سلسله‌مراتب وراثت** entityها ذخیره می‌کند.

- EF یک **ستون discriminator** اضافه می‌کند تا تشخیص دهد هر سطر متعلق به کدام subtype است.

- همهٔ propertyهای کلاس‌های پایه و مشتق در **یک جدول** تخت می‌شوند.

#### TPT

TPT یک استراتژی inheritance mapping است که در آن:

- هر کلاس در سلسله‌مراتب وراثت جدول خودش را می‌گیرد.

- جدول یک کلاس مشتق فقط propertyهای خاص خودش را ذخیره می‌کند.

- propertyهای مشترک در جدول پایه ذخیره می‌شوند.

- EF هنگام query کردن entityهای مشتق از JOINها استفاده می‌کند.

Table Per Hierarchy vs Table Per Type

Table per Hierarchy (TPH) استراتژی‌ای است که در آن همهٔ کلاس‌های سلسله‌مراتب به یک جدول واحد نگاشت می‌شوند.

جدول شامل ستون‌هایی برای همهٔ propertyهای همهٔ کلاس‌های سلسله‌مراتب است، به‌همراه یک ستون discriminator که برای تعیین type هر سطر به کار می‌رود.

**Composite keys in Entity Framework** — Entity Framework از composite keyها با «DataAnnotations» پشتیبانی نمی‌کند. به‌جایش، باید composite keyها را با Fluent API در متد «OnModelCreating» کلاس «DbContext» خود پیکربندی کنید.

## Database views with Entity Framework

Entity Framework می‌تواند database viewها را به entityها نگاشت کند با رفتار با view به‌شکل یک جدول read-only. می‌توانید از «HasNoKey()» در Fluent API برای پیکربندی view استفاده کنید، چون viewها معمولاً primary key ندارند.

#### How To Connect DB with EF

1. Entityها را بسازید

2. کلاس Context را بسازید

3. از DBContext ارث ببرید

4. Microsoft.EntityFrameworkCore را در لایهٔ DBContext نصب کنید

5. در DBContext از Constructor برای گرفتن option از بیرون استفاده کنید

6. Microsoft.EntityFrameworkCore.Sql را نصب کنید، آن‌جا که می‌خواهید DBOption بسازید

## IQueryable vs IEnumerable

**IEnumerable**: در نظر گرفته شده برای اجرا روی یک collection در حافظه.

**IQueryable**: در نظر گرفته شده برای اجرا روی یک collection «queryable» (مثلاً یک دیتابیس).

وقتی یک list در حافظه داریم، این عبارت LINQ مربوط به `Where` روی interface مربوط به IEnumerable تعریف می‌شود.

از سوی دیگر، وقتی از EF Core برای اتصال به یک دیتابیس استفاده می‌کنیم، این عبارت LINQ مربوط به `Where` در interface مربوط به IQueryable تعریف می‌شود.

**How can you optimize LINQ queries for better performance?**

queryهای LINQ می‌توانند بهینه شوند با:

- استفاده از deferred execution برای پرهیز از ارزیابی‌های غیرلازم.

- پرهیز از enumerate چندبارهٔ collectionها.

- استفاده از «ForEach» به‌جای «Select» برای side-effectها.

- استفاده از «AsParallel()» برای اجرای موازی query در سناریوهای CPU-bound.

**What are the differences between «DbContext» and «ObjectContext» in Entity Framework?**

«DbContext» یک API ساده‌تر و مدرن‌تر است که در Entity Framework 4.1 معرفی شد، با هدف اینکه کار با EF شهودی‌تر باشد. «ObjectContext» بخشی از API قدیمی‌تر EF است و پیچیده‌تر است اما کنترل و customization بیشتری فراهم می‌کند. «DbContext» یک wrapper دور «ObjectContext» است، و بیشتر توسعه‌های جدید باید از «DbContext» استفاده کنند.

**How does Entity Framework handle lazy loading, and what are the potential pitfalls?** — Lazy loading در Entity Framework بارگذاری entityهای مرتبط را تا زمان دسترسی به آن‌ها در کد به تعویق می‌اندازد. این می‌تواند به مسائل کارایی منجر شود اگر درست مدیریت نشود، مثل «مسئلهٔ query مربوط به N+1»، که در آن چندین query به دیتابیس فرستاده می‌شود، یکی برای هر entity مرتبط.

**What is the purpose of the «DbSet» class in Entity Framework?**

«DbSet» نمایان‌گر یک collection از entityها است که می‌توانید از دیتابیس query کنید یا تغییرات را در آن ذخیره کنید. به‌عنوان یک دروازه برای عملیات CRUD در Entity Framework عمل می‌کند و SQL و ساختار دیتابیس زیرین را abstract می‌کند.

**How does Entity Framework handle concurrency, and what are some common strategies for resolving concurrency conflicts?** — Entity Framework از optimistic concurrency control استفاده می‌کند، که در آن دیتابیس قبل از ذخیرهٔ تغییرات برای تعارض بررسی می‌شود. یک استراتژی رایج برای حل تعارض‌های concurrency استفاده از ستون «RowVersion» است، که بررسی می‌شود تا مطمئن شود entity از زمان بازیابی توسط کاربر دیگری تغییر نکرده است.

**How does Entity Framework implement inheritance strategies, and what is the difference between TPH, TPT, and TPC?**

Entity Framework از سه استراتژی inheritance پشتیبانی می‌کند:

- «TPH» (Table Per Hierarchy): همهٔ typeهای سلسله‌مراتب در یک جدول با یک ستون discriminator ذخیره می‌شوند.

- «TPT» (Table Per Type): هر type در سلسله‌مراتب جدول خودش را دارد.

- «TPC» (Table Per Concrete Class): هر type concrete در سلسله‌مراتب جدول خودش را دارد، بدون هیچ جدول کلاس پایهٔ مشترکی.

**How does Entity Framework handle query caching, and how can you control caching behavior?**

Entity Framework به‌طور پیش‌فرض query planها را cache می‌کند اما نتایج query را نه. cache کردن query plan کمک می‌کند از کامپایل دوبارهٔ queryها در اجراهای بعدی پرهیز شود. می‌توانید رفتار cache را با استفاده از compiled queryها یا تنظیم رفتار در سطح application کنترل کنید.
