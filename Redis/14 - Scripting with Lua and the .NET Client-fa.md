---
title: اسکریپت‌نویسی با Lua و client دات‌نت
lang: fa
dir: rtl
chapter: 14
section: کار با Redis
tags:
  - redis
  - lua
  - dotnet
  - docker
  - stackexchange-redis
created: 2026-12-19
---

> [!abstract] فصل ۱۴ — اسکریپت‌نویسی Redis با Lua، و client دات‌نت
> Lua یک تصمیم کامل را داخل Redis می‌گذارد تا **atomic** اجرا شود؛ پشتهٔ دات‌نت container، پکیج‌ها و GUI موردنیاز برای کار روزمره را اضافه می‌کند.

# ۱۴ — اسکریپت‌نویسی با Lua و client دات‌نت

## چرا Lua

> [!info] یک اسکریپت = یک گام atomic
> Redis یک اسکریپت Lua را **بدون درهم‌آمیختن دستورهای دیگر** اجرا می‌کند، پس یک تصمیم read-then-write نمی‌تواند race کند. به همین دلیل release کردن lock در [[03 - Caching Patterns]] و token bucket در [[07 - Rate Limit]] با Lua نوشته شده‌اند.

> [!example] مثال متعارف — rate limit در Lua
> ```lua
> -- KEYS[1] = کلید شمارنده، ARGV[1] = حد، ARGV[2] = پنجره به ثانیه
> local count = redis.call('INCR', KEYS[1])
> if count == 1 then
>   redis.call('EXPIRE', KEYS[1], tonumber(ARGV[2]))   -- شروع پنجره
> end
> if count > tonumber(ARGV[1]) then
>   return 0                                            -- reject
> end
> return 1                                              -- allow
> ```

> [!example] اجرا از CLI و از Redis
> ```bash
> redis-cli --eval limiter.lua rl:user:42 , 10 60
> EVAL "return redis.call('GET', KEYS[1])" 1 session:8f3c1a
> SCRIPT LOAD "$(cat limiter.lua)"     # SHA1 برمی‌گرداند، سپس EVALSHA <sha>
> ```

## ساخت یک container Redis

> [!example] Docker — کوچک‌ترین setup ممکن
> ```bash
> docker run -d --name my-redis -p 6379:6379 redis
> ```
> بعداً `docker exec -it my-redis redis-cli` یک shell داخل container باز می‌کند.

| گام | دستور / پکیج |
| ---- | ----------------- |
| **ساخت container** | `docker run -d --name my-redis -p 6379:6379 redis` |
| **پکیج client دات‌نت** | `dotnet add package StackExchange.Redis` |
| **پکیج health check** | `AspNetCore.HealthChecks.Redis` |
| **GUI** | [redis.io/insight](https://redis.io/insight/) |

> [!example] اتصال از دات‌نت و ثبت health check
> ```csharp
> using StackExchange.Redis;
>
> var muxer = await ConnectionMultiplexer.ConnectAsync("localhost:6379");
> IDatabase db = muxer.GetDatabase();
>
> await db.StringSetAsync("session:8f3c1a", "{\"user\":42}", TimeSpan.FromMinutes(30));
> var value = await db.StringGetAsync("session:8f3c1a");
>
> // ثبت health check (AspNetCore.HealthChecks.Redis)
> builder.Services.AddHealthChecks()
>        .AddRedis("localhost:6379", name: "redis");
> ```

> [!tip] multiplexer را دوباره استفاده کنید
> `ConnectionMultiplexer` طوری طراحی شده که یک **singleton** باشد — یک‌بار بسازیدش، در DI ثبتش کنید و به اشتراک بگذارید. ساختن یکی به‌ازای هر درخواست، اشتباه کلاسیک performance در .NET/Redis است.

> [!warning] اسکریپت‌ها باید deterministic باشند
> اسکریپت‌های Lua در Redis فقط مجازند **keyهای داده‌شده در `KEYS`** را بخوانند/بنویسند، نباید از `TIME`/`RANDOMKEY` برای منطق استفاده کنند، و باید سریع تمام شوند — یک اسکریپت طولانی کل سرور را مسدود می‌کند، و Cluster نیاز دارد همهٔ keyها در همان slot زندگی کنند.

---

**قبلی:** [[13 - Redis Cluster]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Hashes - Storing Objects]]

#redis/practical/lua-dotnet
