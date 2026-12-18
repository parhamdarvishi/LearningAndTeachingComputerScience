---
title: GraphQl — متن اصلی
lang: fa
dir: rtl
tags:
  - graphql
  - source
created: 2026-11-15
---

GraphQl

> [!note] دربارهٔ این فایل
> این فایل ترجمهٔ فارسی مطالب منبع اصلی (`GraphQl.md`) است. متن اصلی ترکیبی از انگلیسی و فارسی است (و بخش‌هایی از آن به‌هم‌ریخته/دوبار encode شده بود)؛ در این نسخه **هر جمله به فارسی روان ترجمه شده** و **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند**. بلوک‌های تصویر (picture text) و عبارت‌های انگلیسی اصلی همان‌طور که هستند آمده‌اند.

**<mark>یک query language برای API شما</mark>** <mark>GraphQL یک</mark> **<mark>query language برای APIها</mark>** <mark>و یک runtime برای برآورده کردن آن queryها با دادهٔ موجود شما است.</mark> <mark>GraphQL یک توصیف کامل و قابل‌فهم از دادهٔ API شما فراهم می‌کند، به clientها قدرت می‌دهد دقیقاً همان چیزی را که لازم دارند و نه بیشتر بخواهند، تکامل API در طول زمان را آسان‌تر می‌کند، و ابزارهای توسعه‌دهندهٔ قدرتمندی را ممکن می‌سازد.</mark> **GraphQL چیست؟** GraphQL یک query language توسعه‌دهنده-پسند برای وب مدرن است. نحوهٔ fetch کردن داده توسط اپ‌ها از یک API را متحول می‌کند، به شما امکان می‌دهد دقیقاً همان چیزی را که لازم دارید با یک query بگیرید. با یک schema با تایپ قوی در هستهٔ خود، GraphQL به شما کمک می‌کند relationshipهای بین داده را در هر تعداد سامانه تعریف کنید، تا بتوانید روی *داده‌تان چه می‌تواند بکند* تمرکز کنید ~~<mark>—</mark>~~ به‌جای اینکه کجا ذخیره شده.

<!-- Start of picture text -->
GraphQL "ris<br>single HTTP endpoint multiple HTTP endpoints<br>1 network call per query 1 network call per entity<br>client-defined response content server-defined response content<br>no built-in access control access control on HTTP level<br>strictly typed / schema is required schema is optional<br>supports real-time data -<br>more complex server-side code simpler server-side code<br><!-- End of picture text -->

Rest vs GraphQl

<!-- Start of picture text -->
API 2019-04<br>Stable Unsupported<br>API 2019-07<br>Release candidate Stable<br>API 2019-10<br>Release candidate Stable<br>202001<br>Release candidate Stable<br>API 2020-04<br>Release candidate Stable.<br>Unstable<br>lin development<br>ape 2018 sunzors ocr 2019 san 2020 apr 2020 su. 2020<br>HE orca testing] Forusein evelopment J Forusein production] notusabie<br><!-- End of picture text -->

GraphQl Versions

# Anatomy of a GraphQL server

**The Schema:** schema مربوط به GraphQL مجموعه‌ای از **types و fields** است که تصویر جامع همهٔ کارهایی را می‌سازد که ما می‌توانیم با داده در یک GraphQL server بکنیم. هیچ دادهٔ واقعی این‌جا زندگی نمی‌کند؛ فقط اسکلت پایهٔ شکل‌ها که دادهٔ زنده با آن‌ها منطبق خواهد بود. (مثل یک نقشه فکر کنید!)

**Entry Point:** یک <u>operation در GraphQL (چیزی که client به GraphQL server می‌فرستد) می‌تواند یک</u> **query**، یک **mutation**، یا یک **subscription** باشد. یک query داده را *می‌خواند*، یک mutation داده را *تغییر می‌دهد* و یک subscription به دادهٔ ~~<mark>—</mark>~~ زنده و streaming گوش می‌دهد.

