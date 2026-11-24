





Entity Framework 

###### What is Entity Framework? 

Entity Framework is an object-relational mapper (O/RM) that enables .NET developers to work with a database using .NET objects. It eliminates the need for most of the data-access code that developers usually need to write. 

Entity Framework uses expression trees to convert lambda expressions into raw SQL queries. We can write queries in C# that can execute on a database server without writing raw SQL strings. 



###### **What is an ORM?** 

Object Relational Mapping (ORM) is a technique used in creating a "bridge" between object-oriented programs and, in most cases, relational databases. 

**Popular ORM Tools Popular ORM Tools for Popular ORM Tools for for Java: Python: PHP:** 

- Hibernate 

- Apache OpenJPA 

- EclipseLink 

   - Django ● Laravel 

   - ● web2py ● CakePHP ● ● SQLObject Qcodo 

   - ● SQLAlchemy ● RedBeanPHP 

- Oracle TopLink 

- jOOQ 

- .Net ORMs 1. Entity Framework: Entity Framework is a multi-database objectdatabase mapper. It supports SQL, SQLite, MySQL, PostgreSQL, and Azure Cosmos DB. 2. NHibernate: NHibernate is an open source object relational mapper with tons of plugins and tools to make development easier and faster. 3. Dapper: Dapper is a micro-ORM. It is mainly used to map queries to objects. This tool doesn't do most of the things an ORM tool would do like SQL generation, caching results, lazy loading, and so on. 4. Base One Foundation Component Library (BFC): BFC is a framework for creating networked database applications with Visual Studio and DBMS 

- <mark>_</mark> software from Microsoft, Oracle, IBM, Sybase, and MySQL 

Some History Entity Framework was first released in 2008 as part of the .NET Framework. Since then it has gone through several evolutions: ● The first version of Entity Framework and Entity Framework 4 are fully contained in the .NET Framework ● Entity Framework 4.1, 4.2, 4.3, and 5.0 have some code in the .NET Framework, and some code shipped as NuGet packages ● Entity Framework 6.0, 6.1, 6.2, 6.3, 6.4, and 6.5 are shipped entirely as NuGet packages ● Entity Framework Core (all versions) is an entirely separate codebase and ships <mark>_</mark> as NuGet packages 

- Database A database is an organized collection of structured information, or data, typically stored electronically in a computer system. A database is usually controlled by a database management system (DBMS). Together, the data and the DBMS, along with the applications that are associated with them, 

- <mark>_</mark> are referred to as a database system, often shortened to just database. 

What is Structured Query Language (SQL)? SQL is a programming language used by nearly all relational databases to <mark>_</mark> query, manipulate, and define data, and to provide access control. 

Types of databases -Part 01 Relational databases: Relational databases became dominant in the 1980s. Items in a relational database are organized as a set of tables with columns and rows. Relational database technology provides the most efficient and flexible way to access structured information. Object-oriented databases: Information in an object-oriented database is represented in the form of objects, as in object-oriented programming. Distributed databases: A distributed database consists of two or more files located in different sites. The database may be stored on multiple computers, located in the same physical location, or scattered over different networks. Data warehouses: A central repository for data, a data warehouse is a type of <mark>_</mark> database specifically designed for fast query and analysis. 

Types of Databases - Part02 NoSQL databases: A NoSQL, or non relational database, allows unstructured and semistructured data to be stored and manipulated (in contrast to a relational database, which defines how all data inserted into the database must be composed). NoSQL databases grew popular as web applications became more common and more complex. ● Graph databases: A graph database stores data in terms of entities and the relationships between entities. ● OLTP databases: An OLTP database is a speedy, analytic database designed for large numbers of transactions performed by <mark>_</mark> multiple users. 

Types of Databases - Part03 

Open source databases: An open source database system is one whose source code is open source; such databases could be SQL or NoSQL databases. 

Cloud databases: A cloud database is a collection of data, either structured or unstructured, that resides on a private, public, or hybrid cloud computing platform. There are two types of cloud database models: traditional and database as a service (DBaaS). With DBaaS, administrative tasks and maintenance are performed by a service provider. 

