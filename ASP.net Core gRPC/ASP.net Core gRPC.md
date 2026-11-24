





ASP.net Core gRPC 

**(RPC) Framework** gRPC is an acronym that stands for Remote Procedure Calls. The lowercase “g” originally meant Google; gRPC was initially created by Google as an internal RPC framework. However, since gRPC became an open source project in 2015, the “g” is no longer officially tied to Google and can be interpreted as general-purpose or generic. RPC is a communication protocol that allows a program to call a subroutine or function on a remote system across a network. It works by sending a request message from one system to another, which processes the request <mark>_</mark> and sends back a response message. 



<!-- Start of picture text -->
ee B iqueryjs <——————> B_iaueryjs =<br>examplecss ¢—__________» 9} example.css ___» ¢ (=)<br>=} ——> Bf Way<br>HTTP 14 ~~» Gi imasepre —_——> 6] imasepng — Server<br>| a IY 1TCP connections a jqueryjs<br>D=\-—> 2) example.css —\—— 2) example.cssa<br>HTTP/2 [4] image.png [2] image.png Server<br><!-- End of picture text -->

HTTP 1.1 vs HTTP 2 



<!-- Start of picture text -->
Response time<br>a|<br>HTTP 1.1 Client Client Client<br>Request #1 Request #2 Request #3<br>Response time<br>as|<br>Client<br>Request #1<br>Client<br>Request #2<br>TT Client<br><!-- End of picture text -->

- Benefit ● It helps to build a lightweight microservices architecture for the application. ● It boosts the speed and enables developers to implement languageagnostic implementations. 

- ● It supports building efficient server-client communication. 

- ● It enables the configuration of bi-directional communication between client and server. 

- ● You can use it for real-time applications, such as streaming services, similar to Zoom meetings. 

- ● It uses fewer network resources, leading to saving resources and costs. 

- ~~<mark>—_</mark>~~ 

- **Types of RPC frameworks** RPC was a popular inter-process communication technique for building client-service applications. ● **Simple Object Access Protocol (SOAP)** ○SOAP is a **protocol for exchanging structured data** using XML. It uses HTTP or other transport protocols to send and receive messages between client and server applications. SOAP defines a standard set of rules for encoding messages, defining services, and specifying how to invoke them. 

- ● **Representational State Transfer (REST)** ○REST is an **architectural style for building** web services that uses HTTP as its underlying communication protocol. RESTful web services use HTTP methods like GET, POST, PUT, and DELETE to interact with resources identified by URLs. REST is lightweight, scalable, and widely used in modern web development. 

- ● **gRPC** ○gRPC is a high-performance, open-source RPC framework developed by Google. It uses the Protocol Buffers data serialization format and supports bi-directional streaming, flow control, and message compression. gRPC is designed to be fast, efficient, and easy to use, with 

- <mark>_</mark> support for many programming languages and platforms. 

### What is gRPC? 

When you develop a gRPC application the first thing that you do is define a service interface. The service interface definition contains information on how your service can be consumed by consumers, what methods you allow the consumers to call remotely, what method parameters and message formats to use when invoking those methods, and so on. 

The language that we specify in the service definition is known as an interface definition language (IDL). 



### Service Definition 

gRPC uses protocol buffers as the IDL to define the service interface. Protocol buffers are a language-agnostic, platform-neutral, extensible mechanism to serializing structured data 



## Create gRPC Project 

Create **ASP.NET Core gRPC Service** Project.(As gRPC server project) Create console application as gRPC client and install dependencies: 

- <u>Grpc.Net.Client, which contains the .NET Core client.</u> 

- ● <u>Google.Protobuf, which contains protobuf message APIs for C#.</u> ● <u>Grpc.Tools, which contain C# tooling support for protobuf files. The tooling</u> package isn't required at runtime, so the dependency is marked with PrivateAssets="All". 

Add gRPC Service to IServiceCollection: 

### Create gRPC Project-2 

- Create Folder as “Porotos” 

- Create Porotos file and define your codes 

- Set “Build action” as “Porotobuf compiler” and set gRPC Sub Class 

- ● Build your project 

