---
title: NET Aspire — متن اصلی
lang: fa
dir: rtl
tags:
  - dotnet-aspire
  - source
created: 2026-11-15
---

.NET Aspire

> [!note] دربارهٔ این فایل
> این فایل ترجمهٔ فارسی مطالب منبع اصلی (`NET Aspire.md`) است. متن اصلی انگلیسی است (اسلایدهای مجموعه)؛ در این نسخه **هر بخش متنی به فارسی روان ترجمه شده** و **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند**. بلوک‌های تصویر (picture text)، دستورها و codeها همان‌طور که هستند آمده‌اند.

<!-- Start of picture text -->
.NET Aspire<br><!-- End of picture text -->

**Introduction to** <mark>Gm</mark>

<!-- Start of picture text -->
.NET Aspire<br><!-- End of picture text -->

**All Learning Resources** ~~—~~ <u>aka.ms/letslearn/dotnet/aspire</u>

**Workshop Repository** ~~a~~ <u>github.com/dotnet-presentations/dotnet-aspire-workshop</u>

## Build anything with a unified platform

<!-- Start of picture text -->
.NET<br>Cloud Web Desktop Mobile Gaming IoT AI<br>+ Windows Linux macOS + NuGet GitHub<br>Visual Studio Visual Studio CLI Integrations, tools,<br> Code library vendors<br>Tools Operating system Ecosystem<br><!-- End of picture text -->

**Every App Needs**

Observability

Resiliency Scalability Manageability

## .NET 9 Includes

Observability

Resiliency

Scalability

**Built in metrics with dimensions New Polly based AOT resiliency packages** (increased density) **DI integration for metrics SignalR Stateful Reconnect Performance Better Logging support Chiseled Ubuntu** (faster, can object serialization) **Enrichment Redaction Testing fakes for Logging & Metrics**

Manageability

**Certificate auto-rotation support in Kestrel**

**It’s Still Not Easy 🙁**

Complex

Getting Started Choices Paved Path

<!-- Start of picture text -->
.NET Aspire<br><!-- End of picture text -->

**A cloud ready stack for building observable, production ready, distributed applications**

<!-- Start of picture text -->
.NET Aspire<br><!-- End of picture text -->

**What does that mean? Who is it for? Should I use it?**

<!-- Start of picture text -->
8. ee<br>; gs % . J<br>4<br>Ready for anew adventure?<br>Start the season with the latest in clothing and equipment.<br>@ Aisviser one <.<br><!-- End of picture text -->

<!-- Start of picture text -->
8, Ae<br>= Be G Cloud<br>Services<br>eet! .<br>Web App<br>a si<br>Blazor App — Data Source<br>Ready for anew adventure? fd<br>Start the season with the latest in clothing and equipment.<br><!-- End of picture text -->

<!-- Start of picture text -->
8, Ae<br>; a= my” Cloud<br>Services<br>eet! .<br>Web App<br>8 ¢/ A @ GEES Backend API « PostgreSQL<br>Blazor App p_ , Identity<br>Ready for anew adventure? Catalog<br>Start the season with the latest in clothing and equipment. Order<br>Basket<br>Payment<br><!-- End of picture text -->

<!-- Start of picture text -->
Cloud<br>nN Services<br>Client<br>Apps Identity Service<br>Mobile BFF Identity API PostgreSQL<br>z+<br>OpenAI<br>Mobile App<br>Catalog Service<br>Mobile API<br>Catalog API PostgreSQL<br>Order Service<br>Ordering API<br>Web App PostgreSQL<br>Order Processor Event Bus<br>Browser<br>Basket Service<br>Blazor App<br>ao LE     Basket API =  ee Redis e ]<br>Payment Service<br>Payment Processor<br>Admin Services<br>Webhook Client Webhooks Service Observability<br>Webhooks API PostgreSQL<br><!-- End of picture text -->

<!-- Start of picture text -->
.NET Aspire<br><!-- End of picture text -->

**Works with ALL scale of applications and grows with you!**