Types of Databases - Part04 Multi-model database: Multi-model databases combine different types of database models into a single, integrated back end. This means they can accommodate various data types. Document/JSON database: Designed for storing, retrieving, and managing document-oriented information, document databases are a modern way to store data in JSON format rather than rows and columns. Self-driving databases: The newest and most groundbreaking type of database, self-driving databases (also known as autonomous databases) are cloud-based and use machine learning to automate database tuning, security, backups, updates, and other routine management tasks traditionally performed by <mark>_</mark> database administrators. 

###### How is Data stored in SQL database? 

Data in tables is stored in row and column format at the logical level, but physically it stores data in something called data pages. A data page is the fundamental unit of data storage in SQL Server and it is 8KB in size. When we insert any data in to a SQL Server database table, it saves that data to a series of 8 KB data pages. 



<!-- Start of picture text -->
& iN iN IN &<br>DataPage ||<———> ||Jf DataPage |<—J—ffJ] DataPage J]¢—JJ—]] DataPage J|¢—J Jj DP a tage<br>8 KB 8 KB 8 KB 8 KB 8 KB<br><!-- End of picture text -->

###### Data in SQL Server is stored in a tree like structure 

- EmployeeId is the primary key column 

- So by default, a clustered index on this EmployeeId column is created 

- This means the data that is physically stored in the database is sorted by EmployeeId column 



<!-- Start of picture text -->
1 Mark mark@pragimtech.com<br>2 John john@pragimtech.com<br>3 Sara sara@pragimtech.com<br>4 Mary mary@pragimtech.com<br>5 Dave dave@pragimtech.com<br>1200 Steve steve@pragimtech.com<br><!-- End of picture text -->



<!-- Start of picture text -->
prot one-------------------] Index |-------------------------4<br>H =— HH<br>H<br>H<br>11<br>t<br>Intermediate Levels + ‘ +<br>Rows Rows Rows<br>[| et<br>=}——_{=}---=)<br>Data Data Data<br>= = = =<br>1-200 201 - 400 401 - 600 601 - 800 801 - 1000 1001 - 1200<br>Data Pages - 8KB (Leaf Pages or Leaf Nodes)<br><!-- End of picture text -->

Where is the data actually stored 



How SQL Server finds a row by ID 







Create First App With EF 



