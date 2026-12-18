---
title: RPC چیست
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - grpc
  - aspnet-core
  - rpc
created: 2026-11-14
---

> [!abstract] فصل ۰۱ — مبانی
> **RPC** یک پروتکل ارتباطی است که به یک برنامه اجازه می‌دهد یک subroutine را که روی یک **سیستم از راه دور** زندگی می‌کند صدا بزند، انگار که یک تابع محلی است.

# ۰۱ — RPC چیست

## تعریف

> **Remote Procedure Calls (RPC)** یک **پروتکل ارتباطی** است که به یک برنامه اجازه می‌دهد یک **subroutine یا تابع روی یک سیستم از راه دور در سراسر شبکه را صدا بزند**.

این کار با ارسال یک **request message** از یک سیستم به سیستم دیگر انجام می‌شود. سیستم از راه دور **request را پردازش می‌کند** و **یک response message برمی‌گرداند**.

```text
Client machine                                   Remote machine
┌──────────────┐                                ┌──────────────┐
│ app code     │   ① request message            │              │
│  result = ───┼──────────────────────────────► │  process the │
│  GetPrice(id)│                                │  request     │
│              │   ② response message           │              │
│  result ◄────┼──────────────────────────────◄ │              │
└──────────────┘                                └──────────────┘
```

> [!info] توهم محلی‌بودن
> برای برنامه‌نویس، این call **محلی** به نظر می‌رسد — `var price = client.GetPrice(id);` — اما پشت آن یک **network hop**، یک **قالب serialization** و یک **پروتکل transport** پنهان است. gRPC همان hop را سریع و type-safe می‌کند؛ اما رایگان نمی‌کند.

> [!tip] RPC در برابر REST در یک خط
> **REST** دربارهٔ **منابع (resources)** است (`GET /products/42`)؛ **RPC** دربارهٔ **actionها** است (`GetProduct(42)`). هر دو می‌توانند روی HTTP سفر کنند — تفاوت در مدل ذهنی است.

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - What is gRPC]]

#grpc/rpc
