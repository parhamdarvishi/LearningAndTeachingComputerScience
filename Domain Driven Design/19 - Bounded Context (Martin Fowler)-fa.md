---
title: Bounded Context (نگاه Martin Fowler)
lang: fa
dir: rtl
chapter: 19
section: Bounded Context
tags:
  - ddd
  - bounded-context
  - martin-fowler
created: 2026-11-14
---

> [!abstract] فصل ۱۹ — Bounded Context
> چارچوب Martin Fowler: Bounded Context **الگوی مرکزی طراحی راهبردی** است — راهی که DDD با **modelهای بزرگ و تیم‌های بزرگ** مقابله می‌کند: با تقسیم model و **صریح** کردن روابط میان آن‌ها.

# ۱۹ — Bounded Context (نگاه Martin Fowler)

## تعریف

> [!quote] Martin Fowler دربارهٔ Bounded Context
> Bounded Context یک **الگوی مرکزی در Domain-Driven Design** است. کانون بخش **طراحی راهبردی** DDD است، که تمامش دربارهٔ **برخورد با modelهای بزرگ و تیم‌های بزرگ** است. DDD با تقسیم modelهای بزرگ به **Bounded Contextهای** متفاوت و **صریح‌بودن دربارهٔ روابطشان** با آن‌ها کنار می‌آید.

## سه ایده درون این جمله

| ایده | معنا |
| ---- | ------- |
| **طراحی راهبردی برای scale است** | modelهای کوچک به آن نیاز ندارند؛ modelهای بزرگ و تیم‌های بزرگ بدون آن نمی‌توانند دوام بیاورند |
| **model را تقسیم کن** | یک model نمی‌تواند به همه خدمت کند → چند model، هر کدام درون مرزش معتبر |
| **دربارهٔ روابط صریح باش** | context map مستندسازی اختیاری نیست؛ بخشی از طراحی است ([[21 - Integration of Bounded Contexts]]) |

## تصویر: contextها و روابطشان

```text
        ┌───────────────────┐         ┌───────────────────┐
        │  Sales Context    │◄───────►│  Support Context  │
        │                   │         │                   │
        └─────────┬─────────┘         └─────────┬─────────┘
                  │                             │
        ┌─────────▼─────────┐         ┌─────────▼─────────┐
        │ Billing Context   │◄───────►│ Shipping Context  │
        └───────────────────┘         └───────────────────┘
```

خطوط به‌اندازهٔ جعبه‌ها مهم‌اند. یک خط بی‌برچسب یک **integration طراحی‌نشده** است — کسی نمی‌داند چه کسی با چه کسی سازگار می‌شود، و هر تغییر موردی مذاکره می‌شود.

## یک واژه، معنای متفاوت

> [!example] آزمونی که منبع می‌دهد
> وقتی **همان واژه** دو معنای کسب‌وکاری متفاوت دارد، این نشانهٔ آن است که در حضور **دو Bounded Context** هستید.
>
> مثال: **«product»** در **warehouse** و در **sales** **معانی متفاوتی** دارد — صفت‌های متفاوت، قواعد متفاوت، صاحبان متفاوت. دو context، نه یکی.

| کجا | «Product» یعنی | صاحب |
| ----- | --------------- | ----- |
| context warehouse | SKU، location، quantity on hand، batch | تیم لجستیک |
| context sales | نام، قیمت، تخفیف، market segment، پنجرهٔ دسترسی | تیم تجاری |

> [!tip] نقشه را قبل از دیاگرام کلاس‌ها بکشید
> یک context map یک بعدازظهر طول می‌کشد و **ریسک integration** کل سامانه را نشان می‌دهد. یک class diagram از همان سامانه یک ماه طول می‌کشد و هیچ چیزی دربارهٔ اینکه چه کسی چه چیزی را می‌شکند نمی‌گوید.

## چه کسی صاحب رابطه است

صریح‌بودن دربارهٔ روابط یعنی پاسخ به این پرسش‌ها، **برای هر جفت context**:

1. چه کسی **upstream** (supplier) است و چه کسی **downstream** (consumer)؟
2. چه کسی وقتی قرارداد عوض می‌شود **سازگار می‌شود**؟
3. کدام **الگوی integration** استفاده می‌شود — Partnership، Shared Kernel، Conformist، ACL، Open-Host Service، Separate Ways؟ ([[21 - Integration of Bounded Contexts]])
4. آیا integration **هم‌گام** است یا **event-driven**؟

> [!warning] گران‌ترین پیش‌فرض
> پاسخ پیش‌فرض به همهٔ این چهار پرسش — «خب، دیتابیس همدیگر را صدا می‌زنیم» — anti-pattern `Shared Database` را تولید می‌کند: دو model به هم جوش خورده بی‌قرارداد و بی‌نسخه‌بندی.

---

**قبلی:** [[18 - Bounded Context Criteria]] · **فهرست:** [[00 - Index]] · **بعدی:** [[20 - Bounded Context vs Subdomain]]
