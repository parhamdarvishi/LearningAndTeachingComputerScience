---
title: Modularity
lang: fa
dir: rtl
chapter: 5
section: مبانی
tags:
  - architecture
  - foundations
  - modularity
  - cohesion
  - coupling
  - connascence
created: 2026-11-15
---

> [!abstract] فصل ۵ — مبانی
> **Modularity** توانایی شکستن یک سیستم به بخش‌هایی است که بتوانند مستقل از هم فهمیده، تغییر داده و دوباره استفاده شوند. با سه نیرو سنجیده می‌شود: **cohesion** (چقدر اجزای *داخل* یک module به هم مرتبط‌اند)، **coupling** (چقدر moduleها به هم وابسته‌اند) و **connascence** (کدام تغییر، کدام تغییر دیگر را اجباری می‌کند).

# ۵ — Modularity

## Cohesion

> [!important] تعریف
> **Cohesion** معیاری از **این است که اجزا چقدر به یکدیگر مرتبط‌اند**.
>
> یک **module** جایی است که **همهٔ اجزا باید با هم بسته‌بندی (package) شوند**.

Cohesion بالا یعنی هر چیزی که داخل یک module است به یک *دلیل* تعلق دارد — یک مفهوم، یک مسئولیت، یک دلیل برای تغییر. Cohesion پایین یعنی module یک کیسهٔ بی‌قاعده است.

## Coupling

**Coupling** میزان **وابستگی** یک module به module دیگر است. Coupling هرگز نمی‌تواند صفر باشد — moduleها باید همکاری کنند وگرنه سیستم کاری نمی‌کند — اما می‌تواند *کنترل* شود.

| | Cohesion بالا | Cohesion پایین |
| --- | --- | --- |
| **Coupling پایین** | ✅ هدف | قابل قبول |
| **Coupling بالا** | شکننده اما مرتب | ❌ بدترین جا |

> [!tip] جهت trade-off
> **cohesion را بالا** و **coupling را پایین** ببرید و آن‌ها را **متوازن** نگه دارید: moduleی که در انزوا بیش از حد cohesive باشد آن‌قدر بزرگ می‌شود که به همه‌چیز دیگر couple می‌شود.

## Connascence

> [!important] تعریف
> **Connascence:** دو component **connascent** هستند اگر تغییر در یکی **مستلزم تغییر دیگری** باشد تا درستی کلی سیستم حفظ شود.

Connascence همان coupling *از دریچهٔ تغییر* است: پاسخ می‌دهد *«اگر این فایل را ویرایش کنم، امروز چه چیز دیگری باید ویرایش شود؟»*

```text
   Without connascence            With connascence
   ────────────────────           ────────────────
     ┌────┐   ┌────┐                ┌────┐◄──────┐
     │ A  │   │ B  │                │ A  │       │ change in A
     └────┘   └────┘                └────┘       │ forces a change
      independent                  ┌────┐───────┘ in B
                                   │ B  │
                                   └────┘
```

> [!example] connascence روزمره
> یک *magic string* مشترک، یک قانون business تکراری، نام ستون پایگاه داده که در سه سرویس hard-code شده، یا دو کلاس که باید همیشه با هم deploy شوند.

> [!info] بعدی
> نیروهای بالا همان چیزی است که `-ilities` معماری روی آن عمل می‌کنند → [[06 - Architecture Characteristics]].

---

**قبلی:** [[04 - Technical Breadth vs Technical Depth]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Architecture Characteristics]]

#architecture/foundations
