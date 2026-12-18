---
title: ASP.net Core gRPC — متن اصلی
lang: fa
dir: rtl
tags:
  - grpc
  - source
created: 2026-11-14
---

ASP.net Core gRPC

**(RPC) Framework** — gRPC سرواژه‌ای است که مخفف Remote Procedure Calls است. حرف کوچک «g» در اصل به معنای Google بود؛ gRPC در ابتدا توسط Google به‌عنوان یک RPC framework داخلی ساخته شد. با این حال، از وقتی gRPC در سال ۲۰۱۵ یک پروژهٔ open source شد، «g» دیگر رسماً به Google وابسته نیست و می‌توان آن را general-purpose یا generic تفسیر کرد. RPC یک پروتکل ارتباطی است که به یک برنامه اجازه می‌دهد یک subroutine یا تابع را روی یک سیستم از راه دور در سراسر شبکه صدا بزند. این کار با ارسال یک request message از یک سیستم به سیستم دیگر انجام می‌شود، که request را پردازش می‌کند و یک response message برمی‌گرداند.

<!-- Start of picture text -->
HTTP/1.1 — jquery.js، example.css، image.png روی TCP connectionهای موازی — Server
HTTP/2 — jquery.js، example.css، image.png روی یک اتصال — Server
<!-- End of picture text -->

HTTP 1.1 در برابر HTTP 2

<!-- Start of picture text -->
Response time — HTTP 1.1: Client Request #1، Client Request #2، Client Request #3
Response time — HTTP 2: Client Request #1، Client Request #2، Client Request #3
<!-- End of picture text -->

- مزایا
  - ● به ساختن یک microservices architecture سبک برای application کمک می‌کند.
  - ● سرعت را بالا می‌برد و به developerها امکان می‌دهد پیاده‌سازی‌های language-agnostic داشته باشند.
  - ● از ساختن ارتباط server-client کارآمد پشتیبانی می‌کند.
  - ● امکان پیکربندی ارتباط bi-directional بین client و server را فراهم می‌کند.
  - ● می‌توانید برای applicationهای real-time، مثل streaming services مشابه جلسات Zoom، از آن استفاده کنید.
  - ● از منابع شبکهٔ کمتری استفاده می‌کند که به صرفه‌جویی در منابع و هزینه منجر می‌شود.

- **انواع RPC frameworkها** — RPC یک تکنیک محبوب inter-process communication برای ساخت applicationهای client-service بود.
  - ● **Simple Object Access Protocol (SOAP)**
    - ○ SOAP یک **پروتکل برای تبادل دادهٔ ساخت‌یافته** با XML است. از HTTP یا پروتکل‌های transport دیگر برای ارسال و دریافت پیام بین applicationهای client و server استفاده می‌کند. SOAP یک مجموعهٔ استاندارد از قواعد برای encode کردن پیام‌ها، تعریف سرویس‌ها و مشخص‌کردن نحوهٔ فراخوانی آن‌ها تعریف می‌کند.
  - ● **Representational State Transfer (REST)**
    - ○ REST یک **سبک معماری برای ساخت web serviceها** است که از HTTP به‌عنوان پروتکل ارتباطی زیربنایی استفاده می‌کند. web serviceهای RESTful از متدهای HTTP مثل GET، POST، PUT و DELETE برای تعامل با منابعی که با URL مشخص می‌شوند استفاده می‌کنند. REST سبک، مقیاس‌پذیر و به‌وسعت استفاده‌شده در توسعهٔ وب مدرن است.
  - ● **gRPC**
    - ○ gRPC یک RPC framework پرperformance و متن‌باز است که Google توسعه داده. از قالب serialization پروتوباف استفاده می‌کند و از bi-directional streaming، flow control و message compression پشتیبانی می‌کند. gRPC طوری طراحی شده که سریع، کارآمد و آسان برای استفاده باشد، با پشتیبانی از زبان‌ها و پلتفرم‌های برنامه‌نویسی بسیار.

