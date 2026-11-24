REST API with ASP.NET Core

API
API مخفف Application Programming Interface است و با عنوان رابط برنامه نویسی کاربردی ترجمه می‌شود. یک API مجموعه‌ای از قواعد و دستورالعمل‌هایی است که از طریق نرم‌افزارها و یا اجزای مختلف یک برنامه با همدیگر ارتباط برقرار می‌کنند. همانطور که از اسم کامل API هم مشخص است، وظیفه آن اتصال دو شئ یا موجودیت مختلف به یکدیگر است. برخی اوقات از API به عنوان یک قرارداد بین ارائه دهنده اطلاعات و کاربر اطلاعات یاد می‌شود.


API Protocols (or API Styles) 
𝟭. 𝗚𝗿𝗮𝗽𝗵𝗤𝗟: Imagine a flexible way to request specific data from an API. That's GraphQL! It allows developers to tailor responses and optimize performance.
𝟮. 𝗪𝗲𝗯𝗵𝗼𝗼𝗸𝘀: Think of instant updates and notifications between systems. Webhooks use HTTP callbacks to make this happen, keeping everything in sync.
𝟯. 𝗥𝗘𝗦𝗧: This is the classic API design, built on simplicity and statelessness. It's the foundation for countless web applications and services.
𝟰. 𝗦𝗲𝗿𝘃𝗲𝗿-𝗦𝗲𝗻𝘁 𝗘𝘃𝗲𝗻𝘁𝘀 (𝗦𝗦𝗘): Experience real-time data updates with SSE. This lightweight protocol is ideal for dynamic content and instant information.
𝟱. 𝗘𝗹𝗲𝗰𝘁𝗿𝗼𝗻𝗶𝗰 𝗗𝗮𝘁𝗮 𝗜𝗻𝘁𝗲𝗿𝗰𝗵𝗮𝗻𝗴𝗲 (𝗘𝗗𝗜): Standardizes the exchange of business documents, making transactions smoother and faster.

API Protocols-2
𝟲. 𝗘𝘃𝗲𝗻𝘁-𝗗𝗿𝗶𝘃𝗲𝗻 𝗔𝗿𝗰𝗵𝗶𝘁𝗲𝗰𝘁𝘂𝗿𝗲 (𝗘𝗗𝗔): Systems communicate through events in this model, making them loosely coupled and scalable.
𝟳. 𝗪𝗲𝗯𝘀𝗼𝗰𝗸𝗲𝘁𝘀: Imagine real-time chat applications or collaborative editing. Websockets enable this by allowing two-way communication between clients and servers.
𝟴. 𝗦𝗶𝗺𝗽𝗹𝗲 𝗢𝗯𝗷𝗲𝗰𝘁 𝗔𝗰𝗰𝗲𝘀𝘀 𝗣𝗿𝗼𝘁𝗼𝗰𝗼𝗹 (𝗦𝗢𝗔𝗣): This protocol defines a set of structured rules for communication, making it reliable and secure for specific scenarios.
𝟵. 𝗴𝗥𝗣𝗖 (𝗥𝗲𝗺𝗼𝘁𝗲 𝗣𝗿𝗼𝗰𝗲𝗱𝘂𝗿𝗲 𝗖𝗮𝗹𝗹𝘀): High-performance and efficient, gRPC uses protocol buffers to facilitate faster communication between services.
𝟭𝟬. 𝗠𝗲𝘀𝘀𝗮𝗴𝗲 𝗤𝘂𝗲𝘂𝗶𝗻𝗴 𝗧𝗲𝗹𝗲𝗺𝗲𝘁𝗿𝘆 𝗧𝗿𝗮𝗻𝘀𝗽𝗼𝗿𝘁 (𝗠𝗤𝗧𝗧): This lightweight protocol excels in scenarios like IoT devices and low-latency communication.
𝟭𝟭. 𝗔𝗱𝘃𝗮𝗻𝗰𝗲𝗱 𝗠𝗲𝘀𝘀𝗮𝗴𝗲 𝗤𝘂𝗲𝘂𝗶𝗻𝗴 𝗣𝗿𝗼𝘁𝗼𝗰𝗼𝗹 (𝗔𝗠𝗤𝗣): Versatile and feature-rich, AMQP is ideal for building scalable and robust messaging systems.

API Use Case- Part01: 
🟣 REST (Representational State Transfer): An architectural style for designing networked applications, using HTTP requests to access and use data.
Building web services that are lightweight, maintainable, and scalable.
Integrating different systems or technologies in a flexible manner.
🟣 GraphQL: A query language for your API, allowing clients to request exactly the data they need.
Developing applications that require real-time data updates and complex, nested queries.
Enhancing the performance of mobile applications by reducing the need for multiple API requests.

API Use Case- Part02: 
🟣 SOAP (Simple Object Access Protocol):A protocol for exchanging structured information in web services, using XML.
Implementing web services with high security and transactional reliability.
Enterprise-level web services where ACID compliance and robustness are necessary.
🟣 gRPC (gRPC Remote Procedure Calls): A high-performance, open-source universal RPC framework developed by Google.
Microservices architectures where efficient communication between services is crucial.
Streaming data between clients and servers in real-time applications.

API Use Case- Part03: 
🟣 WebSockets: A communication protocol providing full-duplex communication channels over a single TCP connection.
Building real-time, interactive applications like chat systems and live sports updates.
Implementing notifications and real-time feeds in web applications.
🟣 MQTT (Message Queuing Telemetry Transport): A lightweight messaging protocol designed for low-bandwidth, high-latency or unreliable networks.
Internet of Things (IoT) applications, where devices need to communicate under bandwidth constraints.
Messaging in mobile applications where network bandwidth is limited or variable.




What is REST !
REST is an architectural concept of data representation.
کلمه REST مخفف عبارت Representational State Transfer و به معنی انتقال حالت بازنمایی است.
REST مجموعه‌ای از دستورات معماری است و نمی‌توان آن را یک پروتکل یا استاندارد دانست. طراحان API می‌توانند با استفاده از روش‌های مختلفی از REST استفاده کنند.
What is RestFul Api !
REST API که با نام RESTful API نیز شناخته می‌شود یک API یا رابط برنامه نویسی کاربردی است که مطابق با سبک معماری REST است و امکان ارتباط با وب سرویس‌های RESTful را به شما می‌دهد.