<!-- Start of picture text -->
ry | Translates<br>‘ a al LING@-to-entities<br>2 oe ae Queries to SQL<br>Sana and executes it<br>Changes to Database<br>| Tracks Saves Changes<br>(in cee<br><!-- End of picture text -->



<!-- Start of picture text -->
LENG Query readyprocessed to be<br>is Processed by the<br>by BF database provider, The database provide A query is sent<br>identities, Ree heentranslatiect crortieteincatnce!<br>which parts, sie to database-specific oer ars<br>Cvaluated in suery language seb reterrest<br>the database<br>The result is ready to be<br>passed to processed<br>database by the<br>provider database provider<br>query are translated coneA theis \<br>| to database-specific database and the<br>\ query language cesult set retumed<br>i Next Page |<br><!-- End of picture text -->

DbContext LifeTime By default, Entity Framework contexts are added to the service container using the <u>scoped lifetime because web app database operations are normally</u> scoped to the client request. To use a different lifetime, specify the lifetime by using an <u>AddDbContext overload. Services of a given lifetime shouldn't use a</u> database context with a lifetime that's shorter than the service's lifetime. ~~<mark>pS</mark>~~ 

###### When queries are executed 

- Iterating the results in a for loop 

● Using an operator such as ToList, ToArray, Single, Count, or the equivalent async overloads 



Step by step (Console Application) 1. First step create console app project (dotnet new console) 2. Install > dotnet add package Microsoft.EntityFrameworkCore.SqlServer (for sql commands) 3. Install > dotnet add package Microsoft.EntityFrameworkCore.Tools (for ?) 4. Create your models (Entity) 5. Create your custom DbContext and inherit it from DbContext Class 6. Add Dbset 7. Add OnConfiguring models a. <mark>protected override void OnConfguring(DbContextOptionsBuilder</mark> i <mark>optionsBuilder){}</mark> 8. Add migration a. <mark>dotnet ef  migrations add CreateDatabase</mark> 9. Update Database a. ~~<mark>—</mark>~~ <mark>dotnet ef database update</mark> 

Step by step (Web API) 1. First step create web app project 2. Install > dotnet add package Microsoft.EntityFrameworkCore.SqlServer (for sql commands) 3. Install > dotnet add package Microsoft.EntityFrameworkCore.Tools (for ?) 4. Create your models 5. Create your custom DbContext and inherit it from DbContext Class 6. Add Dbset 7. Add OnConfiguring models a. <mark>protected override void OnConfguring(DbContextOptionsBuilder optionsBuilder){}</mark> i 8. Add migration a. <mark>dotnet ef  migrations add CreateDatabase</mark> 9. Update Database a. <mark>dotnet ef database update</mark> ~~<mark>—</mark>~~ 

- DBContext An instance of <mark>DbContext</mark> represents a session with the database which can be used to query and save instances of your entities to a database. <mark>DbContext</mark> is a combination of the Unit Of Work and Repository patterns. 1. Manage database connection 2. Configure model & relationship 

- 3. Querying database 4. Saving data to the database 5. Configure change tracking 

- 6. Caching 7. 

- ~~<mark>p</mark>~~ Transaction management <mark>S</mark> 

DbSet<TEntity> We can turn domain classes into entities by specifying them as <mark>DbSet<TEntity></mark> type properties. This will allow Entity Framework to track their changes and perform CRUD operations accordingly. LINQ queries against a <mark>DbSet<TEntity></mark> will be translated into queries ~~<mark>=</mark>~~ against the database. <mark>|</mark> 

Database schema 1. Using the <mark>EnsureCreated()</mark> method 2. ~~<mark>_</mark>~~ Using Migration API 

## Tracking Changes in EF 

The DbContext in Entity Framework Core includes the ChangeTracker property of type <mark>ChangeTracker</mark> class which is responsible of tracking the state of each entity retrieved using the <mark>DbContext</mark> instance. 

● Added 

- Modified 

● Deleted 

- Unchanged 

● Detached 

EF Migration 

Migration is a way to keep the database schema in sync with the EF Core model by preserving data. 



Adding a Migration To use EF Core Migrations API, we need to install the NuGet package . <mark>Microsoft.EntityFrameworkCore.Tools</mark> ● add-migration dbInit ● ~~<mark>p</mark>~~ dotnet ef migrations add dbInit <mark>S</mark> 

- Migration Folder The <mark>Add-Migration</mark> command does not create the database. It just creates the two snapshot files in the Migrations folder. 1. <timestamp>_<Migration Name>.cs: The main migration file which includes migration operations in the <mark>Up()</mark> and <mark>Down()</mark> methods. The <mark>Up()</mark> method includes the code for creating DB objects and the <mark>Down()</mark> method includes code for removing DB objects. 

- 2. <contextclassname>ModelSnapshot.cs: A snapshot of your current model. This is used to determine what changed when creating the 

- <mark>[</mark> ~~<u><mark>=</mark></u>~~ next migration. ~~<mark>=</mark>~~ <u>-|</u> 

- Update database ● update-database -verbose ● dotnet ef database update 

- The <mark>-verbose</mark> option shows the logs while creating the database. It creates a database with the name and location specified in the connection string in the <mark>UseSqlServer()</mark> method. It creates a table for each entity, <mark>Student</mark> and <mark>Grade)</mark> . It also creates <mark>_EFMigrationHistory</mark> table that stores history of 

- ~~<mark>pS</mark>~~ migrations applied overtime. 

## Generate SQL Script 

It is recommended to deploy migrations to a production database is by generating SQL scripts. 



# Saving Data ● Connected ● <mark>_</mark> Disconnected 

Give configuration to DBContext 

1. OnConfiguration 

2. Constructor 

3. In IoC container 

Declare class as Entity for DB 

1. DbSet<T> 

2. OnModelCreating 

3. Navigation Property 

## Fluent Validation 

1. Model-Wide configuration: در سطح کل اپ 2. Type Configuration: در سطح انتیتی 3. Property Configuration: در سطح پراپرتی 



## Ef State 

> <mark>`context.Entry(x).State` Pe</mark> 



<!-- Start of picture text -->
| Aumaatanetied | UPDATE=—|<br>EntityState.Deleted<br>ae<br>Entity State in Entity Framework<br><!-- End of picture text -->

##### CSharp Data Types mapping SQl Server Data Type 

<u>htps://learn.microsoft .com/ent</u> -us/dotnet/framework/data/adonet/sql-server-data-type-mappings 



## Querying 

●Eager loading 

●Explicit loading -> _deferred loading_ 

●Select Loading 

●Lazy Loading -> _deferred loading_ 



###### Lazy loading 

When the entity is first read, related data isn't retrieved. However, the first time you attempt to access a navigation property, the data required for that navigation property is automatically retrieved. This results in multiple queries sent to the database — one for the entity itself and one each time that related data for the entity must be retrieved. 



#### Eager loading 

When the entity is read, related data is retrieved along with it. This typically results in a single join query that retrieves all of the data that's needed. You specify eager loading by using the `Include` method. 



#### Explicit 

This is similar to lazy loading, except that you explicitly retrieve the related data in code; it doesn't happen automatically when you access a navigation property. You load related data manually by getting the object state manager entry for an entity and calling the `Collection.Load` method for collections or the `Reference.Load` method for properties that hold a single entity. (In the following example, if you wanted to load the Administrator navigation property, you'd replace `Collection(x => x.Courses)` with `Reference(x => x.Administrator)` .) 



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