### gRPC چیست؟

وقتی یک application gRPC توسعه می‌دهید، اولین کاری که می‌کنید تعریف یک service interface است. تعریف service interface شامل اطلاعاتی است دربارهٔ اینکه سرویس شما چطور توسط مصرف‌کننده‌ها مصرف می‌شود، چه متدهایی را مجازید مصرف‌کننده‌ها از راه دور صدا بزنند، چه پارامترهای متدی و قالب‌های پیامی هنگام فراخوانی آن متدها استفاده می‌شود، و غیره.

زبانی که در تعریف سرویس مشخص می‌کنیم به interface definition language (IDL) معروف است.

### تعریف سرویس

gRPC از protocol buffers به‌عنوان IDL برای تعریف service interface استفاده می‌کند. Protocol buffers یک مکانیزم language-agnostic، platform-neutral و extensible برای serialize کردن دادهٔ ساخت‌یافته هستند.

## ساخت پروژهٔ gRPC

پروژهٔ **ASP.NET Core gRPC Service** بسازید (به‌عنوان پروژهٔ gRPC server). یک console application به‌عنوان gRPC client بسازید و وابستگی‌ها را نصب کنید:

- <u>Grpc.Net.Client، که client .NET Core را شامل می‌شود.</u>
- ● <u>Google.Protobuf، که APIهای message پروتوباف برای C# را شامل می‌شود.</u>
- ● <u>Grpc.Tools، که از ابزار C# برای فایل‌های protobuf پشتیبانی می‌کند. پکیج ابزار در runtime لازم نیست، پس وابستگی با PrivateAssets="All" علامت‌گذاری می‌شود.</u>

سرویس gRPC را به IServiceCollection اضافه کنید:

### ساخت پروژهٔ gRPC - ۲

- یک پوشه به نام «Protos» بسازید
- یک فایل Protos بسازید و کدهایتان را تعریف کنید
- «Build action» را روی «Protobuf compiler» و gRPC Sub Class را تنظیم کنید
- ● پروژه را build کنید
- یک پوشه برای پیاده‌سازی سورس‌ها بسازید → مثلاً: gRPCServices
- سرویس را پیاده‌سازی کنید و از سرویس ارث ببرید
- سرویس خود را به پروژه معرفی کنید

<!-- Start of picture text -->
package ecommerce;
service ProductInfo {
  rpc addProduct(Product) returns (ProductID);
  rpc getProduct(ProductID) returns (Product);
}
message Product { string id = 1; ... }
message ProductID { string value = 1; }
— نام package برای جلوگیری از تداخل نام بین typeهای message پروتکل استفاده می‌شود و همچنین برای تولید کد.
— تعریف interface سرویس یک سرویس gRPC.
— متد از راه دور برای افزودن محصول که شناسهٔ محصول را به‌عنوان پاسخ برمی‌گرداند.
— متد از راه دور برای گرفتن محصول بر اساس شناسهٔ محصول.
— تعریف قالب/نوع پیام Product.
— فیلدها (جفت نام–مقدار) شمارهٔ فیلد یکتا دارند که فیلد محصول را در قالب دودویی مشخص می‌کند.
— نوع تعریف‌شده توسط کاربر برای شمارهٔ شناسایی محصول.
<!-- End of picture text -->

منبع نمونه

## جریان پیام Client Server

وقتی یک client gRPC یک سرویس gRPC را فراخوانی می‌کند، کتابخانهٔ gRPC سمت client از protocol buffer استفاده می‌کند و فراخوانی remote procedure را به قالب protocol buffer marshal می‌کند، که سپس روی HTTP/2 فرستاده می‌شود. در سمت server، request unmarshal می‌شود و فراخوانی procedure مربوطه با protocol buffers اجرا می‌شود. پاسخ نیز جریان اجرای مشابهی از server به client را طی می‌کند. به‌عنوان پروتکل transport روی wire، gRPC از HTTP/2 استفاده می‌کند که یک پروتکل پیام دودویی پرperformance با پشتیبانی از پیام‌رسانی دوطرفه است.