**A cloud ready stack for building observable, production ready, distributed applications Smart Defaults Developer Dashboard Orchestration Service Discovery Integrations Deployment**

## Quick Start

<!-- Start of picture text -->
Prerequisites<br>To work with .NET Aspire, you need the following installed locally:<br>e .NET 8.02 or .NET 9.02<br>آ¢ An OCI compliant container runtime, such as:<br>آ© Docker Desktopâ€™ or Podman/ . For more information, see Container runtime.<br>e An Integrated Developer Environment (IDE) or code editor, such as:<br>آ© Visual Studio 2022â€‌ version 17.9 or higher (Optional)<br>آ© Visual Studio Codeâ€™ (Optional)<br>آ© C# Dev Kit: Extensionâ€™ (Optional)<br>آ© JetBrains Rider with .NET Aspire plugin? (Optional)<br>For more information, see .NET Aspire setup and tooling, and .NET Aspire SDK.<br><!-- End of picture text -->

Link: https://learn.microsoft.com/en-us/dotnet/aspire/get-started/build-your-first-aspire-app?pivots=visual-studio

-NET Aspire provides APIs for expressing resources and dependencies within your distributed application. In addition to these APIs, there's tooling that enables several compelling scenarios. The orchestrator is intended for local development purposes and isn't supported in production environments.

Before continuing, consider some common terminology used in .NET Aspire:

- آ¢ App model: A collection of resources that make up your distributed application

   - (DistributedApplication), defined within the Aspire.Hosting.ApplicationModel namespace. For a more formal definition, see Define the app model.

- آ¢ App host/Orchestrator project: The .NET project that orchestrates the app model, named with the *AppHost suffix (by convention).

- آ¢ Resource: A resource is a dependent part of an application, such as a .NET project, container, executable, database, cache, or cloud service. It represents any part of the application that can be managed or referenced.


- آ¢ **Integration**: یک integration یک بستهٔ NuGet است — یا برای app host که یک resource را model می‌کند، یا بسته‌ای که یک client را برای استفاده در یک app مصرف‌کننده پیکربندی می‌کند. برای اطلاعات بیشتر، *.NET Aspire integrations overview* را ببینید.

- آ¢ **Reference**: یک reference یک ارتباط بین resourceها تعریف می‌کند، که به‌شکل یک dependency با API مربوط به `WithReference` بیان می‌شود. برای اطلاعات بیشتر، *Reference resources* یا *Reference existing resources* را ببینید.

# DEMO

Initial App Walkthrough

**Clone: https://github.com/dotnet-presentations/dotnet-aspire-workshop**

**A cloud ready stack for building observable, production ready, distributed applications Smart Defaults Developer Dashboard Orchestration Service Discovery Integrations Deployment**

**.NET Aspire Service Defaults**

Observability

Resiliency Health Checks

#### **Observability**

```
publicstaticIHostApplicationBuilderConfigureOpenTelemetry(this
IHostApplicationBuilderbuilder)
    {
builder.Logging.AddOpenTelemetry(logging=>
        {
logging.IncludeFormattedMessage=true;
logging.IncludeScopes=true;
        });
builder.Services.AddOpenTelemetry()
.WithMetrics(metrics=>
            {
metrics.AddAspNetCoreInstrumentation()
.AddHttpClientInstrumentation()
.AddRuntimeInstrumentation();
            })
.WithTracing(tracing=>
            {
tracing.AddAspNetCoreInstrumentation()
.AddHttpClientInstrumentation();
            });
builder.AddOpenTelemetryExporters();
returnbuilder;
    }
```

#### **Observability**

```
privatestaticIHostApplicationBuilderAddOpenTelemetryExporters(this
IHostApplicationBuilder
builder)
    {
varotlpEndpoint=
builder.Configuration["OTEL_EXPORTER_OTLP_ENDPOINT"];
varuseOtlpExporter=!string.IsNullOrWhiteSpace(otlpEndpoint);
if (useOtlpExporter)
        {
builder.Services.AddOpenTelemetry().UseOtlpExporter();
        }
```