Conventions are default rules using which Entity Framework builds a model based on your domain (entity) classes. 



Nullable Column EF Core creates null columns for all reference data type and nullable primitive type properties e.g. string, Nullable<int>, decimal?. Not Nullable Column EF Core creates NotNull columns in the database for all primary key properties, and primitive type properties e.g. int, float, decimal, DateTime etc.. PK Id or EF Core will create the primary key column for the property named <mark><Entity Class Name>Id</mark> ~~<mark>_</mark>~~ (case insensitive). 



<!-- Start of picture text -->
string nvarchar(Max)<br>decimal decimal(18,2)<br>float real<br>byte[] varbinary(Max)<br>datetime datetime<br>bool bit<br>byte tinyint<br>short smallint<br>long bigint<br>double float<br>char No mapping<br>sbyte No mapping (throws exception)<br>object No mapping<br><!-- End of picture text -->

Column DataType 



One-to-many convention 



<!-- Start of picture text -->
public int Id { get; set; }<br>public string Name { get; set; }<br>public StudentAddress Address { get; set; }<br>}<br>public class StudentAddress<br>{<br>public int StudentAddressId { get; set; }<br>public string Address { get; set; }<br>public string City { get; set; }<br>public string State { get; set; }<br>public string Country { get; set; }<br>public int StudentId { get; set; }<br>public Student Student { get; set; }<br>}<br><!-- End of picture text -->

One-to-One convention 

Configuration in EF 1. By using Data Annotation Attributes ( _<u>System.ComponentModel.DataAnnotations</u>_ .) 2. <mark>—</mark> By using Fluent API ~~<mark>_</mark>~~ 

<mark>_</mark> Data Annotation attribute 