<!-- Start of picture text -->
double — double
float — float
int32 — int
int64 — long
uint32 — uint
uint64 — ulong
sint32 — int
sint64 — long
fixed32 — uint
fixed64 — ulong
sfixed32 — int
sfixed64 — long
bool — bool
string — string
bytes — ByteString
<!-- End of picture text -->

انواع داده

### نوع داده - بخش ۲

انواع scalar بومی برای مقادیر تاریخ و زمان، معادل DateTimeOffset، DateTime و TimeSpan در C#، چیزی فراهم نمی‌کنند. می‌توانید این typeها را با استفاده از برخی افزونه‌های «Well Known Types» گوگل مشخص کنید. این افزونه‌ها تولید کد و پشتیبانی runtime برای typeهای فیلد پیچیده در پلتفرم‌های پشتیبانی‌شده فراهم می‌کنند.

<!-- Start of picture text -->
DateTimeOffset — google.protobuf.Timestamp
DateTime — google.protobuf.Timestamp
TimeSpan — google.protobuf.Duration
<!-- End of picture text -->

نوع داده - Guid

Protobuf مستقیماً از نوع Guid که در پلتفرم‌های دیگر UUID نامیده می‌شود پشتیبانی نمی‌کند. هیچ نوع well-knownی برایش نیست. بهترین رویکرد این است که مقادیر Guid را به‌شکل یک فیلد string مدیریت کنیم.

برای مقادیر Guid از فیلد **bytes** استفاده **نکنید**.

### نوع داده - Nullable

تولید کد Protobuf برای C# از انواع بومی استفاده می‌کند، مثل int برای int32. پس مقادیر همیشه درج می‌شوند و نمی‌توانند null باشند.

برای مقادیری که به null صریح نیاز دارند، مثل استفاده از int? در کد C#، «Well Known Types» پروتوباف wrapperهایی شامل می‌شوند که به typeهای nullable در C# کامپایل می‌شوند.

<!-- Start of picture text -->
float? — google.protobuf.FloatValue
int? — google.protobuf.Int32Value
long? — google.protobuf.Int64Value
uint? — google.protobuf.UInt32Value
ulong? — google.protobuf.UInt64Value
<!-- End of picture text -->

نکات نوع داده
- ● encoding استاندارد برای int32 و int64 وقتی با مقادیر علامت‌دار کار می‌کنید ناکارآمد است. اگر فیلد شما احتمالاً شامل اعداد منفی است، به‌جایش از sint32 یا sint64 استفاده کنید. این typeها به‌ترتیب به typeهای int و long در C# نگاشت می‌شوند.
- ● فیلدهای fixed همیشه همان تعداد بایت را استفاده می‌کنند، هر چه مقدار باشد. این رفتار serialization و deserialization را برای مقادیر بزرگ‌تر سریع‌تر می‌کند.
- ● stringهای Protobuf با UTF-8 (یا 7-bit ASCII) کدگذاری می‌شوند. طول کدگذاری‌شده نمی‌تواند بزرگ‌تر از 2³² باشد.
- ● runtime پروتوباف نوع ByteString را فراهم می‌کند که به‌راحتی به و از آرایه‌های byte[] در C# نگاشت می‌شود.

Empty در gRPC

## Protocol Buffer

یکی از مباحث همیشگی پیرامون پروژه‌ها، بحث شیوهٔ جابه‌جایی اطلاعات میان برنامه‌ها است. بنابراین قصد داریم در این بخش به این مبحث بپردازیم. این جابه‌جایی یکی از مباحثی است که می‌توان گفت در تمام پروژه‌ها وجود دارد؛ می‌تواند به‌صورت Server-Server یا client-server باشد. حجم داده‌ها و میزان بهینگی روش‌ها برای جابه‌جایی آن‌ها مواردی است که در این انتخاب به ما کمک می‌کنند، و همچنین باید فرمت داده‌ها را تعیین کنیم. دو فرمت برای جابه‌جایی اطلاعات بسیار متداول است:

