---
title: الگوهای معماری نرم‌افزار
lang: fa
dir: rtl
chapter: 79
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - design-patterns
created: 2026-12-19
---

> [!abstract] فصل ۷۹ — Architecture
> مقایسهٔ پنج الگوی معماری UI/application: **MVC**، **MVP**، **MVI**، **MVVM**، **VIPER**.

# ۷۹ — الگوهای معماری نرم‌افزار

## پنج الگو

| الگو | نام کامل | ایدهٔ اصلی |
| ------- | --------- | --------- |
| **MVC** | Model–View–Controller | سه لایه، controller مدل و view را به‌روز می‌کند |
| **MVP** | Model–View–Presenter | Presenter بین view و مدل میانجی‌گری می‌کند |
| **MVI** | Model–View–Intent | جریان یک‌طرفه مبتنی بر intentهای کاربر |
| **MVVM** | Model–View–ViewModel | data binding دوطرفه به یک view model |
| **VIPER** | View–Interactor–Presenter–Entity–Router | پنج لایه برای اپ‌های بزرگ |

## مقایسه

| جنبه | MVC | MVP | MVI | MVVM | VIPER |
| ------ | --- | --- | --- | ---- | ----- |
| لایه‌ها | 3 | 3 | 3 | 3 | **5** |
| جریان داده | دوطرفه | دوطرفه (از طریق presenter) | **یک‌طرفه** | data binding دوطرفه | ماژولار، routed |
| Testability | متوسط | **بالا** | **بالا** | بالا | **بالا** |
| Boilerplate | کم | متوسط | متوسط | متوسط | **زیاد** |
| تناسب بهتر | web appها | دسکتاپ/UI با منطق سنگین | UIهای reactive | frameworkهای data binding | اپ‌های عظیم |

## راهنمای تصمیم

```text
Small app, simple screens        → MVC
Needs testable presentation      → MVP
Reactive, state-driven UI        → MVI
Framework with data binding      → MVVM
Huge app, many teams, many flows → VIPER
```

> [!info] کدام‌یک برای یک API مهم‌اند؟
> برای یک REST API خالص، **هیچ‌کدام مستقیماً** — آن‌ها معماری UI را توصیف می‌کنند. آنچه منتقل می‌شود اصل زیرین است: **جداسازی orchestration از business ruleها**. در یک API ASP.NET Core این یعنی **controllerهای لاغر → application serviceها → domain model** (به [[53 - CQRS Pattern]] نگاه کنید).

> [!warning] Pattern ≠ architecture
> پذیرفتن نام یک الگو، ساختار خوب تولید نمی‌کند. یک پروژهٔ «MVC» که controllerش مستقیم با EF Core حرف می‌زند، همچنان یک اپ tightly coupled است.

---

**قبلی:** [[78 - SSL vs TLS (Part 3)]] · **بعدی:** [[80 - MVC]]

#rest-api/architecture