<!-- Start of picture text -->
it Tent ityTypeConfigurationcessage><br>Configure(EntityTypeBuilder<Message> builder)<br>{<br>builder. ToTable(t => t.HasConment("information about each message"));<br>builder-HasIndex(x => x.SubscriptionId) .HasDatabaseName("IX_Ens_Message(SubscriptionId)");<br>builder<br>Haskey(x => x.Id)<br>IsClustered()<br>HasNane("PK_Ens Message");<br>builder<br>HasOne(x => x.Subscription)<br>WithMany(s => s.Messages)<br>HasConstraintName("FK_Ens Message Ens Subscription");<br>builder<br>Hastany(x => x.NessageStatus)<br>WithOne(s => s.Nessage)<br>HasForeignKey(s => s.MessageId)<br>HasPrincipalkey(x => x.Id)<br>HasConstraintName("FK_Ens_MessageStatus_Ens Message");<br>builder. Property(x => x.Receiver)<br>HasMaxLength(100);<br>builder.Property(m => m.CcmsCode)<br>HasMaxLength(15)<br>IsUnicodeCfalse);<br>builder. Property(m => m.Attributes)<br>HasConversion(Dictionary JsonConversion< 20);<br>}<br>B<br><!-- End of picture text -->

Fluent API 

#### Shadow Property 

Entity Framework Core introduced a new type of property called "Shadow" property which was not exist in EF 6.x. 

Shadow properties are the properties that are not defined in your .NET entity class directly; instead, you configure it for the particular entity type in the entity data model. They can be configured in the OnModelCreating() method of the context class. 



<!-- Start of picture text -->
context class.<br><!-- End of picture text -->

## Interceptor 

. برای اینکه طراح این رو گذاشته تا اگر شما خواسنید هست Extensebility Point خودش یک Interceptor در واقع . چیزی رو به سیستم اضافه کنید راحت باشید 