- ● JavaScript Object Notation: JSON
- ● Extensible Markup Language: XML

می‌دانیم که این جابه‌جایی اطلاعات به serialization نیاز دارد، و بعد باید مطمئن شویم که چگونه deserialize می‌شود؛ اینکه برنامهٔ مقابل با همان type اصلی کارایی دارد. همچنین compatible بودن آن هم باید حائز اهمیت باشد، به این معنا که اگر تغییری در فرمت داده‌ها ایجاد شد، برنامه با مشکل مواجه نشود.

برای این منظور سعی می‌کنیم protobuf را در کنار JSON بررسی کنیم، زیرا استفاده از JSON برای جابه‌جایی اطلاعات میان Client-Server و سرویس‌ها بسیار متداول است. بنابراین با قیاس این دو می‌توانیم بهتر به کارایی و موارد استفادهٔ آن‌ها اشراف پیدا کنیم.

JSON در برابر Protobuf

موارد استفاده از JSON
- ● برای اطلاعات با حجم کم
- ● برای اطلاعاتی که نیاز است باز شود و بررسی گردد
- ● محتویات پیام‌های ارسالی با یکدیگر تفاوت دارند

موارد استفاده از Protobuf
- ● وقتی حجم اطلاعات ارسالی زیاد است
- ● پیام‌ها ساختاری مشابه دارند اما مقادیر آن‌ها متفاوت است
- ● کارایی بسیار حائز اهمیت است

فایل Protocol Buffer: Protocol buffers مکانیزم language-neutral، platform-neutral و extensible گوگل برای serialize کردن دادهٔ ساخت‌یافته است — به XML فکر کنید، اما کوچک‌تر، سریع‌تر و ساده‌تر. شما یک بار تعریف می‌کنید داده‌تان چطور ساختار بگیرد، سپس می‌توانید با سورس‌کد تولیدشدهٔ ویژه، دادهٔ ساخت‌یافته‌تان را به‌راحتی در طیفی از جریان‌های داده و با طیفی از زبان‌ها بنویسید و بخوانید.

<!-- Start of picture text -->
Request — gRPC Server — HTTP/2 — gRPC Client — Response — .proto file
<!-- End of picture text -->

### gRPCurl

gRPCurl یک ابزار خط فرمان ساخته‌شده توسط جامعهٔ gRPC است. ویژگی‌های آن شامل:

- صدا زدن سرویس‌های gRPC، از جمله سرویس‌های streaming.
- کشف سرویس (service discovery) با gRPC reflection.
- فهرست‌کردن و توصیف‌کردن سرویس‌های gRPC.
- با سرورهای امن (TLS) و ناامن (متن‌ساده) کار می‌کند.

مخزن GitHub: https://github.com/fullstorydev/grpcurl#installation

### gRPCui

gRPCui یک رابط وب تعاملی برای gRPC است. gRPCui روی gRPCurl ساخته شده. gRPCui یک GUI برای کشف و تست سرویس‌های gRPC ارائه می‌دهد، مشابه ابزارهای HTTP مثل Swagger UI.

# Protocol Buffer؟ API Contract First — HTTPS الزامی است — Message = DTO — Message باید PascalCase باشد — Empty در gRPC — repeated

<!-- Start of picture text -->
Streaming در gRPC — Client streaming، Bi-directional streaming — منبع: knoldus.com
<!-- End of picture text -->

Bidirectional Streaming

gRPC Server Reflection

بستهٔ Grpc.AspNetCore.Server.Reflection را روی پروژه نصب کنید. `builder.Services.AddGrpcReflection();` را به container اضافه کنید. `app.MapGrpcReflectionService();` را اضافه کنید.