HTTP
The HyperText Transfer Protocol (HTTP) is a network protocol for exchanging Data between clients and servers .

کاربرد اصلی HTTP :
HTTP پایه و اساس دنیای وب است . هر بار که شما وارد یک وب‌سایت می‌شوید (برای مثال google.com)، مرورگر شما از طریق HTTP یک درخواست به سرور ارسال می‌کند و سرور نیز پاسخ‌هایی مانند صفحات HTML، تصاویر، و یا فایل‌های دیگر را بازمی‌گرداند.


Characteristics of HTTP
It is stateless: This means that after sending a  request to the server and receiving the response, neither the client nor the server retains any information on the exchanged request.
It is connectionless: An HTTP connection is open between the client and the server. Once the client has received the response from the server, the connection is closed, and the connection between the two systems is not permanent.
It is independent of the media, that is, the server can transmit any media as long as the client and the server “agree” on exchanging the content. (I will return to this when I discuss headers.)
Json, Image, xml

An overview of HTTP : 
HTTP is a protocol for fetching resources such as HTML documents.
 It is the foundation of any data exchange on the Web and it is a client-server protocol, which means requests are initiated by the recipient, usually the Web browser. A complete document is typically constructed from resources such as text content, layout instructions, images, videos, scripts, and more.
Clients and servers communicate by exchanging individual messages (as opposed to a stream of data). The messages sent by the client are called requests and the messages sent by the server as an answer are called responses.


Designed in the early 1990s, HTTP is an extensible protocol which has evolved over time.
 It is an application layer protocol that is sent over TCP, or over a TLS-encrypted TCP connection, though any reliable transport protocol could theoretically be used. => توضیح اسلاید بعد .
Due to its extensibility, it is used to not only fetch hypertext documents, but also images and videos or to post content to servers, like with HTML form results. HTTP can also be used to fetch parts of documents to update Web pages on demand.

 توضیح : It is an application layer protocol that is sent over TCP, or over a TLS-encrypted TCP connection, though any reliable transport protocol could theoretically be used.
این یک «پروتکل لایه‌ی کاربرد» است که معمولاً از طریق TCP یا از طریق TCP رمزنگاری‌شده با TLS فرستاده می‌شود، هرچند به‌صورت نظری می‌توان از هر پروتکل انتقالی قابل‌اعتماد دیگری هم استفاده کرد .

 TCP یا   Transmission Control Protocol : یک روش استاندارد برای ارسال مطمئن داده در اینترنت است. تضمین می‌کند که داده‌ها کامل و به ترتیب برسند .
 TLS-encrypted TCP : همون TCP هست ولی با لایه امنیتی TLS که اطلاعات رو رمزنگاری می‌کنه تا جلوی دزدیده شدن یا تغییر داده‌ها گرفته بشه. (مثل وقتی که آدرس سایت با https شروع می‌شه) .


پروتکل HTTP در کدام یک از انواع مختلف API 
از نظر معماری یا سبک طراحی 
(REST, GraphQL, Webhooks . … )
 استفاده می شود ؟ 



SOAP
بله، معمولاً از HTTP استفاده می‌کند (مثلاً از POST برای ارسال پیام XML) ، اما الزاماً محدود به HTTP نیست. می‌تواند روی پروتکل‌هایی مثل SMTP هم کار کند.
GraphQL بله، معمولاً از HTTP استفاده می‌کند (بخصوص با متدهای POST یا GET). دقیقاً مثل REST، ولی ساختار درخواست و پاسخ متفاوت است.



gRPCنه مستقیماً از HTTP استفاده نمی‌کند، بلکه از HTTP/2 استفاده می‌کند. gRPC روی HTTP/2 ساخته شده و از ویژگی‌هایی مثل multiplexing و streaming بهره می‌برد. پیام‌ها هم به جای JSON، با فرمت فشرده‌تری به نام Protocol Buffers ارسال می‌شوند.
WebSocketدر ابتدا از HTTP استفاده می‌کند، اما بعد از handshake اولیه، ارتباط به یک پروتکل متفاوت به نام WebSocket تغییر می‌کند که یک ارتباط دائم، دوطرفه و full-duplex برقرار می‌کند.


What is Protocol : 
A protocol generally refers to a set of rules or standards that define how data or information is exchanged between systems, devices, or software. It ensures that communication happens in a standardized, predictable way, enabling different systems to work together efficiently .

Think of a protocol as a language that two devices agree to use so they can understand each other and exchange information correctly .



Different types of Protocols depending on the context :


Networking Protocols: 
These are rules that govern communication over a network. They define how data is transmitted between devices, ensuring that the data reaches the right destination correctly. Examples include:
HTTP (HyperText Transfer Protocol): Used for web browsing.
FTP (File Transfer Protocol): Used for transferring files.
TCP/IP (Transmission Control Protocol/Internet Protocol): The foundational protocol of the internet.



2. Communication Protocols: 
These are rules that allow devices or systems to exchange information in a structured way. In this case, protocols define the format, timing, and sequence of messages exchanged. Examples include:
Bluetooth: A protocol for short-range wireless communication between devices.
Wi-Fi: A protocol for wireless networking.


3. Security Protocols: 
These protocols are designed to ensure secure communication, often encrypting the data being exchanged to prevent unauthorized access. Examples include:
SSL/TLS (Secure Sockets Layer / Transport Layer Security): Used to secure communication on the internet.
IPSec (Internet Protocol Security): Ensures secure communication at the network layer.


4. Application Protocols:
 These are protocols used by software applications to communicate with one another. Examples include:
SMTP (Simple Mail Transfer Protocol): Used for sending emails.
POP3 (Post Office Protocol 3): Used for retrieving emails.


URI, URL, and More