<!-- Start of picture text -->
{<br>DbSet<Author> Authors { 8 a<br>OnModelCreating(ModelBuilder modelBuilder)<br>nt<br>mode Builder. Entity<Author>()<br>.Property<byte[]>("Version")<br>.IsRowVersion();<br>P<br>ip<br>Author<br>{<br>int AuthorId { get; i}<br>string FirstName { get; it<br>string LastName { 5 5 Ip<br>ICollection<Book> Books { ; i}<br>bp<br><!-- End of picture text -->

Shadow Property Example 

Change Tracker + Shadow Property <u>Image path</u> 



## Relations 

● One to One 

● One to Many 

● Many to Many 

Other Relations Type 

● Owned Type 

● Table Splitting 

● Table Per Hierarchy 

● Table Per Type 

● Hierarchical 



<!-- Start of picture text -->
id Integer MPI id Integer MPI<br>name Varchar(128) M name Varchar(128) M<br><!-- End of picture text -->

One to One Relation 

## Owned Type 

An Owned Type in EF Core is a type that does not have its own identity (primary key) and cannot exist without its owner entity. 

- It is typically a Value Object (DDD pattern). 

   - a. If something is part of an entity and has no independent lifecycle. 

   - b. To enforce stronger encapsulation 

- c. Instead of creating a new table for every small object, you can inline its columns into the parent table. 

- ● EF will store it in the same table as the owner (OwnsOne) or in a separate table linked by FK (OwnsMany). 





<!-- Start of picture text -->
[Owned]<br>public class StreetAddress<br>{<br>public string Street { get; set; }<br>public string City { get; set; }<br>}<br>c# & copy<br>public class Order<br>{<br>public int Id { get; set; }<br>public StreetAddress ShippingAddress { get; set; }<br>}<br><!-- End of picture text -->

Owned Type 

### What is Table Splitting? 

- In EF Core, table splitting means: 

   - Two (or more) entity types in your domain model map to the same database table row. 

   - They share the same primary key (one-to-one relationship). 

   - EF Core materializes them as separate objects in C#, but the data is stored in a single table. 

### Why use Table Splitting? 

- To separate concerns in your domain model (e.g., core vs. detail properties). 

- When you want to keep one table in the DB (for performance, legacy schema, or simplicity). 

- When some parts of an entity are optional, and you want to load them only when needed. 

- When following DDD, sometimes you split an Aggregate Root into multiple classes, but DB stays one 

Table Splitting 

map one table into two entities. 



#### TPH 

- **TPH** is an **inheritance mapping strategy** in EF Core where: 

   - A **single table** in the database stores data for an **entire inheritance hierarchy** of entities. 

   - EF adds a **discriminator column** to distinguish which subtype each row belongs to. 

   - All properties from the base and derived classes are flattened into **one table** . 



#### TPT 

TPT is an inheritance mapping strategy where: 

- Each class in the inheritance hierarchy gets its own table. 

- The table for a derived class only stores its specific properties. 

- Common properties are stored in the base table. 

- EF uses JOINs when querying derived entities. 

Table Per Hierarchy vs Table Per Type 

Table per Hierarchy (TPH) is a strategy where all the classes in the . hierarchy are mapped to a single table 

The table contains columns for all the properties of all the classes in the hierarchy, as well as a discriminator column that is used to determine the type of each row. 



Composite keys in Entity Framework Entity Framework does not support composite keys using ‘DataAnnotations‘. Instead, you must configure composite keys using the Fluent API in the ‘OnModelCreating‘ method of your ‘DbContext‘. 



## Database views with Entity Framework 

Entity Framework can map database views to entities by treating the view as a read-only table. You can use ‘HasNoKey()‘ in Fluent API to configure the view since views typically do not have primary keys. 



#### How To Connect DB with EF 

1. Create Entities 

2. Create Context Class 

3. Inherit from DBContext 

4. Install Microsoft.EntityFrameworkCore in DBContext Layer 

5. Use Constructor in DBContext for get option from outside 

6. Install Microsoft.EntityFrameworkCore.Sql Where you want to create DBOption 

## IQueryable vs IEnumerable 

IEnumerable: intended to be run against an in memory collection. 

IQueryable: intended to be run against a “queryable” collection (ex. a database). 

When we have an in memory list, this Where LINQ statement is defined on the IEnumerable interface. 

On the other hand, when we are using EF Core to connect to a database, this Where LINQ statement is defined in the IQueryable interface. 



How can you optimize LINQ queries for better performance? 

LINQ queries can be optimized by: 

- Using deferred execution to avoid unnecessary evaluations. 

- Avoiding multiple enumerations of collections. 

- Using ‘ForEach‘ instead of ‘Select‘ for side effects. 

- Using ‘AsParallel()‘ for parallel query execution in CPU-bound scenarios. 

What are the differences between ‘DbContext‘ and ‘ObjectContext‘ in Entity Framework? 

‘DbContext‘ is a simpler and more modern API introduced in Entity Framework 4.1, designed to make working with EF more intuitive. ‘ObjectContext‘ is part of the older EF API and is more complex but offers greater control and customization. ‘DbContext‘ is a wrapper around ‘ObjectContext‘, and most new development should use ‘DbContext‘. 

How does Entity Framework handle lazy loading, and what are the potential pitfalls? Lazy loading in Entity Framework delays the loading of related entities until they are accessed in code. This can lead to performance issues if not managed properly, such as the "N+1 query problem," where multiple queries are sent to the database, one for each related entity. 



What is the purpose of the ‘DbSet‘ class in Entity Framework? 

‘DbSet‘ represents a collection of entities that you can query from the database or save changes to. It acts as a gateway for CRUD operations in Entity Framework, abstracting the underlying SQL and database structure. 



How does Entity Framework handle concurrency, and what are some common strategies for resolving concurrency conflicts? Entity Framework handles concurrency using optimistic concurrency control, where the database is checked for conflicts before changes are saved. A common strategy to resolve concurrency conflicts is to use a ‘RowVersion‘ column, which is checked to ensure that the entity hasn’t been modified by another user since it was retrieved. 



How does Entity Framework implement inheritance strategies, and what is the difference between TPH, TPT, and TPC? 

Entity Framework supports three inheritance strategies: 

- ‘TPH‘ (Table Per Hierarchy): All types in the hierarchy are stored in a single table with 

a discriminator column. 

- ‘TPT‘ (Table Per Type): Each type in the hierarchy has its own table. 

- ‘TPC‘ (Table Per Concrete Class): Each concrete type in the hierarchy has its own 

table without any shared base class table. 

How does Entity Framework handle query caching, and how can you control caching behavior? 

Entity Framework caches query plans but not query results by default. Query plan caching helps avoid recompiling queries on subsequent executions. You can control caching behavior by using compiled queries or adjusting the behavior at the application level. 