### Schema definition language

<mark>schema مربوط به GraphQL زبان خودش را دارد به نام</mark> **<mark>schema definition language</mark>** <mark>، یا</mark> **<mark>SDL</mark>** . <mark>ما به‌اختصار syntax مربوط به SDL را پوشش می‌دهیم، اما هدف دوره نیست! در درس بعدی دقیقاً می‌بینیم که Hot Chocolate، framework مربوط به GraphQL server که استفاده می‌کنیم، چطور به ما اجازه می‌دهد GraphQL را در C# پیاده کنیم، بدون درگیری با جزئیات syntax مربوط به SDL. با این حال، آشنایی با SDL همچنان مفید است، چون زبان مشترک هنگام گفتگو دربارهٔ schema بین تیم‌های API و اپ client خواهد بود.</mark>

<!-- Start of picture text -->
type Fruit {<br>name: String!<br>quantity: Int<br>averageWeight: Float<br>hasEdibleSeeds: E ean<br>nutrients: [Str ]<br>}<br><!-- End of picture text -->

## Data Types

از نظر **nullability**، GraphQL فیلدهای *non-nullable* (یا *الزامی*) را با یک <u>علامت تعجب</u> (!) بعد از type نشان می‌دهد. در مقابل، در C#، همهٔ typeها *به‌طور پیش‌فرض* non-nullable هستند. typeهای nullable با `?` نشان داده می‌شوند.

### **Anatomy of a GraphQL operation**

سفر با یک **operation** در GraphQL که از client فرستاده می‌شود شروع می‌شود. ما یک <u>operation در GraphQL را این‌طور توصیف کردیم: «یک</u> string که مجموعهٔ فیلدهایی را که [client] لازم دارد تعریف می‌کند». وقتی این operation را می‌نویسیم، از schema به‌عنوان راهنمای مرجع خود استفاده می‌کنیم برای اینکه چه typeها و fieldهایی در دسترس داریم، و چطور با هم رابطه دارند.

<!-- Start of picture text -->
query GetMostPopularFruit {<br>mostPopularFruit {<br>name<br>hasEdibleSeeds<br>soldBy {<br>name<br>}<br>}<br>i<br><!-- End of picture text -->

## **.NET GraphQL framework**

● Hot Chocolate ● Graphql-dotnet -> coming soon

**Packages + Create Project** In Project:

- Create web project

- ● Install some package for graphQl ○ HotChocolate.AspNetCore ○ HotChocolate.Data.EntityFramework ○ GraphQL.Server.Ui.Voyager

- ● Install EF Packages

By Cli:

<!-- Start of picture text -->
dotnet 1 package HotChocolate.AspNetCore --version cal © Copy<br><!-- End of picture text -->

<!-- Start of picture text -->
builder.Services<br>.AddGraphQLServer();<br>var app = builder.Build();<br>app.MapGraphQL();<br>app.Run();<br><!-- End of picture text -->

Use in code


**Build GraphQl Server Type** ● Annotation-based: ○ <u>resolvers. The schema is</u> در هر دو رویکرد annotation-based و code-first، ما فقط resolver می‌نویسیم. schema به‌طور خودکار در پشت صحنه تولید می‌شود. type systemهای C# و GraphQL این را ممکن می‌کنند: typeهای C# به typeهای schema در GraphQL نگاشت می‌شوند، پس لازم نیست جزئیات syntax مربوط به SDL را یاد بگیریم یا به یاد بسپاریم. ● Code-first ○ رویکرد **code-first** نیاز به نوشتن کد صریح برای تعریف و سیم‌کشی همهٔ چیزهای لازم برای یک schema GraphQL دارد، مثل نام field، نوع field، آرگومان‌ها، descriptionها و بیشتر. ● Schema-first: ○ <mark>در رویکرد</mark> **<mark>schema-first</mark>** <mark>، schema مربوط به GraphQL را در</mark> <u><mark>SDL</mark></u> ( <u><mark>schema definition</mark></u> <u><mark>language) می‌نویسیم. سپس باید تابع‌های resolver بنویسیم تا هر field</mark></u> <mark>در schema را پر کنند.</mark> ~~<mark>—</mark>~~

**Some notes** Hot Chocolate با attributeهای خودش می‌آید که می‌توانیم برای توسعهٔ GraphQL استفاده کنیم. این attributeها مثل یک میان‌بر به کدی هستند که اگر از رویکرد code-first استفاده می‌کردیم لازم بود بنویسیم. می‌توانید رویکردها را در همان پروژه قاطی و جفت کنید. در پشت صحنه، هر دو رویکرد schema-first و annotation-based توسط ~~<mark>—</mark>~~ Hot Chocolate به code-first ترجمه می‌شوند.

<!-- Start of picture text -->
data<br>family<br>1<br>H<br>bd . very or14319°M 49m<br>@<br><!-- End of picture text -->

**Sample Get Data**

<!-- Start of picture text -->
B . ]<br>data<br>a users’<br>"family<br>GraphQl Variables HTTP Headers Y Responses @<br>5 ovey ov4929,08PM 49s<br><!-- End of picture text -->