Difference between URL & URI
The difference between the two is subtle and little known to developers. A URI defines a resource’s identity, while the URL links a resource to a specific access method defined by the Scheme. In the subsection “URI,” I always gave the same example using the http Scheme value, which invokes HTTP. A URL allows invoking other protocols such as
File Transfer Protocol: The Scheme value is ftp.
Gopher protocol: The Scheme value is gopher.
Electronic email protocol: The Scheme value is mailto.
Usenet protocol: The Scheme value is news.
 NNTP: The Scheme value is nntp.
Telnet protocol: The Scheme value is telnet.
Wide Area Information Server protocol: The Scheme value is wais.
Host-specific file names protocol: The Scheme value is file.
Prospero Directory Service protocol: The Scheme value is prospero.

تفاوت URI و URL
URI (Uniform Resource Identifier)
هویت یک منبع را مشخص می‌کند
فقط می‌گوید “این منبع کیست” ولی نمی‌گوید “چطور بهش دسترسی پیدا کنی”
مثل شماره ملی یک شخص
مثال:
urn:isbn:0-486-27557-4
این یک کتاب را شناسایی می‌کند، ولی نمی‌گوید از کجا بگیریش.

URL (Uniform Resource Locator)
مکان و روش دسترسی به منبع را مشخص می‌کند
می‌گوید “این منبع کجاست و با چه پروتکلی بهش دسترسی پیدا کنی”
مثل آدرس خانه + نوع حمل‌ونقل (ماشین، اتوبوس، …)
مثال:
http://example.com/book.pdf
این می‌گوید: “از طریق پروتکل HTTP به این آدرس برو و فایل رو بگیر”

HTTP Verbs

1xx: They are purely informational.
2xx: They express that the server received and processed the request successfully.
3xx: They inform the client that the server has proceeded to a redirection, that is, the resource is not at the address indicated, but that the request will be redirected there automatically.
4xx: They mean the request (client-side) is malformed and/or the client (the end user) probably made an input error in their request. 4xx are errors that the client can fix.
5xx: They tell the client that the request on the server has not been completed due to an error.
Status

Request Headers
Like HTTP status codes, request headers are divided into classes, five 
exactly:
Controls headers
Conditional headers
Content Negotiation headers
Authentication credentials headers
Request context headers

Response Headers
There are four response header classes. Here they are:
Control Data headers
Validator header fields
Authentication Challenges headers
Response Context headers

ASP.NET Core
ASP.NET Core is a cross-platform, high-performance, open-source framework for building modern, cloud-enabled, Internet-connected apps.
Ability to host on the following:
Kestrel
IIS
HTTP.sys
Nginx
Apache
Docker

Contents
Program.cs
Dependency injection (services)
Middleware
Host
Servers
Configuration
Environments
Logging
Routing
Routing
Error handling
Make HTTP requests
Content root
Web root
Additional resources

تبدیل یک Class به Control یی برای رسیدن به مفهوم Restful
در مرحله اول یک کلاس می سازیم که نام آن با Controller تمام میشود. برای مثال ProductController
اضافه کردن [ApiController] به کلاس ایجاد شده از فضای نام Microsoft.AspNetCore.Mvc
اضافه کردن  [Route("[controller]")]
افزودن یک متد.
افزودن Http Verb  به متد برای مثال :  [HttpGet]

تعریف خود Microsoft:
Controllers in a web API are classes that derive from ControllerBase.

Swagger
You must have : builder.Services.AddControllers(); 
Install:
 “Swashbuckle.AspNetCore.SwaggerUI”
“Swashbuckle.AspNetCore.SwaggerGen” 
Add to service collection:
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
Add to middleware:
app.UseSwagger();
app.UseSwaggerUI();

افزودن Controller Base چه ارزش افزوده ای ایجاد میکند؟
با افزودن ControllerBase قابلیت های مربوط به مدیریت Http Status ها را به دست می آوریم.


Attributes
The Microsoft.AspNetCore.Mvc namespace provides attributes that can be used to configure the behavior of web API controllers and action methods.

Filters
Filters in .NET offer a great way to hook into the MVC action invocation pipeline. 
Filters:
Authorization filters – They run first to determine whether a user is authorized for the current request
Resource filters – They run right after the authorization filters and are very useful for caching and performance
Action filters – They run right before and after the action method execution
Exception filters – They are used to handle exceptions before the response body is populated
Result filters – They run before and after the execution of the action methods result.


Filter Order

Filter vs Middleware

ApiController attribute
Attribute routing requirement
Automatic HTTP 400 responses
Binding source parameter inference
Multipart/form-data request inference
Problem details for error status codes


آیا راهی وجود داره که هر بار برای Contoller ها نخوایم ویژگی ApiController را اضافه نکنیم؟
روش اول:
اضافه کردن یک کلاس Controller و افزودن [ApiController] به آن و ارث بری در سایر کلاسها

روش دوم:
افزودن ویژگی ApiController به تمام کنترل ها در اسمبلی با افزودن کد Program.cs
[assembly: ApiController]

Attribute routing
هنگامی که ویژگی ApiController را به کلاس اضافه میکنیم آنگاه حتما باید ویژگی Route را نیز اضافه کنیم.

Before start project
Before writing business logic, I like to set up six things first.
But they prevent a lot of pain once the solution grows.
1. Add an `.editorconfig`: Your team should not waste time debating formatting and naming on every pull request.
2. Centralize build settings: Target framework, nullable checks, warnings, and shared build rules should live in one place.
3. Centralize NuGet package versions: This makes updates easier and helps you avoid different projects using different versions of the same package.
4. Add static analysis: Catch common issues during the build, not weeks later during a bug hunt.
5. Make local setup repeatable: Whether you use Docker Compose or .NET Aspire, everyone on the team should be able to run the same app setup locally.
6. Set up CI early: Every change should be built and tested before it reaches your main branch.


CORS
مکانیزم امنیتی که مشخص می‌کنه کدوم دامنه‌ها می‌تونن به API شما دسترسی داشته باشن. 
Access-Control-Allow-Origin: دامنه‌های مجاز
Access-Control-Allow-Methods: متدهای HTTP مجاز
Access-Control-Allow-Headers: هدرهای مجاز
Access-Control-Allow-Credentials: اجازه ارسال کوکی