```
        // Uncomment the following lines to enable the Azure Monitor exporter
        //if (!
string.IsNullOrEmpty(builder.Configuration["APPINSIGHTS_CONNECTION"]))
        //{
        //    builder.Services.AddOpenTelemetry()
        //       .UseAzureMonitor();
        //}
```

```
returnbuilder;
    }
```

**Resiliency** <mark>(t;e®LTLCt‘(‘( SS</mark> `builder.Services.ConfigureHttpClientDefaults(http => { // Turn on resilience by default http.AddStandardResilienceHandler(); });`

#### **Health Checks**

```
publicstaticIHostApplicationBuilderAddDefaultHealthChecks(this
IHostApplicationBuilder
builder)
    {
builder.Services.AddHealthChecks()
            // Add a default liveness check to ensure app is responsive
.AddCheck("self", () =>HealthCheckResult.Healthy(),
["live"]);
```

```
returnbuilder;
    }
publicstaticWebApplicationMapDefaultEndpoints(thisWebApplication
app)
    {
if (app.Environment.IsDevelopment())
        {
app.MapHealthChecks("/health");
app.MapHealthChecks("/alive", newHealthCheckOptions
            {
Predicate=r=>r.Tags.Contains("live")
            });
        }
```

```
returnapp;
    }
```

# DEMO

.NET Aspire - Smart Defaults

# Q&A

.NET Aspire - Smart Defaults


**A cloud ready stack for building observable, production ready, distributed applications Smart Defaults Developer Dashboard Orchestration Service Discovery Integrations Deployment**

<!-- Start of picture text -->
AX -NET Aspire<br><!-- End of picture text -->

Developer Dashboard Structured Logs Metrics <mark>.</mark> Distributed Traces <mark>></mark> Dependencies <mark>ba</mark>

<!-- Start of picture text -->
3<br>r<br><!-- End of picture text -->

## Integrating the Developer Dashboard

<!-- Start of picture text -->
Standalone .NET Aspire App Host<br>>  @ Connected Services<br>docker run --rm -it `  4 #8 Dependencies<br>     -p 18888:18888 `  db @& Analyzers<br>     -pdocker run --rm -it -p 18888:18888 -p 4317:18889 -d --name aspire-dashboard  4317:18889mcr.microsoft.com/dotnet/aspire-dashboard:8.0.0 -d `  b  *f) Frameworks<br>Db  '@ Packages<br>     --name aspire-dashboard `<br>4 & Projects<br>     mcr.microsoft.com/dotnet/aspire- Ey AspireApp7.ApiService<br>dashboard:9.0.0 EE AspireApp7.Web<br>> Sal Properties<br>> [D) appsettings.json<br>> C# Program.cs<br><!-- End of picture text -->

**A cloud ready stack for building observable, production ready, distributed applications**

**Smart Defaults Developer Dashboard Orchestration Service Discovery**

**Integrations**

**Deployment**

<!-- Start of picture text -->
Sp ‘ Solution ‘WebfrontEnd&’ Property Pages<br>“compounds”: [<br>{<br>“configurations”: [ Startup Project Single startup projet<br>1 wation Pr<br>}<br>configurations”: [ MyWebapi Start without debugging<br>{ Weofrontinda Stact<br>"request": #<br>hb “projectPath™: el<br>"name": 4<br>“projectpath™:<br>_} ) [x cancel<br><!-- End of picture text -->

Orchestration Before

<!-- Start of picture text -->
AX -NET Aspire<br><!-- End of picture text -->

##### Orchestration

```
varbuilder = DistributedApplication.CreateBuilder(args);
builder.AddProject<Projects.ApiService>("apiservice");
builder.AddProject<Projects.Web>("webfrontend");
builder.Build().Run();
```

<!-- Start of picture text -->
| AspireApp7.ApiService<br>EE AspireApp7.Web<br>> 3 Properties<br>4) AspireApp7.AppHost ~ [® https ~ [> > [BD appsettings,json<br>> C# Program.cs<br>A AspireApp7 O08<br>& = ;<br>2. Resources =O filter<br>&console Type Name State Start time Source Endpoints Logs Details<br>©} Project apiservice @ Running —2:34:57 PM AspireApp7.ApiServi... View View<br>Structured<br>@ Project webfrontend @ Running 2:34:57 PM AspireApp7.Web.cs... https://localhost:7107, View View<br>Traces<br>GQ<br>Metrics<br><!-- End of picture text -->

After with .NET Aspire

# DEMO

.NET Aspire - Orchestration

# Q&A

.NET Aspire - Orchestration

<!-- Start of picture text -->
a Debug = Any CPU > bees =f wa. Biba) s5\A : & cei cope wer rcv<br>Eicropicoiod TeicaiaFomt TBWeatcfomD a ci@nOnytopoane a Foe Be &-\ 42<br>app .UseSwagger(); see seaseeceneia ta<br>app .UseSwaggerUI(); _ ho moyen<br>18 Iapp.UseHttpsRedirection(); a cPo<br>v summaries<br>{ = new[] 4<br>i;<br>v app.MapGet("/weatherforecast", () ><br>{<br>v forecast = Enumerable.Range(1, 5).Select(index =><br>v ¢<br>DateOnly. FromDateTime(DateTime. Now. AddDays(index)),<br>Random. Shared .Next(-20, 55),<br>sumnaries[Random. Shared .Next(summaries.Length)]<br>»)<br>ToArray();<br>return forecast;<br>») :<br><!-- End of picture text -->

Visual Studio Tooling for .NET Aspire

**A cloud ready stack for building observable, production ready, distributed applications**

**Smart Defaults Developer Dashboard Orchestration Service Discovery Integrations Deployment**

## Service Discovery Before


```
{
"Logging": {
```

```
"LogLevel": {
"Default": "Information",
```

```
"Microsoft.AspNetCore": "Warning"
    }
  },
```

```
"AllowedHosts": "*",
```

```
"ProductEndpoint": "http://localhost:5228",
```

```
"ProductEndpointHttps":
```

```
"https://localhost:7130"
```

```
}
```

```
builder.Services.AddHttpClient<ProductService>(c =>
{
```

```
var url = builder.Configuration["ProductEndpoint"] ?? throw
new
```

```
        InvalidOperationException("ProductEndpoint is not
set");
```

```
    c.BaseAddress = new(url);
```

### <mark>Service Discovery</mark>

```
varbuilder = DistributedApplication.CreateBuilder(args);
```

```
varapiService =
builder.AddProject<Projects.ApiService>("apiservice");
builder.AddProject<Projects.Web>("webfrontend")
.WithReference(apiService);
builder.Build().Run();
```

```
builder.Services.AddHttpClient<WeatherApiClient>(clie
nt =>
    {
client.BaseAddress =
new("https+http://apiservice");
    });
```

<!-- Start of picture text -->
|.2. Resources =O tte<br>2, we Name state start time Source Endpoints Logs Detail<br>Ei Project apisewice @ Running 2509 PM Aspirehpp7 ApiSerice proj a View View<br>suatas<br>Project webfrontend @ Running 2:45:09 PM AspireApp7.Web.csproj https/Aocalhos:7107, EB View View:<br>g Project: webfrontend ao x<br>Viewlogs OG % Q Fil<br>Name Value<br>OTFL_EXPORTER_OTP_HEADERS scotip- api key-b273a05e1S3an5anebsect027daede3 ms<br>OTEL_EXPORTER_OTLP_PROTOCOL grpc ™<br>OTEL, METRIC EXPORT INTERVAL 1000 *<br>OTEL RESOURCE ATTRIBUTES service instance.d=webtrontend-Adumbn8 .<br>OTFL_SERVICE_NAME webfrontend nS<br>OTEL_TRACES SAMPLER aivays_on »<br>services_apiservice_http 0 httpy/ocalhost5378 *®<br>senices_apiservce_hitps_0 netps/flocalhost 7578 ®<br><!-- End of picture text -->

There are still connection strings 😀

# DEMO

.NET Aspire - Service Discovery

# Q&A

.NET Aspire - Service Discovery

**A cloud ready stack for building observable, production ready, distributed applications Smart Defaults Developer Dashboard Orchestration Service Discovery**

**Integrations Deployment**

<!-- Start of picture text -->
.NET Aspire<br>GT Integrations Nuget Gallery | Home<br>—tC—~ — :<€>6 https://www.nuget.org E<br>Zs redis ibRabbit Create .NET apps faster with NuGet<br>Ls-<br>© fsi eogeere —3 377,338<br>gs & & a4 Se<br>===! mmc =  © Se<br><!-- End of picture text -->

به‌طور خودکار container image را pull می‌کند و آن را در Docker یا Podman شروع می‌کند! Hosting Integration `var builder = DistributedApplication.CreateBuilder(args);` <mark>AX -NE</mark> T Aspire <mark>®</mark> `var postgres = builder.AddPostgres("postgres").WithPgAdmin(); var db = postgres.AddDatabase("db"); var cache = builder.AddRedis("cache"); var apiService =` — `builder.AddProject<Projects.ApiService>("apiservice") .WithReference(db); builder.AddProject<Projects.Web>("webfrontend")` — `.WithReference(apiService) .WithReference(cache); builder.Build().Run();`

<!-- Start of picture text -->
AX -NET Aspire<br><!-- End of picture text -->

Client Integration `var builder = WebApplication.CreateBuilder(args);` سرویس را پیکربندی می‌کند `builder.AddServiceDefaults();` با retryها، `builder.AddRedisOutputCache("cache");` health checkهای متناظر، `builder.Services.AddRazorComponents() .AddInteractiveServerComponents();` logging و telemetry!!!! `var app = builder.Build(); app.UseOutputCache(); app.MapRazorComponents<App>() .AddInteractiveServerRenderMode(); app.MapDefaultEndpoints(); app.Run();`

# DEMO


.NET Aspire - Integrations

# Q&A

.NET Aspire - Integrations

**A cloud ready stack for building observable, production ready, distributed applications Smart Defaults Developer Dashboard Orchestration Service Discovery**

**Integrations Deployment**

## Flexibly Integrations and Deployment

**Flexible Integrations & Deployment**

How You Do It Today!

AWS CDK Azure Dev CLI Visual Studio

<!-- Start of picture text -->
Qf File Edt View Gt Project Build Debug Test Anahze Tools tensions Window Help © Search~ _MyileatherHub 2 - o x<br>-° 8-888 9- Debug = Any CPU 2 @rpptiost- pits D> -O- BA.) Lh sz A : & Githiud Copiiot A | INT PREVIEW<br>Programas X AppHost Api MyWeatherHub © | Sohaion Explorer =e<br>TApptiost : E 7? 2)0-so0\m- +2<br>rf 1 var builder = DistributedApplication.CreateBuilder(args); |Search Solin Explorer (Ct) e-<br>23 var cache = builder.AddRedis("cache") 1arBaiSolutiondinMyWeatherHub’ (4 of 4 projects)<br>4 .WithRedisCommander() ; = > @ Connected Services<br>> 58 Dependencies<br>6= var api7 = builder.AddProject<Projects_ .Api>("api")| PBI) appsetingsjson<br>-WithReference(cache); D> >Bl MyWeathercm Program.ce<br>8 > 8G SewiceDefauks<br>var web = builder. AddProject<Projects.MyleatherHub>("myweatherhub")<br>10 .WithReference(api);<br>13 builder. Build().Run();<br>1658 )1H@  ONoiesfond | > tee Gwsn [mas [Gur GEHUEC.. Soden... GitChang. Notict<br>Error list Output<br>Tl Reedy 11.0/0= 2.3 $? update-containers = 1 letsleam-dotnet-aspire= Qy<br><!-- End of picture text -->

**A cloud ready stack for building observable, production ready, distributed applications Smart Defaults Developer Dashboard Orchestration Service Discovery Integrations Deployment**

<!-- Start of picture text -->
A\ ‘NET Aspire<br><!-- End of picture text -->

<!-- Start of picture text -->
ae =<br><!-- End of picture text -->

<!-- Start of picture text -->
a Sl ST crenata renova<br><!-- End of picture text -->

<!-- Start of picture text -->
Bee eee oe =<br><!-- End of picture text -->

**Easy to get started Easy to build Easy to deploy** SDK Workload Service discovery Single command run Templates Developer dashboard App topology in C# Integrations Logs, metrics, distributed traces Cloud deployment

# DEMO

.NET Aspire – Starter Project

# Q&A

.NET Aspire – Starter Project

<!-- Start of picture text -->
Date | Temp.(C) Temp. (F) Summary<br>2024 j<br>fp V ; is , on 2024 ’<br>Date Temp. (C) Temp. (F) Summary 2a ot<br>2024-01-05 -8 18 Mild : :<br>2024-01-06 33 1 Cool<br>2024-01-07 -12 11 Freezing<br>2024-01-08 33 1 Cool<br>2024-01-09 5 40 Bracing Angular<br>Hello, weather venta<br>Date Temp.(€) Temp. (F) Summary Learnwith Tutorials<br>2024.01.05 45 1 Coo<br><!-- End of picture text -->

**Add to any app**

<!-- Start of picture text -->
.NET Aspire for Everyone! builder.AddNpmApp("angular",<br>"../AspireJavaScript.Angul<br>    .WithReference(apiService)<br>    .WithHttpEndpoint(env: "PORT")<br>    .WithExternalHttpEndpoints()<br>    .PublishAsDockerFile();<br>4 AspireJavaScript O08<br>3) =<br>2. Resources = 2 Filte<br>&console Type Name State Start time Source Endpoints Logs Det...<br>e Execut... angular Running 10:20:18 AM npm http://localhost:55573 View View<br>Structured<br>aa Execut... react Running 10:20:18 AM npm http://localhost:55574 View View<br>Traces<br>Execut... vue Running 10:20:18 AM npm http://localhost:55575 View View<br>i)<br>Metrics Project weatherapi Running 10:20:18 AM AspireJavaScript.Mi... View View<br><!-- End of picture text -->

**A cloud ready stack for building observable, production ready, distributed applications Smart Defaults Developer Dashboard Orchestration Service Discovery Integrations Deployment**

## References:

- API and WebSite To ServiceDefaul

- Apphost To API and WebSite

<!-- Start of picture text -->
AX .NET Aspire<br><!-- End of picture text -->

**Learning Resources .NET Aspire Videos** ~~<u>a</u>~~ <u>aka.ms/letslearn/dotnet/aspire aka.ms/aspire/videos</u> **Documentation Engage with team on GitHub** ~~<u><mark>a</mark></u>~~ <u>aka.ms/dotnet-aspire github.com/dotnet/aspire</u> **Presenter** /@Account **Name** ~~<mark>i</mark>~~ /@Account Company Name

**چرا؟**

- **<u>Orchestration:</u>** .NET Aspire قابلیت‌هایی برای اجرا و اتصال اپلیکیشن‌های چندپروژه‌ای و dependencyهایشان برای environmentهای توسعهٔ محلی فراهم می‌کند.
- **<u>Integrations</u>**: integrationهای .NET Aspire بسته‌های NuGet برای سرویس‌های رایج مثل Redis یا Postgres هستند، با interfaceهای استاندارد که تضمین می‌کنند به‌شکل یکدست و یکپارچه با اپ شما وصل شوند.
- **<u>Tooling:</u>** .NET Aspire با templateهای پروژه و تجربه‌های tooling برای Visual Studio، Visual Studio Code و .NET CLI می‌آید تا به شما در ساختن و کار با پروژه‌های .NET Aspire کمک کند. ~~<mark>pS</mark>~~