**Sample Get Data By Condition**

<!-- Start of picture text -->
BS documents Dot Sarmple Get Users x Get By Condition x SampleGet Users(With atic X +<br>oO vel Operation Schema Reference Schema Definition D A tecathostsooo<br>ro} Sample Get Users =<br>- Sample Get UsersWith lias) data<br>ee "myUsers"<br>family<br>address"<br>OEE<br>family<br>address<br>id"<br><!-- End of picture text -->

**Alias**

<!-- Start of picture text -->
Get By Condition alge . =o am me Gls<br>7 Sample Get Users{With alias) "data<br>D 5<br>fanily"<br>ia<br>fanily"<br>ia<br>"ayusers2<br>family"<br>ia<br>GraphOl Variables HTTP Headers Y Responses Dv<br>5 vey 0154202229 sss<br><!-- End of picture text -->

**Fragmentation**

<!-- Start of picture text -->
BS documents DB to ERD sampleGet Uses XD Get By Condition XD Sample Get Usertwitnate x [) Fragmentation Sample x (Get by variables x+O=<br>Fragmentation Sample 4 Request == |B RUN) Response b ae ed EE<br>Sample Get Users users<br>FS). Get by variables $id data”<br>‘Sample Get Users(With alias) $id eters<br>“family<br>address”<br>id”<br><!-- End of picture text -->

**Variables**

<!-- Start of picture text -->
_ Get By Condition ‘$input “data”:<br>% Getby vaibles $input addUser™<br>Sample Get Users ais)<br>Graph Variables HTTP Head Responses<br>Bd<br>® 70 aaaier co2ese4a1PM 91 me<br><!-- End of picture text -->

**Mutation**

<!-- Start of picture text -->
Documents D6 RD Geteyconation XD dueywithfterabdsor @ +<br>‘es Usa mutation 4 Request = (UBIRRY) response o | ce | = | ie<br>Fragmentation Sample om<br>Get By Condition data"<br>Get by variables “users'<br>‘Query wth ter abd sort name<br>Sample Get Users family 1<br>‘Sample Get Users(With alias) esid<br>|<br>family<br>address<br>GraphQ Variables HTTP Heade Y Responses @¥<br>: avery 031903387PM 37 ms<br><!-- End of picture text -->

**Filter and sort**

## Concatenate

در صورتی که شما concatenate دارید آن را به صورت فیلدی جدید در بک اند انجام دهید.

## Accessing to specific field

- Field-Level Authorization

- Using Middleware for Conditional Field Access

- Custom Resolvers Based on User Roles

- Schema-First Approach: Field Masking:

- آن را به صورت کلی در shema تعریف شده نیاورید.