Run - Use- Map in middlewares
1- 𝐑𝐮𝐧:
The Run method is used to terminate the pipeline and generate a response. It should be used at the end of the middleware pipeline because it stops the pipeline from further processing.
2- 𝐔𝐬𝐞:
The Use method is used to add middleware to the pipeline. It can handle requests and pass them to the next middleware in the pipeline using the next parameter.
3- 𝐌𝐚𝐩:
The Map method is used to map middleware to specific request paths. It allows you to branch the middleware pipeline based on the request path.


Types of Web API Action Results
Old
Void
Any Entity/Data Type
HttpResponseMessage
IHttpActionResult

New
Specific type
IActionResult
ActionResult<T>
HttpResults


Model Binding
model binding system:
Retrieves data from various sources such as route data, form fields, and query strings.
Provides the data to controllers and Razor pages in method parameters and public properties.
Converts string data to .NET types.
Updates properties of complex types.

Binding
Gets data in the form of key-value pairs:
[FromQuery] - Gets values from the query string.
[FromRoute] - Gets values from route data.
[FromForm] - Gets values from posted form fields.
[FromBody] - Gets values from the request body.
[FromHeader] - Gets values from HTTP headers.


Packages for validation
FluentValidation
Most popular validation library.
Uses a fluent API to define rules.
Easy to integrate with ASP.NET Core.
Data Annotations (built-in)
ExpressiveAnnotations
Valit
Guard Clauses (Ardalis.GuardClauses)
System.ComponentModel.Annotations.Validator

We install FluentValidation in a .NET project for clean, reusable, and expressive validation logic
for validating models (like DTOs, commands, etc.) in a structured and testable way. 
Here's a breakdown of why FluentValidation is useful:
Separation of Concerns
Readable and Fluent Syntax
Reusability
Integration with ASP.NET Core
Support for Complex Rules
Better Testing
Fluent Validation

Install Fluent Validation
Install package FluentValidation.AspNetCore
Now we can have Validators -> xValidator : AbstractValidator<x>
Add reference to Program.cs


IValidatableObject interface
I love FluentValidation but honestly the built-in IValidatableObject interface does the job for me most of the times when I'm building ASP .NET MVC apps.
The Validate method will fire at model binding time BUT only if there are no existing Data Attribute validation errors first.
Data Attributes are nice, but I find we nearly always need custom code to do things like cross-property validation anyhow so I tend not too use them since I'd rather not mix approaches.
You can use CustomValidationAttribute also.


IValidatableObject vs FluentValidation

Install AutoMapper
Install AutoMapper Package
Create Folder -> Profiles and create class -> xProfile.cs and inherit it from Profile
Create constructor and create Map<S,T>();
Add reference to program.cs

Middleware
The request handling pipeline is composed as a series of middleware components. Each component performs operations on an HttpContext and either invokes the next middleware in the pipeline or terminates the request.
By convention, a middleware component is added to the pipeline by invoking a Use{Feature} extension method.
Middleware allows us to introduce additional logic before or after executing an HTTP request.

Create Middleware
Using request delegate
Convention
Factory-Based

Middleware by Request Delegate
You can do that by calling the Use method on the WebApplication instance and providing a lambda method with two arguments. The first argument is the HttpContext and the second argument is the actual next request delegate in the pipeline RequestDelegate.

Add middleware by convention-Part01
Step 1:
Step 2:

Add middleware by convention-Part02
The convention we are following has a few rules:
We need to inject a RequestDelegate in the constructor
We need to define an InvokeAsync method with an HttpContext argument
We need to invoke the RequestDelegate and pass it the HttpContext instance
There's one more thing that's required, and that is to tell our application to use this middleware.

Add Factory Based Middleware-Part01
Step 1:
Step 2:
Step 3:
The FactoryMiddleware class will be resolved at runtime from dependency injection.Because of this, we need to register it as a service

Error Handling
Before .NET 8
After .NET 8 -> IException
Problem Detail

Expose in URL:
URL versioning: https://localhost:5001/api/v1/workouts
Header versioning: https://localhost:5001/api/workouts -H 'X-Api-Version: 1'
Query parameter versioning: https://localhost:5001/api/workouts?api-version=1
Log version in External resource
Api Versioning

Api Versioning
Removing or renaming APIs or API parameters
Changing the behavior of existing APIs
Changing the API response contract
Changing the API error codes
https://dev.to/roelvs/comprehensive-guide-to-api-versioning-in-net-8-1i9j


Dependency injection
technique for achieving Inversion of Control (IoC) between classes and their dependencies.

DI in ASP.Net Core
ASP.NET Core is designed from scratch to support DI.
If you want more features such as auto-registration, scanning, interceptors, or decorators then you may replace built-in IoC container with a third party container.
The built-in container is represented by IServiceProvider implementation that supports constructor injection by default. 
The types (classes) managed by built-in IoC container are called services.

Service Type in ASP.Net Core
There are basically two types of services in ASP.NET Core:
Framework Services: Services which are a part of ASP.NET Core framework such as IApplicationBuilder, IHostingEnvironment, ILoggerFactory etc.
Application Services: The services (custom types or classes) which you as a programmer create for your application.

Important Interface & class
Interfaces:
IServiceProvider:
IServiceProvider, defines a mechanism for resolving a service at runtime.
IServiceCollection: 
The IServiceCollection interface defines a contract for registering and configuring a collection of service descriptors. From the IServiceCollection we build an IServiceProvider.
Classes:
ServiceProvider
ServiceCollection
ServiceDescription
ServiceCollectionServiceExtensions
ServiceCollectionContainerBuilderExtensions





Service LifeCycle
AddTransientTransient lifetime services are created each time they are requested. This lifetime works best for lightweight, stateless services. 
AddScopedScoped lifetime services are created once per request. 
AddSingletonSingleton lifetime services are created the first time they are requested (or when ConfigureServices is run if you specify an instance there) and then every subsequent request will use the same instance.

