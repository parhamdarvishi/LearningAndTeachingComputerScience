---
title: مروری بر ML Systemها
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - machine-learning
  - ml
  - foundations
  - overview
created: 2026-12-20
---

> [!abstract] فصل ۰۱ — مبانی
> یک **ML system** واقعاً چیست: نه فقط الگوریتم، بلکه business requirementها، interface، data stack، منطق مدل و infrastructure پیرامون آن.

# ۰۱ — مروری بر ML Systemها

## از Translate تا همه‌جا

در نوامبر ۲۰۱۶، Google اعلام کرد که سیستم ترجمهٔ ماشینی عصبی چندزبانه‌اش را در Google Translate قرار داده است — یکی از نخستین داستان‌های موفقیت **شبکه‌های عصبی عمیق مصنوعی** در production و در مقیاس بزرگ. به گفتهٔ Google، با این به‌روزرسانی، کیفیت ترجمه در یک جهش بیش از مجموع ۱۰ سال گذشته بهبود یافت.

این موفقیت deep learning، علاقه به **machine learning (ML)** را از نو زنده کرد. از آن زمان، شرکت‌های بیشتر و بیشتری برای حل چالش‌برانگیزترین مسائلشان به ML روی آورده‌اند. تنها در پنج سال، ML راه خود را به تقریباً همهٔ جنبه‌های زندگی ما باز کرده است: چطور به اطلاعات دسترسی پیدا می‌کنیم، چطور ارتباط برقرار می‌کنیم، چطور کار می‌کنیم، چطور عشق پیدا می‌کنیم. گسترش ML آن‌قدر سریع بوده که تصور زندگی بدون آن هم‌اکنون دشوار است. بااین‌حال هنوز کاربردهای بسیاری برای ML وجود دارد که در حوزه‌هایی مثل health care، حمل‌ونقل، کشاورزی و حتی کمک به درک جهان در انتظار کشف‌اند.

## سیستم، نه الگوریتم

بسیاری از مردم وقتی عبارت «machine learning system» را می‌شنوند، فقط به الگوریتم‌های ML مثل logistic regression یا انواع مختلف neural network فکر می‌کنند. اما **الگوریتم تنها بخش کوچکی** از یک ML system در production است. این سیستم همچنین شامل این‌هاست:

- **business requirementها** که اصلاً پروژهٔ ML را به وجود آوردند
- **interface** جایی که کاربران و developerها با سیستم شما تعامل می‌کنند
- **data stack**
- **منطق** توسعه، monitoring و به‌روزرسانی مدل‌ها
- **infrastructure** که تحویل آن منطق را ممکن می‌کند

> [!important] یک خط برای یاد سپردن
> **Machine Learning System ≠ Machine Learning Algorithm**

## MLOps و ML systems design

> [!info] رابطهٔ MLOps و ML systems design
> بخش *Ops* در MLOps از DevOps می‌آید، مخفف Developments and Operations. **operationalize کردن** یک چیز یعنی آوردن آن به production، که شامل deploy، monitor و maintain کردن آن است. **MLOps** مجموعه‌ای از toolها و best practiceها برای آوردن ML به production است.
>
> **ML systems design** نسبت به MLOps رویکردی *سیستمی* اتخاذ می‌کند؛ یعنی یک ML system را به‌صورت holistic می‌بیند تا مطمئن شود همهٔ componentها و stakeholderهایشان می‌توانند با هم کار کنند و اهداف و requirementهای مشخص‌شده را برآورده سازند.

![[Machine Learning/Attachments/ML-system.png]]

## Machine Learning چیست؟

Machine Learning علم (و هنر) برنامه‌ریزی کامپیوترهاست به‌گونه‌ای که بتوانند از داده یاد بگیرند.

تعریف کمی کلی‌تر:

> [!quote] Arthur Samuel، ۱۹۵۹
> [Machine Learning] حوزه‌ای از مطالعه است که به کامپیوترها توانایی یادگرفتن می‌دهد، بدون این‌که صریحاً برنامه‌ریزی شده باشند.

و یک تعریف مهندسی‌تر:

> [!quote] Tom Mitchell، ۱۹۹۷
> یک برنامهٔ کامپیوتری گفته می‌شود از **تجربهٔ E** با توجه به **وظیفهٔ T** و **معیار کارایی P** یاد می‌گیرد، اگر کارایی‌اش روی T، که با P سنجیده می‌شود، با تجربهٔ E بهبود یابد.

برای مثال، spam filter شما یک برنامهٔ Machine Learning است که می‌تواند با دیدن نمونه‌هایی از ایمیل‌های spam (مثلاً آن‌هایی که کاربران علامت زده‌اند) و نمونه‌هایی از ایمیل‌های عادی (غیر spam، که به آن «ham» هم می‌گویند)، یاد بگیرد spam را علامت بزند. نمونه‌هایی که سیستم برای یادگیری به کار می‌برد **training set** نامیده می‌شوند. هر نمونهٔ آموزش **training instance** (یا sample) نام دارد. در این حالت، وظیفهٔ T علامت‌زدن spam برای ایمیل‌های جدید است، تجربهٔ E همان training data است، و معیار کارایی P باید تعریف شود؛ مثلاً می‌توانید از نسبت ایمیل‌های درست دسته‌بندی‌شده استفاده کنید. این معیار کارایی به‌خصوص **accuracy** نامیده می‌شود و اغلب در وظایف classification به کار می‌رود.

ادامه با پرسش این‌که اصلاً به ML نیاز دارید یا نه: [[002- When to Use Machine Learning]].

---

**بعدی:** [[002- When to Use Machine Learning]] · **فهرست:** [[00 - Index]]

#machine-learning/foundations