<!-- Start of picture text -->
[UseProjection]<br>[UseFiltering]<br>[UseSorting]<br>iblic IEnumerable<GroupedUser> GetUsersGroupedByAge([Service] ApplicationDbContext _context)<br>{<br>users = _context.Set<User>().ToList();<br>return users.GroupBy(u => u.Age)<br>Select(g => GroupedUser<br>{<br>Age = g.Key,<br>Users = g.ToList()<br>2H<br>a.<br><!-- End of picture text -->

Group By Sample


### What is Query Type?

**1. Special Root Object**

   - در یک schema مربوط به GraphQL، Query یک type خاص است که تعریف می‌کند **چه داده‌ای می‌تواند fetch شود**.

   - مثل یک کاتالوگ است که همهٔ عملیات «خواندن» موجود را فهرست می‌کند.

**2. Defines Fields You Can Ask For**

   - هر فیلد در Query متناظر با یک عملیات یا resource مشخص و قابل‌fetch است.

   - فیلدها می‌توانند scalarها، objectها، listها یا typeهای پیچیده‌تر برگردانند.

**3. Not a Reserved Keyword, But Conventional**

   - GraphQL الزام نمی‌کند که root query type نامش Query باشد، اما این قرارداد رایج است.

## Voyager

**Introspects** endpoint در حال اجرای GraphQL شما را (با استفاده از قابلیت introspection داخلی GraphQL).

**Visualizes** schema را به‌شکل یک گراف که در آن:

● typeها node هستند.

● relationshipها بین typeها یال هستند.

به شما اجازه می‌دهد در typeها، فیلدها و relationshipها **کلیک کنید** تا بفهمید همه چیز چطور به هم وصل می‌شود.

فقط-خواندنی است — نمی‌توانید مثل GraphiQL یا Banana Cake Pop در آن query اجرا کنید، اما می‌توانید ساختار را کاوش کنید.

#### When we use Voyager?

● فهمیدن **schemaهای پیچیدهٔ GraphQL** (به‌ویژه وقتی یک schema موجود را به ارث می‌برید).

- Onboard کردن **توسعه‌دهندگان تازه** که باید «تصویر بزرگ» مدل دادهٔ شما را ببینند.

- Debugging relationshipهای بین typeها.

- مستندسازی API برای stakeholderهای غیر-توسعه‌دهنده.

## How to make Better documentation

**Use Schema Documentation Tools**

- **Voyager** → برای بصری‌سازی relationshipهای بین typeها.

- **GraphQL Docs** (مثل graphql-docs.com) → از introspection مستندات static تولید می‌کند.

- **Banana Cake Pop** (برای HotChocolate در .NET) → docstringها را به‌شکل inline نمایش می‌دهد هنگام کاوش.

- **SpectaQL** → schema شما را به یک سایت HTML زیبا تبدیل می‌کند.

- **Postman** یا **Insomnia** → مستندات schema مربوط به GraphQL را هم می‌توانند بخوانند و نمایش دهند.

### Type in GraphQl

- Object Types

- Scalar Types

- Enum Types

- Input Object Types

- Interface Types

- Union Types

- Special Root Types

   - **Query** — برای عملیات fetch (خواندن).

   - **Mutation** — برای عملیات نوشتن.

   - **Subscription** — برای به‌روزرسانی‌های real-time.

### Type in GraphQl

**Lists & Non-Null Types**

می‌توانید هر typeای را wrap کنید تا listها و قیدهای non-null را بیان کنید:

- [User] → لیستی از کاربران (لیست nullable و آیتم‌های nullable).

- [User!] → لیستی از کاربران (لیست nullable اما آیتم‌ها نباید null باشند).

- [User]! → لیست non-null (اما آیتم‌ها می‌توانند null باشند).

- [User!]! → لیست non-null از آیتم‌های non-null.

**Sort & Filter in graphQl**

<mark>_</mark> Mutation