Injecting service with different life time into another
Never inject Scoped & Transient services into Singleton service. ( This effectively converts the transient or scoped service into the singleton.)
Never inject Transient services into scoped service ( This converts the transient service into the scoped.)


Option Pattern

 Microsoft.Extensions.Options.ConfigurationExtensions

launchSettings.json
You can add multiple profiles for different configurations (e.g., dev, staging).
Only used in development — it's not published with your app.
You can override settings from this file using CLI options or environment variables.

Using exceptions for flow control is an approach to implement the fail-fast principle. 
Exceptions should be exceptional, they shouldn’t be used for control flow. 
In C# offering an “Exception” model for handling errors, A new question has been raised regarding the development of our applications, should we :
return an Error Object 
throw an Exception (throw vs return)
Advantages:
Native approach for handling errors.
Clean and descriptive.
Easy to use
Native debugging supported.
Return Exceptions

Result Pattern
The Result pattern is a functional programming approach to error handling, offering a more explicit and composable solution. Instead of exceptions, it uses a type that encapsulates success or failure, accompanied by detailed error information.
Think of it as a lightweight object that describes the result of an operation, with details about what went wrong. So that instead of throwing an exception, we return an object.
Some Packages for this pattern:
Results
Josef Ottosong tutorial and sample implementation
Ardalis Result
ErrorOr
FluentResults


Exception In Domain Layer
You can use both ways:
Error Exception
Result Pattern

Problem Detail
Since ASP.NET Core version 2.2., using the ControllerBase built-in methods for returning the HTTP status code responses, like Ok() or BadRequest(), automatically formats the response as the Problem Details class. This is done thanks to the [ApiController] attribute in our controllers.

Attributes in C#
In C#, attributes are a way to add metadata to your code. You can attach them to assemblies, classes, methods, properties, parameters, etc. They are useful for marking and describing code elements so that tools or the runtime can act based on that metadata.

Identity Service(1)
Install Packages:
Microsoft.EntityFrameworkCore.SqlServer 
Microsoft.EntityFrameworkCore.Tools 
Microsoft.AspNetCore.Identity.EntityFrameworkCore 
Microsoft.AspNetCore.Authentication.JwtBearer

Create your custom Entities:


Identity Service(2)
Create ApplicationDbContext And Inherit from IdentityDbContext<User,IdentityRole,string>


Identity Service(3)
Add Connection string and Jwt Config

Token Payload

CQRS Pattern
CQRS stands for Command and Query Responsibility Segregation and uses to separate read(queries) and write(commands).


MediatR
هنگام ساخت برنامه‌ها، به‌ویژه برنامه‌های ASP.NET Core، بسیار مهم است که به خاطر داشته باشید که همیشه باید کدهای داخل controllerها را تا حد امکان به حداقل برسانیم. از نظر تئوری، controllerها فقط مکانیزم‌های مسیریابی هستند که یک درخواست را دریافت می‌کنند و آن را به صورت داخلی به سایر سرویس‌ها ارسال می‌کنند و داده‌ها را برمی‌گردانند. واقعاً منطقی نیست که تمام اعتبارسنجی ها و منطق های خود را در کنترلرها قرار دهید.
الگوی Mediator به مدیریت وابستگی بین اشیا با جلوگیری از ارتباط مستقیم آنها با یکدیگر کمک می کند. در عوض، ارتباط از طریق یک میانجی انجام می شود. به عنوان مثال، یک سرویس درخواست خود را برای میانجی ارسال می کند که به نوبه خود آن را برای پردازش به request handler مربوطه ارسال می کند. با داشتن یک میانجی در این بین، می‌توانیم درخواست‌ها را از handler آنها جدا کنیم. لازم نیست فرستنده چیزی در مورد handler بداند.



Host
On startup, an ASP.NET Core app builds a host. The host encapsulates all of the app's resources, such as:
An HTTP server implementation
Middleware components
Logging
Dependency injection (DI) services
Configuration
There are three different hosts capable of running an ASP.NET Core app:
ASP.NET Core WebApplication, also known as the Minimal Host
.NET Generic Host combined with ASP.NET Core's ConfigureWebHostDefaults
ASP.NET Core WebHost


𝐀𝐧𝐞𝐦𝐢𝐜 𝐯𝐬 𝐑𝐢𝐜𝐡 𝐃𝐨𝐦𝐚𝐢𝐧 𝐌𝐨𝐝𝐞𝐥
What is the 𝐀𝐧𝐞𝐦𝐢𝐜 𝐃𝐨𝐦𝐚𝐢𝐧 𝐦𝐨𝐝𝐞𝐥?
Anemic domain models are models that are 𝐞𝐚𝐬𝐲 𝐭𝐨 𝐦𝐚𝐧𝐢𝐩𝐮𝐥𝐚𝐭𝐞 𝐝𝐚𝐭𝐚, contain almost 𝐧𝐨 𝐥𝐨𝐠𝐢𝐜, and are open to any kind of manipulation.

What is the 𝐑𝐢𝐜𝐡 𝐃𝐨𝐦𝐚𝐢𝐧 𝐦𝐨𝐝𝐞𝐥?
Rich domain models are models that are 𝐡𝐢𝐠𝐡𝐥𝐲 𝐞𝐧𝐜𝐚𝐩𝐬𝐮𝐥𝐚𝐭𝐞𝐝, with almost 𝐧𝐨 𝐰𝐚𝐲 𝐭𝐨 𝐜𝐨𝐫𝐫𝐮𝐩𝐭 𝐝𝐚𝐭𝐚.

