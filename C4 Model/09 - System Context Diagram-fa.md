---
title: System Context Diagram
lang: fa
dir: rtl
chapter: 9
section: Diagramها
tags:
  - c4-model
  - diagrams
  - context-diagram
  - level-1
created: 2026-11-15
---

> [!abstract] فصل ۹ — Diagramها
> **چهار نوع diagram** (system context، container، component، code)، و به‌طور جزئی **system context diagram** — view با zoom بالا که **افراد و software systemها** را نشان می‌دهد، و هیچ چیز از technology نیست.

# ۹ — System Context Diagram

## چهار نوع diagram

> [!quote] فهرست، عیناً
> - ● diagram **System context**
> - ● diagram **Container**
> - ● diagram **Component**
> - ● diagram **Code**

| Level | Diagram | نشان می‌دهد | درباره‌اش چیزی نمی‌گوید |
| :---: | ------- | ----- | ------------------- |
| **۱** | System context | افراد + system شما + systemهای بیرونی | containerها، technology، protocolها |
| **۲** | Container | applicationها و data storeها | clustering، load balancing، replication |
| **۳** | Component | گروه‌بندی‌های functionality داخل یک container | packaging، deployment |
| **۴** | Code | classها، interfaceها، enumها، functionها | هر چیزی بالاتر از code |

> [!tip] تنها قاعدهٔ انتخاب diagram
> **یک diagram = یک level = یک مخاطب.** اگر خواننده مجبور شود بپرسد «این یک server است یا یک box روی whiteboard؟»، شما دو level را مخلوط کرده‌اید.

## System context diagram

> [!quote] عیناً
> جزئیات اینجا مهم نیست، چون این **نمای zoom-out شدهٔ** شما از تصویر بزرگ **system landscape** است.
>
> **تمرکز باید روی افراد (actorها، نقش‌ها، personaها و غیره) و software systemها** باشد، نه technologyها، protocolها و سایر جزئیات سطح پایین. این نوع diagramی است که می‌توانید به **افراد غیرفنی** نشان دهید.

## چه چیزی روی آن می‌آید

| جایش هست | جایش نیست |
| ------- | --------------- |
| **افراد** — actorها، نقش‌ها، personaها | serverها، portها، queueها |
| **software system شما** — یک box | databaseها، cacheها |
| **سایر software systemها** که به آن‌ها وابسته است | protocolها و technologyها |
| یک خط هدف برای هر box | deployment topology |

## نمونهٔ landscape — internet banking system

```text
                     ┌──────────────────────┐
                     │  Personal Banking    │
                     │  Customer            │
                     │  [Person]            │
                     └──────────┬───────────┘
                                │ views account balances,
                                │ makes payments
                                ▼
 ┌───────────────────────────────────────────────────────────────┐
 │                 Internet Banking System                       │
 │  [Software System]                                            │
 │  Allows customers to view their accounts and make payments    │
 └───────┬───────────────────────────────────────┬───────────────┘
         │ sends e-mail                          │ gets account data
         │                                       │ and makes payments
         ▼                                       ▼
 ┌──────────────────────┐            ┌──────────────────────────┐
 │  E-mail System       │            │  Mainframe Banking       │
 │  [Software System]   │            │  System                  │
 │  Sends e-mails       │            │  [Software System]       │
 └──────────────────────┘            │  Core banking            │
                                     └──────────────────────────┘
```

> [!info] خواندن نمونه
> شکل اصلی این منبع، خودش یک container diagram از همان system است تا یک context diagram خالص: نشان می‌دهد **Personal Banking Customer**، **Single-Page Application**، **Mobile App**، **E-mail System**، **Mainframe Banking System** و خود **Internet Banking System** را، با روابط *«makes API calls to»*، *«sends e-mails»*، *«gets account data and makes payments»* و *«provides internet banking»*. توجه کنید که برچسب‌ها **عبارت‌های کسب‌وکاری‌اند، نه technology** — تمام نکتهٔ level ۱ همین است.

> [!warning] بدون technology روی context diagram
> اگر box می‌گوید «ASP.NET Core 8»، دیگر context diagram نیست. context diagram تنها رسمی است که می‌توانید به یک **product owner، یک auditor یا یک تازه‌وارد** بدهید — آن را بدون اصطلاحات فنی نگه دارید.

> [!example] سؤال‌هایی که یک context diagram پاسخ می‌دهد
> * کاربران این system چه کسانی هستند؟
> * تیم integration باید با کدام systemهای بیرونی حرف بزند؟
> * data در نهایت از کجا می‌آید و به کجا می‌رود؟
> * اگر یک dependency از کار بیفتد، شعاع آسیب (blast radius) ما چقدر است؟

> [!info] بعدی
> سه نوع diagram باقی‌مانده، و نکات ریزشان → [[10 - Container, Component and Code Diagrams]].

---

**قبلی:** [[08 - Code]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Container, Component and Code Diagrams]]

#c4-model/diagrams