- Create folder for Implementing sources -> ex: gRPCServices 

- Implement service and inherit from service 

- Introduce your service to project 





<!-- Start of picture text -->
package ecommerce; @ that we use.<br>service ProductInfo { © @ Package names are used to prevent name clashes between protocol message types<br>rpc addProduct(Product) returns (ProductID); @ and also will be used to generate code.<br>rpc getProduct(ProductID) returns (Product); @<br>} © Defining the service interface ofa gRPC service.<br>nessage Product { @ © Remote method to add a product that returns the product ID as the response.<br>string id= 1; @<br>bia Beep © Remote method to get a product based on the product ID.<br>) Pee i riptt = 3; © Definition of the message format/typeof Product.<br>menteestringProductIDvalue = Ae,1; © areField used(name-value to identifyvypair) your fieldsthat holdsin thethe message product binaryID with format.unique field numbers that<br>} © User-definedtype for product identification number.<br><!-- End of picture text -->

Sample Source 

## Client Server Message Flow 

When a gRPC client invokes a gRPC service, the client-side gRPC library uses the protocol buffer and marshals the remote procedure call protocol buffer format, which is then sent over HTTP/2. On the server side, the request is unmarshaled and the respective procedure invocation is executed using protocol buffers. The response fol‐ lows a similar execution flow from the server to the client. As the wire transport pro‐ tocol, gRPC uses HTTP/2, which is a high-performance binary message protocol with support for bidirectional messaging. 





<!-- Start of picture text -->
snes tnt 1<br>snes eng 1<br>wtneaa wine<br>wintes slong<br>sine int 1<br>stoves long 1<br>fixea32 int 2<br>finesea slong. 2<br>sfineds? int 2<br>sfinedea tong 2<br>boot boot<br>string string 3<br>bytes eytesteing 4<br><!-- End of picture text -->

Data Types 

### Data Type - Part 2 

The native scalar types don’t provide for date and time values, equivalent to C#’s Dat <u>eTimeOffset, DateTime, and TimeSpan. You can specify these types by using some of</u> Google’s “Well Known Types” extensions. These extensions provide code generation and runtime support for complex field types across the supported platforms. 



<!-- Start of picture text -->
Daterineotfset google. protobuf.Timestamp<br>DateTine google. protebuf.Tinestemp<br>TimeSpan google. protobuf.Ouration<br><!-- End of picture text -->

Data Type - Guid 

Protobuf doesn’t directly support the Guid type, known as <mark>UUID</mark> on other platforms. There's no well-known type for it. The best approach is to handle <mark>Guid</mark> values as a <mark>string</mark> field. 

**Don’t** use a <mark>bytes</mark> field for <mark>Guid</mark> values. 



### Data Type - Nullable 

The Protobuf code generation for C# uses the native types, such as int for <mark>int32</mark> . So the values are always included and can't be null. 

For values that require explicit null, such as using <mark>int?</mark> in your C# code, Protobuf "Well Known Types" include wrappers that are compiled to nullable C# types. 



<!-- Start of picture text -->
float? s00gle.protobut.FloatVelue<br>ine? google. protobuf.1nt32velue<br>long? s00gle.protobut.Inteavelue<br>wine? google. protobuf .UInt32Vvelue<br>vlong? google. protobuf .UIntsavelue<br><!-- End of picture text -->

Data Type - notes ● The standard encoding for <mark>int32</mark> and <mark>int64</mark> is inefficient when you're working with signed values. If your field is likely to **contain negative numbers, use** **<mark>sint32</mark> or** **<mark>sint64</mark> instead** . These types map to the C# int and <mark>long</mark> types, respectively. ● The <mark>fxed</mark> i fields always use the same number of bytes no matter what the value is. This behavior makes serialization and deserialization faster for larger values. ● Protobuf strings are **UTF-8** (or 7-bit ASCII) encoded. The encoded length can’t be greater than 232. ● The Protobuf runtime provides a <mark>ByteString</mark> type that maps easily to and from C# <mark>byte[]</mark> ~~<mark>fv</mark>~~ arrays. <mark>|</mark> 



Empty in gRPC 

## Protocol Buffer 

