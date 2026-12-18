---
title: Code
lang: fa
dir: rtl
chapter: 8
section: Code
tags:
  - c4-model
  - code
  - level-4
created: 2026-11-15
---

> [!abstract] فصل ۸ — Code
> سطح **۴**. Componentها از **code elementهای** ساخته شده‌اند که از بلوک‌های ساختمانی پایهٔ زبان — **classها، interfaceها، enumها، functionها، objectها و غیره** — پدید می‌آیند. این سطحی است که باید **کمترین** را رسم کنید.

# ۸ — Code

> [!quote] عیناً
> در نهایت، componentها از **یک یا چند code element** ساخته شده‌اند که با **بلوک‌های ساختمانی پایهٔ زبان برنامه‌نویسی مورد استفاده‌تان** — **classها، interfaceها، enumها، functionها، objectها و غیره** — تشکیل می‌شوند.

## سطح ۴ چه چیزی نشان می‌دهد

| بلوک ساختمانی | زبان معمول |
| -------------- | ---------------- |
| **Class** | Java، C#، C++، TypeScript، Python… |
| **Interface** | Java، C#، TypeScript، Go (implicit) |
| **Enum** | Java، C#، TypeScript، Rust… |
| **Function** | C، Go، Python، F#، JavaScript… |
| **Object** | JavaScript، Python… |

```text
 Component: "Accounts"
    │
    ├── interface IAccountsService
    │         ├── method OpenAccount(AccountId, Money) : Account
    │         └── method CloseAccount(AccountId) : void
    │
    ├── class AccountsService : IAccountsService
    │         ├── - _repository : IAccountRepository
    │         └── + OpenAccount(...)
    │
    ├── class Account
    │         ├── - _id   : AccountId
    │         └── - _balance : Money
    │
    └── enum AccountStatus { Open, Closed, Frozen }
```

> [!warning] سطح ۴ معمولاً اتلاف وقت است
> diagramهای سطح code **source code را تکرار می‌کنند** و ظرف چند روز از رده خارج (stale) می‌شوند. آن‌ها را **فقط** برای چیزی رسم کنید که واقعاً خواندنش از code سخت است — یک pattern، یک algorithm پیچیده، یک سلسله‌مراتب inheritance پرخطر — و تا جای ممکن **تولید آن‌ها را خودکار کنید**.

> [!tip] UML کافی است
> در سطح ۴، C4 model notation جدیدی اختراع نمی‌کند: یک **UML class diagram** انتخاب طبیعی است. این همان چیزی است که «notation independent» برایتان می‌خرد — levelها مدل هستند، notation انتخاب شماست.

> [!info] بعدی
> به سطح ۱ برگردید، نوع diagramی که در واقع هر روز از آن استفاده خواهید کرد → [[09 - System Context Diagram]].

---

**قبلی:** [[07 - Component vs Code]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - System Context Diagram]]

#c4-model/code