𝐀𝐧𝐞𝐦𝐢𝐜 𝐃𝐨𝐦𝐚𝐢𝐧 𝐌𝐨𝐝𝐞𝐥
𝟭. 𝐎𝐩𝐞𝐧 𝐭𝐨 𝐝𝐚𝐭𝐚 𝐜𝐨𝐫𝐫𝐮𝐩𝐭𝐢𝐨𝐧
𝟐. 𝐇𝐚𝐫𝐝 𝐭𝐨 𝐦𝐚𝐢𝐧𝐭𝐚𝐢𝐧 𝐢𝐧𝐯𝐚𝐫𝐢𝐚𝐧𝐭𝐬
𝟥. 𝐀𝐥𝐦𝐨𝐬𝐭 𝐧𝐨 𝐞𝐧𝐜𝐚𝐩𝐬𝐮𝐥𝐚𝐭𝐢𝐨𝐧
𝟰. 𝐏𝐨𝐬𝐬𝐢𝐛𝐢𝐥𝐢𝐭𝐲 𝐨𝐟 𝐢𝐧𝐜𝐨𝐧𝐬𝐢𝐬𝐭𝐞𝐧𝐜𝐲
𝟓. 𝐄𝐚𝐬𝐲 𝐭𝐨 𝐰𝐨𝐫𝐤 𝐚𝐭 𝐭𝐡𝐞 𝐛𝐞𝐠𝐢𝐧𝐧𝐢𝐧𝐠 𝐨𝐟 𝐢𝐦𝐩𝐥𝐞𝐦𝐞𝐧𝐭𝐚𝐭𝐢𝐨𝐧
𝟲. 𝐂𝐨𝐧𝐭𝐚𝐢𝐧𝐬 𝐨𝐧𝐥𝐲 𝐝𝐚𝐭𝐚, 𝐧𝐨𝐭 𝐛𝐞𝐡𝐚𝐯𝐢𝐨𝐫
𝟳. 𝐄𝐚𝐬𝐲 𝐭𝐨 𝐢𝐧𝐭𝐫𝐨𝐝𝐮𝐜𝐞 𝐛𝐮𝐠𝐬

𝐑𝐢𝐜𝐡 𝐃𝐨𝐦𝐚𝐢𝐧 𝐌𝐨𝐝𝐞𝐥
𝟭. 𝐍𝐨 𝐝𝐚𝐭𝐚 𝐜𝐨𝐫𝐫𝐮𝐩𝐭𝐢𝐨𝐧
𝟐. 𝐒𝐢𝐧𝐠𝐥𝐞 𝐩𝐥𝐚𝐜𝐞 𝐭𝐨 𝐦𝐚𝐢𝐧𝐭𝐚𝐢𝐧 𝐢𝐧𝐯𝐚𝐫𝐢𝐚𝐧𝐭𝐬
𝟥. 𝐇𝐢𝐠𝐡𝐥𝐲 𝐞𝐧𝐜𝐚𝐩𝐬𝐮𝐥𝐚𝐭𝐞𝐝 𝐝𝐚𝐭𝐚 𝐢𝐧𝐭𝐞𝐠𝐫𝐢𝐭𝐲 𝐩𝐫𝐨𝐜𝐞𝐬𝐬
𝟰. 𝐄𝐱𝐩𝐨𝐬𝐞𝐬 𝐦𝐢𝐧𝐢𝐦𝐮𝐦 𝐀𝐏𝐈𝐬 𝐨𝐮𝐭𝐬𝐢𝐝𝐞
𝟓. 𝐍𝐨 𝐢𝐧𝐜𝐨𝐧𝐬𝐢𝐬𝐭𝐞𝐧𝐜𝐲
𝟲. 𝐃𝐞𝐜𝐫𝐞𝐚𝐬𝐞𝐬 𝐝𝐞𝐯𝐞𝐥𝐨𝐩𝐦𝐞𝐧𝐭 𝐭𝐢𝐦𝐞 𝐢𝐟 𝐭𝐡𝐞 𝐩𝐫𝐨𝐣𝐞𝐜𝐭 𝐢𝐬 𝐦𝐢𝐝/𝐛𝐢𝐠 𝐬𝐢𝐳𝐞.
𝟳. 𝐀𝐯𝐨𝐢𝐝𝐢𝐧𝐠 𝐭𝐡𝐞 𝐩𝐨𝐬𝐬𝐢𝐛𝐢𝐥𝐢𝐭𝐲 𝐨𝐟 𝐛𝐮𝐠𝐬
𝟖. 𝐂𝐨𝐧𝐭𝐚𝐢𝐧𝐬 𝐝𝐚𝐭𝐚 𝐚𝐧𝐝 𝐛𝐞𝐡𝐚𝐯𝐢𝐨𝐫
𝟵. 𝐓𝐚𝐤𝐞𝐬 𝐬𝐨𝐦𝐞 𝐦𝐨𝐫𝐞 𝐭𝐢𝐦𝐞 𝐭𝐨 𝐭𝐡𝐢𝐧𝐤 𝐚𝐛𝐨𝐮𝐭 𝐭𝐡𝐞 𝐦𝐨𝐯𝐢𝐧𝐠 𝐩𝐚𝐫𝐭𝐬 

Configuration
ASP.NET Core provides a configuration framework that gets settings as name-value pairs from an ordered set of configuration providers. Built-in configuration providers are available for a variety of sources, such as .json files, .xml files, environment variables, and command-line arguments. Write custom configuration providers to support other sources.
By default, ASP.NET Core apps are configured to read from appsettings.json, environment variables, the command line, and more.


API Versioning
Install-Package Asp.Versioning.Mvc
Install-Package Asp.Versioning.Mvc.ApiExplorer


HealthCheck
Health probes can be used by container orchestrators and load balancers to check an app's status. For example, a container orchestrator may respond to a failing health check by halting a rolling deployment or restarting a container. A load balancer might react to an unhealthy app by routing traffic away from the failing instance to a healthy instance.
Use of memory, disk, and other physical server resources can be monitored for healthy status.
Health checks can test an app's dependencies, such as databases and external service endpoints, to confirm availability and normal functioning.

ASP.net HealthCheck
Health checks provide a way to monitor and verify the health of various components of an application including:
Databases
APIs
Caches
External services
Install Package: dotnet add package AspNetCore.HealthChecks.UI 
Health Check Values:
HealthStatus.Healthy
HealthStatus.Degraded
HealthStatus.Unhealthy


ASP.net HealthCheck


ASP.net HealthCheck (Custom)

https://ray.so/t0MSEtj

Customize Response code in HealthCheck

