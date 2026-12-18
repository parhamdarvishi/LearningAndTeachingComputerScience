---
title: بازبینی Architecture Characteristics
lang: fa
dir: rtl
chapter: 23
section: تاریخ و تحول
tags:
  - architecture
  - characteristics
  - ilities
  - decisions
created: 2026-11-15
---

> [!abstract] فصل ۲۳ — تاریخ و تحول
> ما **از گفت‌وگوی business** به characteristics سیستم می‌رسیم. یک architecture از **architecture characteristics**، **architecture decisions**، **design principles** و **structure** ساخته شده است — و گفتن *«معماری ما monolithic است»* فقط آخری را پوشش می‌دهد.

# ۲۳ — بازبینی Architecture Characteristics

## از گفت‌وگوی business

> [!quote] از منبع
> ما **از گفت‌وگوی business** به characteristics سیستم می‌رسیم:

- **Availability**
- **Reliability**
- **Testability**
- **Scalability**
  - **Recoverability**
  - **Performance** · **Deployability** · **Learnability**
- **Security**
- **Agility**
- **Fault tolerance**
- **Elasticity**

> [!tip] چرا از زبان business شروع کنیم
> ذی‌نفعان business هرگز نمی‌گویند *«ما elasticity می‌خواهیم»* — می‌گویند *«روزهای عرضه تمام می‌شود و سایت نباید بیفتد»*. کار architect همان **ترجمه** است: ببینید [[07 - Architecture Characteristics Types]].
>
> *(به‌طور کلی، ابتدا باید characteristics نرم‌افزار را استخراج کنیم، و بر اساس آن‌ها style و architecture را انتخاب کنیم — مثلاً انتخاب microservices بر اساس همین characteristics است.)*

## چه چیزی واقعاً architecture را می‌سازد

> [!quote] از منبع
> - **Architecture characteristics** — architect **کمتر درگیر است**؛ **developer بیشتر درگیر است**.
> - **Design principles**
> - **Architecture decisions**
> - **Structure**

| عنصر | میزان درگیری architect | مثال |
| ------- | ----------------------- | ------- |
| Characteristics | اولویت را تعیین می‌کند، تحقق را واگذار می‌کند | *باید افقی scale شود* |
| Design principles | راهنما را می‌گذارد | *messaging async هر وقت ممکن بود* |
| Decisions | مالک است | *فقط لایهٔ services به persistence دست می‌زند* |
| Structure | مالک است | *service-based، ۴ سرویس* |

> [!warning] باز هم پاسخ ناقص
> وقتی architect می‌گوید *«معماری ما monolithic است»*، فقط بُعد **structure** را پوشش داده — انگار که تمام معماری همین است. characteristics، decisions و principles هنوز جا افتاده‌اند.

> [!info] بعدی
> architect چه چیزی را (و چه چیزی را نه) موظف است اجرا کند → [[24 - Architecture Decisions Revisited]].

---

**قبلی:** [[22 - Frozen Caveman Antipattern]] · **فهرست:** [[00 - Index]] · **بعدی:** [[24 - Architecture Decisions Revisited]]

#architecture/characteristics
