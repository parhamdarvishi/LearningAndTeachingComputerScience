---
title: Abstraction
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - c4-model
  - abstraction
  - use-and-benefit
created: 2026-11-15
---

> [!abstract] فصل ۲ — مبانی
> چرا C4 model وجود دارد: **diagramهای خوب یک ابزار ارتباطی هستند**، نه یک deliverable. این مدل به شما **چهار abstraction تودرتو** و یک **واژگان کوچک** می‌دهد که هر developer را قادر می‌کند هر C4 diagram را بدون legend بخواند.

# ۲ — Abstraction

## تودرتویی

> [!quote] جملهٔ محوری
> یک **software system** از یک یا چند **container** (applicationها و data storeها) تشکیل شده است؛ هر container شامل یک یا چند **component** است، که به نوبهٔ خود با یک یا چند **code element** (classها، interfaceها، objectها، functionها و غیره) پیاده‌سازی می‌شوند.

```text
    Software System ──contains──► Container(s)
                                       │
                                     contains
                                       ▼
                                 Component(s)
                                       │
                                  implemented by
                                       ▼
                                 Code elements
                              (classes, interfaces,
                              objects, functions…)
```

> [!important] فقط یک جهت
> تودرتویی اکیداً **top-down** است: یک system شامل containerهاست، یک container شامل componentهاست، و یک component شامل code است. چیزی به نام «code که یک container را در بر بگیرد» وجود ندارد. اگر diagram شما این را نقض می‌کند، دو level را در یک صفحه مخلوط کرده‌اید — آن را جدا کنید.

## کاربرد و مزیت

> [!quote] C4 model
> ● یادگیری آسان ● دوستانه برای developer ● رویکردی برای **software architecture diagramming**

> [!success] diagramهای خوبِ software architecture
> - ● به **communication** در داخل و خارج از تیم‌های توسعه/محصول software کمک می‌کنند
> - ● **onboarding** کارآمد نیروهای جدید
> - ● **architecture reviews / evaluations**
> - ● **risk identification**

> [!warning] diagram همان architecture نیست
> C4 model از architecture diagram می‌کشد؛ ولی آن را *نمی‌سازد*. دو تیم می‌توانند همان boxها و arrowها را رسم کنند و باز هم سیستم‌های بسیار متفاوتی تحویل دهند. diagram را **صادق و به‌روز** نگه دارید، در غیر این صورت مزیت «risk identification» به یک حس امنیت کاذب تبدیل می‌شود.

> [!tip] چرا کوچک بودن مهم است
> چهار abstraction و چهار diagram type در ذهن یک نفر جا می‌گیرند. تمام نکته همین است: یک notation با پنجاه symbol نیاز به آموزش دارد، یک notation با چهار level با یک جمله توصیف می‌شود.

## این مسیر به کجا می‌رسد

> [!info] بعدی
> اولین گام تودرتویی — از *system* به *container* → [[03 - Container]].

---

**قبلی:** [[01 - What is the C4 Model]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Container]]

#c4-model/abstraction
