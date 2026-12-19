---
title: REST API with ASP.NET Core — فهرست
lang: fa
dir: rtl
tags:
  - rest-api
  - aspnet-core
  - index
created: 2026-12-19
---

> [!abstract] REST API با ASP.NET Core
> یک مرجع کامل و فصل‌به‌فصل: از **اینکه API چیست**، از طریق **HTTP semantics**، تا **ASP.NET Core**، **security**، **observability**، **الگوهای معماری** و **EF Core**.
>
> **۱۰۰ یادداشت** · دقیقاً به ترتیب مطالب اصلی.

---

## 🟪 ۱. مبانی · `01 – 06`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is an API]] |
| 02 | [[02 - API Protocols and Styles (Part 1)]] |
| 03 | [[03 - API Protocols and Styles (Part 2)]] |
| 04 | [[04 - API Use Cases (Part 1)]] |
| 05 | [[05 - API Use Cases (Part 2)]] |
| 06 | [[06 - API Use Cases (Part 3)]] |

## 🟦 ۲. مبانی REST · `07 – 08`

| # | یادداشت |
| :-: | ---- |
| 07 | [[07 - What is REST]] |
| 08 | [[08 - What is a RESTful API]] |

## 🟩 ۳. HTTP · `09 – 20`

| # | یادداشت |
| :-: | ---- |
| 09 | [[09 - HTTP Basics]] |
| 10 | [[10 - Characteristics of HTTP]] |
| 11 | [[11 - An Overview of HTTP]] |
| 12 | [[12 - HTTP Transport Layer - TCP and TLS]] |
| 13 | [[13 - Which API Styles Use HTTP]] |
| 14 | [[14 - What is a Protocol]] |
| 15 | [[15 - Different Types of Protocols]] |
| 16 | [[16 - URI, URL, and More]] |
| 17 | [[17 - Difference Between URI and URL]] |
| 18 | [[18 - HTTP Status Code Classes]] |
| 19 | [[19 - Request Headers]] |
| 20 | [[20 - Response Headers]] |

## 🟨 ۴. ASP.NET Core · `21 – 27`

| # | یادداشت |
| :-: | ---- |
| 21 | [[21 - ASP.NET Core Overview]] |
| 22 | [[22 - ASP.NET Core Contents]] |
| 23 | [[23 - Program.cs]] |
| 24 | [[24 - Turning a Class into a Controller]] |
| 25 | [[25 - ControllerBase and Its Value]] |
| 26 | [[26 - Types of Web API Action Results]] |
| 27 | [[27 - Dependency Injection]] |

## 🟧 ۵. Controllerها، Attributeها و Filterها · `28 – 36`

| # | یادداشت |
| :-: | ---- |
| 28 | [[28 - Swagger Setup]] |
| 29 | [[29 - Attributes]] |
| 30 | [[30 - Filters]] |
| 31 | [[31 - Filter Order]] |
| 32 | [[32 - Filter vs Middleware]] |
| 33 | [[33 - Attributes Recap]] |
| 34 | [[34 - ServiceFilter and TypeFilter]] |
| 35 | [[35 - Middleware]] |
| 36 | [[36 - Important Interfaces and Classes]] |

## 🟥 ۶. Serviceها، Lifetimeها و Middleware Pipeline · `37 – 50`

| # | یادداشت |
| :-: | ---- |
| 37 | [[37 - Service Lifecycle]] |
| 38 | [[38 - Injecting Services with Different Lifetimes]] |
| 39 | [[39 - ApiController Attribute]] |
| 40 | [[40 - Applying ApiController Globally]] |
| 41 | [[41 - Attribute Routing]] |
| 42 | [[42 - Before You Start a Project]] |
| 43 | [[43 - CORS]] |
| 44 | [[44 - Error Handling]] |
| 45 | [[45 - Run, Use, Map in Middlewares]] |
| 46 | [[46 - Middleware by Request Delegate]] |
| 47 | [[47 - Middleware by Convention]] |
| 48 | [[48 - Factory Based Middleware]] |
| 49 | [[49 - Exceptions vs Result Pattern]] |
| 50 | [[50 - Result Pattern]] |

