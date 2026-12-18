---
title: Integration of Bounded Contexts
lang: fa
dir: rtl
chapter: 21
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - integration
  - strategic-design
created: 2026-11-14
---

> [!abstract] فصل ۲۱ — Context Mapping
> **Context Mapping** راه integrate کردن Bounded Contextهاست. هفت الگو، در چهار خانواده — هر کدام یک تصمیم دربارهٔ **چه کسی با چه کسی سازگار می‌شود**.

# ۲۱ — Integration of Bounded Contexts

## چیست

> [!quote] Context Mapping
> **Context Mapping** راهی است که Bounded Contextها **integrate می‌شوند**. می‌توان گفت *همان* راه وصل کردن آن‌هاست.

یک **Context Map** دیاگرام (و سند)ی است که برای هر جفت context نشان می‌دهد **چه کسی upstream است، چه کسی downstream و کدام الگو استفاده می‌شود**.

| مفهوم | معنا |
| ------- | ------- |
| **Upstream / Supplier** | contextی که قرارداد را **فراهم می‌کند**؛ تغییراتش به downstream فشار می‌آورد |
| **Downstream / Consumer** | contextی که با قرارداد **سازگار می‌شود** |
| **Pattern** | قاعدهٔ توافق‌شده برای اینکه این دو چطور مجازند به هم وابسته باشند |

## کاتالوگ

> [!important] الگوهای integration
> 1. **Cooperation**
>    - **Partnership** → [[22 - Partnership]]
>    - **Shared Kernel** → [[23 - Shared Kernel]]
> 2. **Customer–Supplier**
>    - **Conformist** → [[24 - Conformist]]
>    - **Anti-Corruption Layer (ACL)** → [[25 - Anti-Corruption Layer]]
>    - **Open-Host Service (OHS)** → [[26 - Open-Host Service]]
> 3. **Separate Ways** → [[27 - Bubble Context]]
> 4. **Bubble Context** — برای پیچیدن دور یک سامانهٔ legacy → [[27 - Bubble Context]]

## انتخاب یک الگو

| وضعیت | الگو | هزینه |
| --------- | ------- | ---- |
| دو تیم هم‌ترازند، هر دو مایل به تغییر با هم | **Partnership** | سربار هماهنگی |
| یک model **کوچک** و پایدار واقعاً مشترک است | **Shared Kernel** | جفت‌شدگی قوی |
| قرارداد upstream به‌قدر کافی خوب / استاندارد صنعت است | **Conformist** | از دست دادن خودمختاری |
| downstream یک **Core Domain** است | **Anti-Corruption Layer** | کد ترجمه |
| upstream باید به **چند** consumer خدمت کند | **Open-Host Service** | نظم قرارداد منتشرشده |
| سود واقعی در integrate کردن نیست | **Separate Ways** | تکرار |
| طرف دیگر یک سامانهٔ legacy است که نمی‌توانید تغییرش دهید | **Bubble Context** | لایهٔ اضافه |

## دیاگرام وابستگی

```text
        Cooperation                    Customer–Supplier
 ┌─────────────────────┐        ┌────────────────────────────┐
 │ Partnership ◄─────► │        │ Upstream  ──contract──►     │
 │ Shared Kernel       │        │   Downstream reacts:        │
 │  (shared code)      │        │     Conformist  (accepts)   │
 └─────────────────────┘        │     ACL         (translates)│
                                │     OHS   (upstream adapts) │
                                └────────────────────────────┘

        Isolation
 ┌─────────────────────────────────────────────┐
 │ Separate Ways      Bubble Context (legacy)  │
 └─────────────────────────────────────────────┘
```

> [!tip] قاعده‌ای که بیشتر بحث‌ها را فیصله می‌دهد
> **قدرت از الگو تبعیت می‌کند، نه برعکس.** بپرسید: *«اگر قرارداد ماه بعد عوض شود، چه کسی کار را انجام می‌دهد؟»* پاسخ upstream و downstream را تعریف می‌کند — و بعد الگو از آن تبعیت می‌کند.

> [!warning] هر الگو یک قیمت دارد
> integration مجانی وجود ندارد. Shared Kernel راحتی را با جفت‌شدگی می‌خرد؛ Conformist سرعت را با خودمختاری؛ ACL استقلال را با کد ترجمه. تصمیم بگیرید **کدام هزینه را می‌توانید بپردازید**، و آن را روی نقشه بکشید.

## مستندسازی نقشه

| عنصر | باید روی نقشه باشد |
| ------- | ------------------ |
| Contextها | نام + هدف یک‌خطی |
| یال‌ها | جهت (upstream → downstream) |
| Pattern | نام، مثلاً `ACL` |
| قرارداد | API / eventها / model مشترک |
| ارتباط | هم‌گام (HTTP) یا ناهم‌گام (eventها) |

---

**قبلی:** [[20 - Bounded Context vs Subdomain]] · **فهرست:** [[00 - Index]] · **بعدی:** [[22 - Partnership]]
