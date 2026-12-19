---
title: مدیریت session
lang: fa
dir: rtl
chapter: 5
section: کاربردها
tags:
  - redis
  - sessions
  - authentication
  - scaling
created: 2026-12-19
---

> [!abstract] فصل ۰۵ — کاربرد: مدیریت session
> ذخیرهٔ state مربوط به session در Redis **سرورهای stateful و sticky** را به سرورهای **stateless** تبدیل می‌کند، و همین چیزی است که horizontal scaling را ساده می‌کند.

# ۰۵ — مدیریت session

## جریان

```text
   ┌────────┐  1. request      ┌───────────────────┐
   │  User  │ ───────────────► │  Application      │
   └────────┘                  │  server           │
        ▲                      └─────────┬─────────┘
        │                                │ 2. authenticated?
        │                                ▼
        │                      ┌───────────────────┐    no   ┌──────────────┐
        │                      │  Check session    │ ──────► │ Deny access  │
        │                      └─────────┬─────────┘         └──────────────┘
        │                                │ yes
        │                                ▼
        │                      ┌───────────────────┐  3. create session
        │                      │  Session store    │  SET session:<id>
        │◄─────────────────────│  in Redis         │  EX 1800
             response (cookie) └───────────────────┘
```

## چرا Redis session را نگه می‌دارد

> [!quote] از منبع
> - سرورهای اپلیکیشن **stateless** را ممکن می‌کند (هر سروری می‌تواند هر درخواستی را هندل کند)
> - **horizontal scaling را آسان‌تر می‌کند**
> - **session مشترک بین چند نمونهٔ اپلیکیشن** را ممکن می‌کند

| ویژگی | پیامد برای اپلیکیشن |
| -------- | ------------------------------- |
| **سرورهای stateless** | session در حافظهٔ process یک سرور زندگی نمی‌کند، پس هر نمونه می‌تواند درخواست بعدی را سرو کند |
| **Horizontal scaling** | نمونه‌ها را آزادانه اضافه یا حذف کنید — load balancer دیگر به sticky session نیاز ندارد |
| **Session مشترک** | یک login در یک نمونه، بلافاصله در همهٔ آن‌ها معتبر است |
| **TTL** | `EXPIRE` هم «remember me» و هم idle timeout را بدون cron job پیاده می‌کند |
| **سریع** | خواندن‌های sub-millisecond در هر درخواست؛ جست‌وجوی session هرگز گام کند نمی‌شود |

> [!example] یک session نوشته و خوانده می‌شود
> ```bash
> SET  session:8f3c1a  '{"user":42,"role":"admin"}'  EX 1800   # session ۳۰ دقیقه‌ای
> GET  session:8f3c1a
> EXPIRE session:8f3c1a 1800                                   # sliding idle timeout
> DEL  session:8f3c1a                                          # logout
> ```

> [!warning] امنیت را از نظر دور نکنید
> session id داخل cookie یک **credential حامل (bearer)** است: cookie را `HttpOnly` + `Secure` نگه دارید، id را در login بچرخانید، و key را در logout حذف کنید. Persistence در Redis اختیاری است — به [[09 - Persistence - AOF vs RDB]] نگاه کنید — پس یک session store فقط-caching در restart سخت همه را logout می‌کند.

> [!tip] فراتر از sessionها
> همان ایدهٔ حالت مشترک چیزی است که یک **distributed lock** در [[03 - Caching Patterns]] به آن تکیه می‌کند.

---

**قبلی:** [[04 - Redis Caching Overview]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Real-time Analytics and Leaderboards]]

#redis/use-cases/sessions
