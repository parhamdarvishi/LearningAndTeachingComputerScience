---
title: اولویت‌های محاسباتی
lang: fa
dir: rtl
chapter: 3
section: مبانی
tags:
  - machine-learning
  - ml
  - foundations
  - performance
  - latency
  - throughput
created: 2026-12-20
---

> [!abstract] فصل ۰۳ — مبانی
> توسعه برای **training سریع** بهینه می‌کند؛ production برای **inference سریع**. همان دو واژه — latency و throughput — در research و در production معنای متفاوتی از بده‌بستان دارند.

# ۰۳ — اولویت‌های محاسباتی

## Training در برابر Inference

هنگام طراحی یک ML system، کسانی که هنوز ML system را deploy نکرده‌اند اغلب اشتباه می‌کنند و بیش از حد روی بخش **model development** تمرکز می‌کنند و به‌اندازهٔ کافی به بخش **deployment و maintenance** مدل توجه نمی‌کنند.

در فرایند **model development**، شما ممکن است مدل‌های مختلف زیادی را train کنید و هر مدل چندین بار روی training data پاس می‌خورد. سپس هر مدل آموزش‌دیده یک بار روی validation data پیش‌بینی تولید می‌کند تا امتیازها را گزارش کند. validation data معمولاً بسیار کوچک‌تر از training data است. در طول model development، **training** گلوگاه است. اما وقتی مدل deploy شد، وظیفه‌اش تولید پیش‌بینی است، پس **inference** گلوگاه می‌شود.

> [!important] دو اولویت
> research معمولاً **training سریع** را در اولویت قرار می‌دهد، در حالی که production معمولاً **inference سریع** را در اولویت می‌گذارد.

## Latency و Throughput

نتیجهٔ جانبی این است که research **throughput بالا** را در اولویت می‌گذارد، در حالی که production **latency پایین** را در اولویت قرار می‌دهد. اگر لازم است مروری تازه کنید:

| اصطلاح | معنا |
| ---- | ------- |
| **Latency** | زمانی که از دریافت یک query تا برگرداندن نتیجه طول می‌کشد |
| **Throughput** | این‌که در یک بازهٔ زمانی مشخص چند query پردازش می‌شود |

برای مثال، میانگین latency در Google Translate همان میانگین زمانی است که از کلیک کاربر روی Translate تا نمایش ترجمه طول می‌کشد، و throughput همان تعداد queryهایی است که در هر ثانیه پردازش و سرو می‌کند.

### یکی‌یکی در یک زمان

اگر سیستم شما همیشه یک query را در یک زمان پردازش کند، latency بالاتر یعنی throughput پایین‌تر. اگر میانگین latency برابر ۱۰ ms باشد، یعنی پردازش یک query ۱۰ ms طول می‌کشد، throughput برابر ۱۰۰ query در ثانیه است. اگر میانگین latency برابر ۱۰۰ ms باشد، throughput برابر ۱۰ query در ثانیه است.

### Queryهای Batch شده

اما چون بیشتر سیستم‌های توزیع‌شدهٔ مدرن queryها را batch می‌کنند تا آن‌ها را با هم — اغلب به‌صورت concurrent — پردازش کنند، latency بالاتر ممکن است یعنی throughput بالاتر:

| اندازهٔ batch | زمان هر batch | میانگین latency | Throughput |
| :--------: | :------------: | :-------------: | ---------: |
| ۱ query | ۱۰ ms | ۱۰ ms | ۱۰۰ query در ثانیه |
| ۱۰ query | ۱۰ ms | ۱۰ ms | **۱٬۰۰۰ query در ثانیه** |
| ۵۰ query | ۲۰ ms | ۲۰ ms | **۲٬۵۰۰ query در ثانیه** |

اگر ۱۰ query را در یک زمان پردازش کنید و اجرای یک batch ۱۰ ms طول بکشد، میانگین latency هنوز ۱۰ ms است اما throughput حالا ۱۰ برابر بیشتر شده — ۱٬۰۰۰ query در ثانیه. اگر ۵۰ query را در یک زمان پردازش کنید و اجرای یک batch ۲۰ ms طول بکشد، میانگین latency حالا ۲۰ ms است و throughput برابر ۲٬۵۰۰ query در ثانیه است. **هم latency و هم throughput افزایش یافته‌اند!**

تفاوت بده‌بستان latency و throughput برای پردازش queryها یکی‌یکی و پردازش queryها به‌صورت batch:

![[Machine Learning/Attachments/Timing System.png]]

---

**قبلی:** [[002- When to Use Machine Learning]] · **بعدی:** [[004- Machine Learning Systems Versus Traditional Software]] · **فهرست:** [[00 - Index]]

#machine-learning/foundations/performance