Environments
Execution environments, such as Development, Staging, and Production, are available in ASP.NET Core.

Background Service
There are 2 ways:
IHostedService
Background Service

Why -> long-running operations, such as:
scheduled tasks
background processing
periodic maintenance tasks

Level of Abstraction:
IHostedService: Requires manual implementation of starting and stopping logic.
BackgroundService: Simplifies the implementation by providing a base class with a single method to override.



IHostedService
The IHostedService interface defines two methods:
StartAsync(CancellationToken cancellationToken): Called when the application host starts.
StopAsync(CancellationToken cancellationToken): Called when the application host is performing a graceful shutdown.

UseCase:
Suitable for more complex scenarios where you need fine-grained control over the service lifecycle.


Background Service
The BackgroundService class is an abstract base class that simplifies the implementation of background tasks. It provides a single method to override:
ExecuteAsync(CancellationToken stoppingToken): Contains the logic for the background task and runs until the application shuts down.

UseCase:
Ideal for simpler, long-running tasks that benefit from reduced boilerplate code.


Quartz.Net
Quartz.NET is a full-featured, open source job scheduling system that can be used from smallest apps to large scale enterprise systems.
Quartz.NET has three main concepts:
A job. This is the background tasks that you want to run.
A trigger. A trigger controls when a job runs, typically firing on some sort of schedule.
A scheduler. This is responsible for coordinating the jobs and triggers, executing the jobs as required by the triggers.
To install:
dotnet add package Quartz.Extensions.Hosting

Logging
Available providers include:
Console
Debug
Event Tracing on Windows
Windows Event Log
TraceSource
Azure App Service
Azure Application Insights


Benefit of Logging
User Activity Tracking
Historical Data
Monitoring and Performance Analysis
Debugging and Troubleshooting
Security

Using Serilog
Install Package Serilog.AspNetCore
Add configuration




Serilog Config
Using: In this section, we need to specify the type of sinks that we want to use. (example: Console and File)
Minimum Level: With this section, we can set the minimum log level and level of information.
WriteTo: In this section, we can configure sinks. In this example, we use both console and file to write the logs with some additional configuration.
Enrich: using this section, we can add additional context to the log events.
Properties: allows us to add custom properties to the log events.


Cancellationtoken
Cancellation tokens in ASP.NET Core serve a practical purpose: they stop the server from doing unnecessary work. This is essential in web development, where resources are finite and user patience is even more so. A well-designed API takes both into account.

Cancellation

Api Performance
Async Process
Caching
Load balance
Pagination (For Query Based API)
Skip , Take
Page Number , Page Size
Connection Pooling
Limit Payload(Like Graphql)
Ratelimit
Compress Payload

Metrics
Metrics are numerical measurements reported over time. They are typically used to monitor the health of an app and generate alerts. For example, a web service might track how many:
Requests it received per second.
Milliseconds it took to respond.
Error responses sent.
There are two parts to using metrics in a .NET app:
Instrumentation: Code in .NET libraries takes measurements and associates these measurements with a metric name.
Collection: A .NET app configures named metrics to be transmitted from the app for external storage and analysis. Some tools may perform configuration outside the app using configuration files or a UI tool.

Metric Libraries
Prometheus
for Kubernetes/Docker environments
StatsD
generic backend agnostic collection
Application Insights
ideal for apps hosted on Azure
App Metrics


Visualization on Metrics
If requiring out-of-the-box dashboards, Application Insights excels. Prometheus/Grafana or custom solutions on top of StatsD/App Metrics works.

Prometheus
Install packages: dotnet add package prometheus-net.AspNetCore 

HTTPS,TLS,HSTS

SSL vs TLS - Part01
SSL (Secure Sockets Layer) and TLS (Transport Layer Security) are cryptographic protocols designed to provide secure communication over a network. TLS is the successor to SSL and has addressed the vulnerabilities present in SSL.
To understand the differences, let’s walk through the workflow of how data is sent using these protocols:
1) Initiating communication
SSL & TLS: Before data can be sent, a connection must first be established. Both protocols work very similarly at this stage. The client and server establish a connection, usually on port 443 for web traffic (default port for HTTPS).
2) ClientHello & ServerHello messages
After establishing a connection, the client and server need to agree on security settings.
SSL: The client sends a list of supported cipher suites, and other settings. The server then sends a response selecting the SSL version, cipher suites, and other settings.
TLS: Along with supported cipher suites, and other settings, the client can also send "key share" for Diffie-Hellman (DH) or Elliptic Curve Diffie-Hellman (ECDH) (if supported). The server then sends a response selecting the TLS version, cipher suites, & other settings.


SSL vs TLS - Part02
3) Server certificate
SSL & TLS: After the “ClientHello” and “ServerHello” messages have been communicated, the server sends its digital certificate to the client.
4) Key exchange
At this phase, the protocols significantly differ.
SSL: Predominantly uses RSA for key exchange.
TLS: Uses other mechanisms like DH and ECDH.
5) Client Certificate (optional)
SSL & TLS: After keys have been exchanged, the server can request a client certificate if it must validate the client's identity.
6) Client and Server Finished messages
SSL & TLS: Once the authentication phase is complete, “Finished” messages are sent. The only difference between the protocols here is that the cryptographic computations behind the message can differ.


SSL vs TLS - Part03

7) Encrypted data transfer
The connection has been established, settings agreed upon, & authentication has been completed—data transfer can finally begin.
SSL: Uses older encryption algorithms, some of which are vulnerable.
TLS: Uses updated & more robust encryption algorithms.
8) Termination
SSL & TLS: After the data transfer has been completed, alert messages can be sent by the client & server to terminate the connection.

𝗦𝗼𝗳𝘁𝘄𝗮𝗿𝗲 𝗔𝗿𝗰𝗵𝗶𝘁𝗲𝗰𝘁𝘂𝗿𝗲 𝗣𝗮𝘁𝘁𝗲𝗿𝗻𝘀
𝗠𝗩𝗖
𝗠𝗩𝗣
𝗠𝗩𝗜
𝗠𝗩𝗩𝗠
𝗩𝗜𝗣𝗘𝗥