## 🟪 ۷. امنیت و Identity · `51 – 60`

| # | یادداشت |
| :-: | ---- |
| 51 | [[51 - Identity Service (Part 1)]] |
| 52 | [[52 - Problem Details]] |
| 53 | [[53 - CQRS Pattern]] |
| 54 | [[54 - MediatR]] |
| 55 | [[55 - Attributes in C Sharp]] |
| 56 | [[56 - Identity Service (Part 2)]] |
| 57 | [[57 - Identity Service (Part 3)]] |
| 58 | [[58 - Token Payload]] |
| 59 | [[59 - Host]] |
| 60 | [[60 - Configuration]] |

## 🟦 ۸. Configuration، Environmentها و Logging · `61 – 69`

| # | یادداشت |
| :-: | ---- |
| 61 | [[61 - Options Pattern]] |
| 62 | [[62 - launchSettings.json]] |
| 63 | [[63 - Environments]] |
| 64 | [[64 - Making HTTP Requests]] |
| 65 | [[65 - Logging]] |
| 66 | [[66 - Serilog]] |
| 67 | [[67 - Background Service]] |
| 68 | [[68 - IHostedService vs BackgroundService]] |
| 69 | [[69 - Quartz.NET]] |

## 🟩 ۹. Performance، Metrics و امنیت Transport · `70 – 78`

| # | یادداشت |
| :-: | ---- |
| 70 | [[70 - API Performance]] |
| 71 | [[71 - Metrics]] |
| 72 | [[72 - Prometheus]] |
| 73 | [[73 - HTTPS, TLS and HSTS]] |
| 74 | [[74 - CancellationToken]] |
| 75 | [[75 - Cancellation]] |
| 76 | [[76 - SSL vs TLS (Part 1)]] |
| 77 | [[77 - SSL vs TLS (Part 2)]] |
| 78 | [[78 - SSL vs TLS (Part 3)]] |

## 🟨 ۱۰. الگوهای معماری · `79 – 85`

| # | یادداشت |
| :-: | ---- |
| 79 | [[79 - Software Architecture Patterns]] |
| 80 | [[80 - MVC]] |
| 81 | [[81 - MVP]] |
| 82 | [[82 - MVI]] |
| 83 | [[83 - MVVM]] |
| 84 | [[84 - VIPER]] |
| 85 | [[85 - Anemic vs Rich Domain Model]] |

## 🟧 ۱۱. Entity Framework Core · `86 – 89`

| # | یادداشت |
| :-: | ---- |
| 86 | [[86 - What is EF and ORM]] |
| 87 | [[87 - EF Core vs Dapper (Part 1)]] |
| 88 | [[88 - EF Core vs Dapper (Part 2)]] |
| 89 | [[89 - EF Core vs Dapper (Part 3)]] |

## 🟥 ۱۲. Binding، Validation و Mapping · `90 – 95`

| # | یادداشت |
| :-: | ---- |
| 90 | [[90 - Model Binding]] |
| 91 | [[91 - Packages for Validation]] |
| 92 | [[92 - FluentValidation]] |
| 93 | [[93 - IValidatableObject]] |
| 94 | [[94 - AutoMapper]] |
| 95 | [[95 - API Versioning]] |

## ⬛ ۱۳. Health Checks، EF Setup و Data Privacy · `96 – 100`

| # | یادداشت |
| :-: | ---- |
| 96 | [[96 - Health Checks]] |
| 97 | [[97 - Custom Health Check]] |
| 98 | [[98 - Install EF Core]] |
| 99 | [[99 - Migrations]] |
| 100 | [[100 - Data Redaction and Masking]] |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Next** تمام می‌شود، تا بتوانید کل کتاب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#rest-api/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای snippet اختیاری CSS که calloutهای رنگی و استایل کارت‌مانند اضافه می‌کند به `_style-snippet.md` در همین پوشه نگاه کنید.

#rest-api/index
