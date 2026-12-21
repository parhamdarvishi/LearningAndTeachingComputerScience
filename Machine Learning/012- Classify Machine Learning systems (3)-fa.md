---
title: دسته‌بندی ML Systemها (۳) — Instance-based در برابر Model-based
lang: fa
dir: rtl
chapter: 12
section: مبانی
tags:
  - machine-learning
  - ml
  - foundations
  - instance-based-learning
  - model-based-learning
created: 2026-12-22
---

> [!abstract] فصل ۱۲ — مبانی
> یک راه دیگر برای دسته‌بندی ML systemها بر اساس **نحوهٔ تعمیم‌دادن (generalization)** است: **instance-based** learning نمونه‌ها را حفظ می‌کند و موارد جدید را با آن‌ها مقایسه می‌کند؛ **model-based** learning از نمونه‌ها یک model می‌سازد و برای پیش‌بینی از آن استفاده می‌کند.

# ۱۲ — دسته‌بندی ML Systemها (۳): Instance-based در برابر Model-based

یک راه دیگر برای دسته‌بندی Machine Learning systemها این است که **چگونه تعمیم می‌دهند (generalize)**. بیشتر وظایف Machine Learning دربارهٔ پیش‌بینی کردن است. این یعنی با داشتن تعدادی training example، سیستم باید بتواند به نمونه‌هایی **تعمیم** یابد که هرگز ندیده است. داشتن یک performance measure خوب روی training data خوب است، اما کافی نیست؛ هدف واقعی این است که روی **نمونه‌های جدید خوب عمل کند**.

دو رویکرد اصلی برای generalization وجود دارد: **instance-based learning** و **model-based learning**.

## Instance-based learning

شاید پیش‌پاافتاده‌ترین شکل یادگیری، **یادگیری از بر (learn by heart)** باشد. اگر یک spam filter را این‌طور بسازید، فقط همهٔ ایمیل‌هایی را علامت می‌زند که **عیناً همان** ایمیل‌هایی هستند که قبلاً کاربران علامت زده‌اند — نه بدترین راه‌حل، اما مطمئناً بهترین نیست.

به‌جای این‌که فقط ایمیل‌هایی را علامت بزنید که عیناً با spam emailهای شناخته‌شده یکسان‌اند، می‌توان spam filter خود را طوری برنامه‌ریزی کرد که ایمیل‌هایی را هم علامت بزند که **بسیار مشابه** spam emailهای شناخته‌شده هستند. این کار به یک **measure of similarity** بین دو ایمیل نیاز دارد. یک similarity measure (بسیار ساده) بین دو ایمیل می‌تواند شمردن تعداد کلماتی باشد که مشترک دارند. سیستم اگر ایمیل کلمات مشترک زیادی با یک spam email شناخته‌شده داشته باشد، آن را spam علامت می‌زند.

به این می‌گویند **instance-based learning**: سیستم نمونه‌ها را از بر یاد می‌گیرد، سپس با مقایسهٔ موارد جدید با نمونه‌های یادگرفته‌شده (یا زیرمجموعه‌ای از آن‌ها)، با استفاده از یک similarity measure، به آن‌ها تعمیم می‌دهد.

![[../Attachments/Pasted image 20261222001917.png]]

## Model-based learning

راه دیگر برای تعمیم از مجموعه‌ای از نمونه‌ها این است که از این نمونه‌ها یک **model** بسازید، سپس از آن model برای پیش‌بینی استفاده کنید. به این کار **model-based learning** می‌گویند.

![[../Attachments/Pasted image 20261222001929.png]]

---

**قبلی:** [[011- classify Machine Learning systems (2)]] · **بعدی:** [[Interview Questions]] · **فهرست:** [[00 - Index]]

#machine-learning/foundations/generalization