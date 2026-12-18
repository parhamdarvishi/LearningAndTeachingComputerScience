---
title: Architectural Thinking
lang: fa
dir: rtl
chapter: 3
section: مبانی
tags:
  - architecture
  - foundations
  - architectural-thinking
created: 2026-11-15
---

> [!abstract] فصل ۳ — مبانی
> **Architectural thinking** چهار بخش دارد: دانستن تفاوت **architecture و design** و اینکه چگونه با تیم‌های development **همکاری** کنیم؛ داشتن **technical breadth** همراه با حفظ سطحی از **technical depth**؛ فهمیدن و سازش‌دادن **trade-offها**؛ و فهمیدن اینکه چگونه **business driverها** به دغدغه‌های معماری ترجمه می‌شوند.

# ۳ — Architectural Thinking

## چهار بُعد

> [!quote] چهار بُعد، از منبع
> **● اول**، فهمیدن تفاوت **architecture و design** و دانستن اینکه چگونه برای به‌کارآمدن architecture با تیم‌های **development همکاری** کنیم.
>
> - **دوم**، داشتن **گسترهٔ وسیعی از دانش فنی** در حالی که سطحی از **technical depth** را هم نگه می‌داریم، تا architect راه‌حل‌ها و امکاناتی را ببیند که دیگران نمی‌بینند.
> - **سوم**، فهمیدن، تحلیل و سازش‌دادن **trade-offها** بین راه‌حل‌ها و فناوری‌های مختلف.
> - **در پایان**، فهمیدن اهمیت **business driverها** و اینکه چگونه به دغدغه‌های معماری ترجمه می‌شوند.

| # | بُعد | در یک سؤال |
| :-: | ----- | --------------- |
| ۱ | Architecture در برابر design + همکاری | *کار من کجا تمام و کار developer از کجا شروع می‌شود؟* |
| ۲ | Breadth + depth | *آیا هنوز می‌توانم امکاناتی را ببینم که دیگران نمی‌بینند؟* |
| ۳ | Trade-offها | *با انتخاب این چه چیزی را از دست می‌دهم؟* |
| ۴ | Business driverها | *چرا business اهمیت می‌دهد؟* |

```text
   Business drivers
        │
        ▼
  Architectural concerns ──► trade-offs ──► decisions
        ▲                                     │
        └──── collaborators (developers) ◄─────┘
```

## Architecture در برابر design

**Architecture** همان *تصویر بزرگ* است: structure، characteristics، decisions، principles — بخش‌هایی که **تغییرشان گران** است. **Design** هر چیز دیگری است: تصمیم‌های ریز و محلی که به‌راحتی تغییر می‌کنند و developerها هر روز می‌گیرند.

> [!warning] اشتباه تاریخی
> در گذشته **هیچ ارتباطی** بین architect و developer نبود: architect در سطح کلی کار می‌کرد، developer در سطح جزئیات — و هیچ‌کس قصد و نیت را از این شکاف عبور نمی‌داد. معماری فکری مدرن این شکاف را با **همکاری** می‌بندد.

> [!info] بعدی
> بُعد دوم — breadth در برابر depth — یادداشت مخصوص خودش را دارد: [[04 - Technical Breadth vs Technical Depth]].

---

**قبلی:** [[02 - Architecture Decisions]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Technical Breadth vs Technical Depth]]

#architecture/foundations