MVC
𝗠𝗩𝗖 (𝗠𝗼𝗱𝗲𝗹-𝗩𝗶𝗲𝘄-𝗖𝗼𝗻𝘁𝗿𝗼𝗹𝗹𝗲𝗿):
- Classic pattern separating code into three layers:
- 𝗠𝗼𝗱𝗲𝗹: Data and business logic
- 𝗩𝗶𝗲𝘄: Presentation of data to the user
- 𝗖𝗼𝗻𝘁𝗿𝗼𝗹𝗹𝗲𝗿: Handles user input and updates model/view
- Simple and familiar, but can lead to tightly coupled components in complex applications.


MVP
𝗠𝗩𝗣 (𝗠𝗼𝗱𝗲𝗹-𝗩𝗶𝗲𝘄-𝗣𝗿𝗲𝘀𝗲𝗻𝘁𝗲𝗿):
- Introduces a Presenter to mediate between view and model.
- Improves separation of concerns and testability.
- Requires additional boilerplate code compared to MVC.


MVI
𝗠𝗩𝗜 (𝗠𝗼𝗱𝗲𝗹-𝗩𝗶𝗲𝘄-𝗜𝗻𝘁𝗲𝗻𝘁):
- Built for reactive programming.
- View emits intents, handled by the model, updating state and view.
- Promotes unidirectional data flow and simplifies UI logic.
- May require a steeper learning curve.


MVVM
𝗠𝗩𝗩𝗠 (𝗠𝗼𝗱𝗲𝗹-𝗩𝗶𝗲𝘄-𝗩𝗶𝗲𝘄𝗠𝗼𝗱𝗲𝗹):
- View binds to a ViewModel holding data and display logic.
- ViewModel updates by the model, then updates the view.
- Well-suited for reactive frameworks and complex UIs.
- Requires additional ViewModel setup compared to MVP.

VIPER
𝗩𝗜𝗣𝗘𝗥 (𝗩𝗶𝗲𝘄, 𝗜𝗻𝘁𝗲𝗿𝗮𝗰𝘁𝗼𝗿, 𝗣𝗿𝗲𝘀𝗲𝗻𝘁𝗲𝗿, 𝗘𝗻𝘁𝗶𝘁𝘆, 𝗥𝗼𝘂𝘁𝗲𝗿):
- Designed for large and complex applications.
- Five layers: View, Interactor (business logic), Presenter (data preparation), Entity (data models), Router (data flow coordination).
- Enhances modularity and maintainability for massive projects.
- Requires meticulous planning and understanding due to its complexity.




EF

What is EF?
is a library that allows software developers to access 
databases.

What is ORM?
/RMs work by mapping between the two worlds: 
the relational database with its own API, and the object-oriented software world of 
classes and software code

Which ORM is better for your .NET project? - Part01
𝗘𝗙 𝗖𝗼𝗿𝗲
𝗗𝗮𝗽𝗽𝗲𝗿
Let's compare them on:
Level of abstraction
Performance
Features
1. 𝗟𝗲𝘃𝗲𝗹 𝗼𝗳 𝗔𝗯𝘀𝘁𝗿𝗮𝗰𝘁𝗶𝗼𝗻
EF Core is a higher-level ORM that abstracts away much of the underlying database structure, allowing you to work with your data using a more object-oriented approach.
This can make it easier to work with, especially if you're new to databases or dealing with a complex data model.
On the other hand, Dapper is a more lightweight ORM that provides a minimal amount of abstraction over your database.


Which ORM is better for your .NET project? - Part02

This means that you'll have more control over the SQL queries that are executed, which can be helpful if you want to optimize the performance of your queries.
However, it also means that you'll need to understand the underlying database structure well and be comfortable working with raw SQL queries.
2. 𝗣𝗲𝗿𝗳𝗼𝗿𝗺𝗮𝗻𝗰𝗲
Dapper provides less abstraction and can be faster than EF Core when executing complex queries.
Dapper runs SQL queries you provide from your code, whereas EF Core generates them based on the data model you've defined.
Although EF 8 will have raw SQL support, similar to Dapper. Performance isn't on par yet.
It's worth noting that the performance difference between EF Core and Dapper is not always significant, and in some cases, EF Core can be just as fast as Dapper.

Which ORM is better for your .NET project? - Part03


3. 𝗙𝗲𝗮𝘁𝘂𝗿𝗲𝘀
EF Core includes support for a wide range of features:
- LINQ queries
- Migrations
- Multiple database providers
- Change tracking (unit of work)
On the other hand, Dapper is a more focused tool primarily designed for working with data. It includes support for mapping objects to SQL queries and executing them and support for custom SQL queries and stored procedures.
Overall, you can see they're fundamentally different libraries.
So is it even worth comparing them?
I think yes, to at least understand the fundamental differences.
But here's what I do in my applications.
I choose to work with 𝗯𝗼𝘁𝗵 EF Core and Dapper.
For example, I use EF Core on the write side with my rich domain model.
And Dapper on the read side for simplified mapping and better query performance.
P.S. Each week, I send one piece of practical advice about .NET and software architecture. It's a 5-minute read (or less) and comes every Saturday morning.

Install EF







Add-Migration
you need to install one extra EF Core NuGet library 
called Microsoft.EntityFrameworkCore.Tools to your application startup project



تفاوت با رمزنگاری (Encryption): در رمزنگاری، داده‌ها به شکلی ناخوانا تبدیل می‌شوند اما با داشتن کلید، قابل بازگشت به حالت اولیه هستند. در Redaction، داده‌های حساس به طور دائمی و غیرقابل بازگشت از آن نسخه خاص حذف می‌شوند.
تفاوت با داده‌پوشی (Data Masking): داده‌پوشی یک مفهوم کلی‌تر است که Redaction یکی از روش‌های آن محسوب می‌شود. Data Masking می‌تواند شامل جایگزینی داده با کاراکترهای تصادفی یا بی‌معنی باشد، در حالی که Redaction معمولاً به معنای حذف کامل و “سیاه کردن” آن بخش از داده است.

