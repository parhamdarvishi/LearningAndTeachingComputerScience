---
title: Entityها
lang: fa
dir: rtl
chapter: 34
section: Tactical Design
tags:
  - ddd
  - entity
  - identity
created: 2026-11-14
---

> [!abstract] فصل ۳۴ — Tactical Design
> یک **Entity** objectی است که عمدتاً با **هویت** خود تعریف می‌شود — مفهومی گره‌خورده به business logic که ماهیتش با تغییر صفت‌هایش عوض نمی‌شود.

# ۳۴ — Entityها

## تعریف

> **objectی که عمدتاً با هویت آن تعریف می‌شود، entity نام دارد.**

یک کلاس یک **قالب** برای یک object و مفهومی بسیار کلی است. یک **entity** **اهمیت معنایی بیشتری** دارد: دربارهٔ یک **شیء واقعی** است — یک کارمند، یک دانشجو… — و به یک **مفهوم** (و معمولاً به **business logic**) **گره خورده** است.

## دو ویژگی

> [!important] چه چیزی یک entity را entity می‌کند
> - به یک **مفهوم domain** گره خورده و business logic حمل می‌کند.
> - **با تغییر صفت‌هایش ماهیتش عوض نمی‌شود.**

| پرسش | پاسخ Entity |
| -------- | ------------- |
| چه چیزی هویتش را تعیین می‌کند؟ | **Id** آن (نه نامش، نه داده‌اش) |
| دو entity می‌توانند دادهٔ یکسان داشته باشند؟ | بله — همچنان دو entity متفاوت‌اند |
| صفت‌هایش می‌توانند عوض شوند؟ | بله — این عادی است |
| با تغییر صفت‌ها هویتش عوض می‌شود؟ | **نه** |
| برابری | مقایسهٔ `Id` |

## هویت در برابر صفت‌ها

```text
   Object diagram                         Database representation
   ──────────────────────────             ─────────────────────────
   matriculationNumber = 1                MATRICULATION_NUMBER | EMAIL
   name = "Wempe"                         ---------------------+----------------
   email = smail@example.com                       1          | smail@example.com
```

سطر می‌تواند به‌روز شود (یک ایمیل تازه، یک نام تازه)، و همچنان **همان دانشجو** است، چون `matriculationNumber` عوض نشده.

> [!example] در کد
> ```csharp
> public sealed class Student
> {
>     public int MatriculationNumber { get; }   // identity — immutable
>     public string Name { get; private set; }  // attribute — changeable
>     public Email Email { get; private set; }  // value object
>
>     public void Rename(string name) { /* rules here */ Name = name; }
>
>     public override bool Equals(object? obj) =>
>         obj is Student other && other.MatriculationNumber == MatriculationNumber;
>
>     public override int GetHashCode() => MatriculationNumber.GetHashCode();
> }
> ```

## Entity در برابر Value Object

> [!warning] اشتباه کلاسیک
> استفاده از یک **Value Object** جایی که Entity لازم است (یا برعکس) رایج‌ترین خطای مدل‌سازی در DDD است:

| نشانه | علت |
| ------- | ----- |
| دو customer «متفاوت» ادغام می‌شوند | برابری value-object برای یک entity به کار رفته |
| تغییر یک آدرس یک customer تازه می‌سازد | هویت entity مدل نشده |
| Id از داده‌ها تولید می‌شود | هویت با صفت‌ها اشتباه شده |
| `Equals` همهٔ propertyها را روی یک entity مقایسه می‌کند | entity مثل value object رفتار می‌کند |

> [!tip] آزمون
> *«اگر دادهٔ این object کاملاً عوض شود، آیا همچنان همان چیز است؟»*
> **بله** → Entity (customerی که آدرسش را عوض می‌کند همان customer است).
> **نه** → Value Object (آدرسی که خیابانش را عوض می‌کند آدرس دیگری است).

## Entityها در model

| جنبه | راهنما |
| ------ | -------- |
| هویت | یک **Id نوع‌دار** (مثلاً `StudentId`) بهتر از `int` خام |
| قابلیت تغییر | فقط از طریق **متدهایی** که عملیات کسب‌وکاری را بیان می‌کنند |
| Constructorها | باید یک entity **معتبر** بسازند — بدون وضعیت نامعتبرِ در میانه ([[28 - Life Cycle of Domain Objects]]) |
| ارجاع‌ها | entityهای دیگر را **با Id** در سراسر aggregateها نگه دارید ([[41 - Golden Rules]]) |
| Persistence | توسط ORM map می‌شود، اما model نمی‌داند چطور ([[32 - Active Record]]) |

> [!info] بعدی
> Entityها هویت حمل می‌کنند؛ بقیهٔ model از چیزهایی ساخته می‌شود که هویت ندارند — **Value Objectها**: [[35 - Value Objects]].

---

**قبلی:** [[33 - Domain Model]] · **فهرست:** [[00 - Index]] · **بعدی:** [[35 - Value Objects]]