Protobuf . یکی از پاسخ از مباحث همیشگی پیرامون پروژه ها، بحث شیوه جابجایی اطالعات میان برنامه ها است . . بنابراین قصد داریم تا در این مقاله به این مبحث بپردازیم های مناسب برای این بحث است . این جابجایی یکی از مباحثی که می‌توان گفت در تمام پروژه ها وجود دارد، مبحث جابجایی اطالعات است Protocol . Server-Server client-server که می‌خواهیم استفاده بنابراین باید باشد و اطالعات می‌تواند به صورت . حجم داده ها و میزان بهینگی روش ها برای جابجایی آنها، مواردی کنیم و همچنین فرمت داده ها را تعیین کنیم . هستند که در این انتخاب به ما کمک می‌کنند فرمت های متداول برای جابجایی اطالعات : دو فرمت برای جابجایی اطالعات بسیار متداول است ● JavaScript Object Notation : JSON Extensible Markup Language : XML ● 

. که لتیسو **ا** از یکی دارد نیاز serialization به اطالعات این جابجایی می‌دانیم که همانطور به deserialize از بعد شویم مطمئن چگونه که است این می‌شود مطرح serialization برای بودن آن را نیز باید حائز اهمیت compatible همچنین کارایی و .اصلی برمی‌گردیم type همان برنامه با ٬بودن به این معناست که اگر تغییری در فرمت داده ها ایجاد شد Compatible .است مورد بررسی JSON را در کنار protobuf برای این منظور سعی می‌کنیم .مشکل مواجه نشود JSON . برای جابجایی اطالعات میان زیرا استفاده از قرار دهیم تا بتوانیم بهتر آن را درک کنیم می‌توانیم protocol بنابراین با قیاس این دو. و سرویس ها بسیار متداول است Client-Server به کارایی و موارد استفاده آن بیشتر اشراف پیدا کنیم 



JSON vs Protobuf JSON موارد استفاده از ● برای اطالعات با حجم کم ● برای اطالعاتی که نیاز است تا باز شود و اطالعاتی که ارسال می‌شود بررسی گردد ● محتویات پیام های ارسالی با یکدیگر تفاوت دارند Protobuf موارد استفاده از ● وقتی حجم اطالعات ارسالی زیاد است ● پیام ها ساختاری مشابه دارند اما مقادیر آنها متفاوت است ● <mark>_</mark> کارایی بسیار حائز اهمیت است 

Porotobuf file Protocol buffers are Google’s language-neutral, platform-neutral, extensible mechanism for serializing structured data – think XML, but smaller, faster, and simpler. You define how you want your data to be structured once, then you can use special generated source code to easily write and read your structured data to and from a variety of data streams <mark>_</mark> and using a variety of languages. 

———_ Request —————"——gRPC Server HTTP/2 gRPC Client _ — Response —— > _ aa l1 II II I\ II I| II II II Ce ee ee ee eee eee ewww ee J : i} : @ -proto file 

### gRPCurl 

gRPCurl is a command-line tool created by the gRPC community. Its features include: 

- Calling gRPC services, including streaming services. 

- Service discovery using gRPC reflection. 

- Listing and describing gRPC services. 

- Works with secure (TLS) and insecure (plain-text) servers. 

Github repo: https://github.com/fullstorydev/grpcurl#installation 



### gRPCUi 

gRPCui is an interactive web UI for gRPC. gRPCui builds on top of gRPCurl. gRPCui offers a GUI for discovering and testing gRPC services, similar to HTTP tools such as Swagger UI. 



# Porotocol Buffer? API Contract First Https is must. Message = dto Message must be Pascal case Empty in gRPC <mark>_</mark> repeated 



<!-- Start of picture text -->
_ EEE==ED —<br>j | oni 8 8 |<br>Client streaming Bi-directional streaming<br>\N<br>Streaming in gRPC. Source knoldus.com<br><!-- End of picture text -->

Bidirectional Streaming 

gRPC Server Reflection 

Install Grpc.AspNetCore.Server.Reflection on the project. Add builder.Services.AddGrpcReflection(); into container Add app.MapGrpcReflectionService(); 



