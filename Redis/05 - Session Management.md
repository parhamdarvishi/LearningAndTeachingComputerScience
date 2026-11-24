---
title: Session Management
chapter: 5
section: Use Cases
tags:
  - redis
  - sessions
  - authentication
  - scaling
created: 2026-11-15
---

> [!abstract] Chapter 05 — Use case: session management
> Storing session state in Redis turns **sticky, stateful servers** into **stateless ones**, which is what makes horizontal scaling simple.

# 05 — Session Management

## The flow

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

## Why Redis holds the session

> [!quote] From the source
> - Enables **stateless application servers** (any server can handle any request)
> - Makes **horizontal scaling easier**
> - Allows for **shared sessions across multiple application instances**

| Property | Consequence for the application |
| -------- | ------------------------------- |
| **Stateless servers** | The session does not live in the process memory of one server, so any instance can serve the next request |
| **Horizontal scaling** | Add or remove instances freely — the load balancer no longer needs sticky sessions |
| **Shared sessions** | A login on one instance is instantly valid on all of them |
| **TTL** | `EXPIRE` implements both "remember me" and the idle timeout with no cron job |
| **Fast** | Sub-millisecond reads on every request; a session lookup never becomes the slow step |

> [!example] A session written and read
> ```bash
> SET  session:8f3c1a  '{"user":42,"role":"admin"}'  EX 1800   # 30-minute session
> GET  session:8f3c1a
> EXPIRE session:8f3c1a 1800                                   # sliding idle timeout
> DEL  session:8f3c1a                                          # logout
> ```

> [!warning] Do not lose sight of security
> The session id in the cookie is a **bearer credential**: keep the cookie `HttpOnly` + `Secure`, rotate the id on login, and delete the key on logout. Redis persistence is optional — see [[09 - Persistence - AOF vs RDB]] — so a cache-only session store logs everyone out on a hard restart.

> [!tip] Beyond sessions
> The same shared-state idea is what a **distributed lock** relies on in [[03 - Caching Patterns]].

---

**Prev:** [[04 - Redis Caching Overview]] · **Index:** [[00 - Index]] · **Next:** [[06 - Real-time Analytics and Leaderboards]]

#redis/use-cases/sessions
