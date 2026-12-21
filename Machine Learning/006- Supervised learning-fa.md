---
title: Supervised Learning
lang: fa
dir: rtl
chapter: 6
section: مبانی
tags:
  - machine-learning
  - ml
  - foundations
  - supervised-learning
created: 2026-12-22
---

> [!abstract] فصل ۰۶ — مبانی
> در **supervised learning** داده‌های آموزشی پاسخ‌های مطلوب را همراه دارند — به این پاسخ‌ها **labels** می‌گویند. دو وظیفهٔ اصلی این حوزه **classification** (پیش‌بینی کلاس) و **regression** (پیش‌بینی یک مقدار عددی) هستند.

# ۰۶ — Supervised Learning

در **supervised learning**، training dataی که به الگوریتم می‌دهید شامل جواب‌های مطلوب است که به آن‌ها **labels** می‌گویند.

یک وظیفهٔ معمول supervised learning، **classification** است. spam filter نمونهٔ خوبی برای آن است: با ایمیل‌های نمونه و کلاس هرکدام (spam یا ham) train می‌شود و باید یاد بگیرد ایمیل‌های جدید را دسته‌بندی کند.

![[Machine Learning/Attachments/ClassificationSample.png]]

وظیفهٔ معمول دیگر، پیش‌بینی یک مقدار عددی هدف است — مثل قیمت یک خودرو — با داشتن مجموعه‌ای از **features** (مثل کارکرد، سن، برند و غیره) که به آن‌ها **predictors** می‌گویند. به این نوع وظیفه **regression** می‌گویند. برای train کردن سیستم باید نمونه‌های زیادی از خودروها به آن بدهید، شامل هم predictors و هم labels آن‌ها (یعنی قیمت‌هایشان).

![[Machine Learning/Attachments/RegressionSaple.png]]

![[Machine Learning/Attachments/MachineLearning.png]]

> [!info] Regression در برابر classification
> برخی الگوریتم‌های regression را می‌توان برای classification هم به کار برد، و برعکس. برای مثال، **Logistic Regression** معمولاً برای classification استفاده می‌شود، چون می‌تواند مقداری را خروجی بدهد که متناظر با احتمال تعلق به یک کلاس مشخص است (مثلاً ۲۰٪ احتمال spam بودن).

## مهم‌ترین الگوریتم‌های supervised learning

- **k-Nearest Neighbors**
- **Linear Regression**
- **Logistic Regression**
- **Support Vector Machines (SVMs)**
- **Decision Trees و Random Forests**
- **Neural networkها**

---

**قبلی:** [[005- Types of Machine Learning Systems]] · **بعدی:** [[007- Unsupervised learning]] · **فهرست:** [[00 - Index]]

#machine-learning/foundations/supervised