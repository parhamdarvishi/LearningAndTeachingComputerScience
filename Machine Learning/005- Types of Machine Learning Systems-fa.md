---
title: انواع ML Systemها
lang: fa
dir: rtl
chapter: 5
section: مبانی
tags:
  - machine-learning
  - ml
  - foundations
  - classification
created: 2026-12-22
---

> [!abstract] فصل ۰۵ — مبانی
> یک machine learning system را می‌توان در چند محور مستقل دسته‌بندی کرد: **نظارت (supervision)**، **آنلاین در برابر batch**، و **instance-based در برابر model-based** — و این محورها آزادانه با هم ترکیب می‌شوند.

# ۰۵ — انواع ML Systemها

انواع بسیار زیادی Machine Learning system وجود دارد، به همین دلیل مفید است آن‌ها را بر اساس این معیارها در دسته‌بندی‌های کلی طبقه‌بندی کنیم:

- آیا با **نظارت انسانی** train می‌شوند یا نه (**supervised**، **unsupervised**، **semisupervised** و **Reinforcement Learning**)
- آیا می‌توانند به‌صورت **افزایشی (incremental)** و در لحظه یاد بگیرند یا نه (**online** در برابر **batch** learning)
- آیا صرفاً با مقایسهٔ داده‌های جدید با داده‌های شناخته‌شده کار می‌کنند، یا الگوهای موجود در training data را کشف کرده و یک model پیش‌بینی‌کننده می‌سازند، تقریباً مثل کاری که دانشمندان می‌کنند (**instance-based** در برابر **model-based** learning)

این معیارها انحصاری نیستند؛ می‌توانید هر طور که می‌خواهید آن‌ها را ترکیب کنید. برای مثال، یک spam filter پیشرفته ممکن است در لحظه یاد بگیرد و از یک deep neural network model استفاده کند که با نمونه‌های spam و ham train شده است؛ این آن را به یک سیستم **online، model-based و supervised** تبدیل می‌کند.

> [!important] یک خط برای یاد سپردن
> محورهای دسته‌بندی مستقل‌اند — یک سیستم واقعی همهٔ آن‌ها را هم‌زمان ترکیب می‌کند.

---

**بعدی:** [[006- Supervised learning]] · **فهرست:** [[00 - Index]]

#machine-learning/foundations/classification