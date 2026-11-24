---
title: Scripting with Lua and the .NET Client
chapter: 14
section: Working with Redis
tags:
  - redis
  - lua
  - dotnet
  - docker
  - stackexchange-redis
created: 2026-11-15
---

> [!abstract] Chapter 14 — Scripting Redis with Lua, and the .NET client
> Lua puts a whole decision inside Redis so it runs **atomically**; the .NET stack adds the container, the packages and the GUI needed to work with it day to day.

# 14 — Scripting with Lua and the .NET Client

## Why Lua

> [!info] One script = one atomic step
> Redis executes a Lua script **without interleaving other commands**, so a read-then-write decision cannot race. That is why the lock release in [[03 - Caching Patterns]] and the token bucket in [[07 - Rate Limit]] are written in Lua.

> [!example] The canonical example — rate limit in Lua
> ```lua
> -- KEYS[1] = counter key, ARGV[1] = limit, ARGV[2] = window seconds
> local count = redis.call('INCR', KEYS[1])
> if count == 1 then
>   redis.call('EXPIRE', KEYS[1], tonumber(ARGV[2]))   -- start the window
> end
> if count > tonumber(ARGV[1]) then
>   return 0                                            -- reject
> end
> return 1                                              -- allow
> ```

> [!example] Run it from the CLI and from Redis
> ```bash
> redis-cli --eval limiter.lua rl:user:42 , 10 60
> EVAL "return redis.call('GET', KEYS[1])" 1 session:8f3c1a
> SCRIPT LOAD "$(cat limiter.lua)"     # returns SHA1, then EVALSHA <sha>
> ```

## Create a Redis container

> [!example] Docker — the smallest possible setup
> ```bash
> docker run -d --name my-redis -p 6379:6379 redis
> ```
> Afterwards, `docker exec -it my-redis redis-cli` opens a shell inside the container.

| Step | Command / package |
| ---- | ----------------- |
| **Create container** | `docker run -d --name my-redis -p 6379:6379 redis` |
| **.NET client package** | `dotnet add package StackExchange.Redis` |
| **Health check package** | `AspNetCore.HealthChecks.Redis` |
| **GUI** | [redis.io/insight](https://redis.io/insight/) |

> [!example] Connecting from .NET and registering the health check
> ```csharp
> using StackExchange.Redis;
>
> var muxer = await ConnectionMultiplexer.ConnectAsync("localhost:6379");
> IDatabase db = muxer.GetDatabase();
>
> await db.StringSetAsync("session:8f3c1a", "{\"user\":42}", TimeSpan.FromMinutes(30));
> var value = await db.StringGetAsync("session:8f3c1a");
>
> // health check registration (AspNetCore.HealthChecks.Redis)
> builder.Services.AddHealthChecks()
>        .AddRedis("localhost:6379", name: "redis");
> ```

> [!tip] Reuse the multiplexer
> `ConnectionMultiplexer` is designed to be a **singleton** — create it once, register it in DI and share it. Creating one per request is the classic .NET/Redis performance mistake.

> [!warning] Scripts must be deterministic
> Lua scripts in Redis may only read/write **keys passed in `KEYS`**, must not use `TIME`/`RANDOMKEY` for logic, and must finish quickly — a long script blocks the whole server, and Cluster requires all keys to live in the same slot.

---

**Prev:** [[13 - Redis Cluster]] · **Index:** [[00 - Index]] · **Next:** [[15 - Hashes - Storing Objects]]

#redis/practical/lua-dotnet
