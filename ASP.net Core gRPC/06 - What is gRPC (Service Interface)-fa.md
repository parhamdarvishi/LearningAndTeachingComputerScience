---
title: gRPC چیست (Service Interface)
lang: fa
dir: rtl
chapter: 6
section: تعریف سرویس
tags:
  - grpc
  - idl
  - contract
created: 2026-11-14
---

> [!abstract] فصل ۰۶ — تعریف سرویس
> وقتی یک application gRPC توسعه می‌دهید، **اولین کاری که می‌کنید** تعریف یک **service interface** است. باقی چیزها از آن تولید می‌شوند.

# ۰۶ — gRPC چیست

## نخستین قدم، قرارداد است

> وقتی یک application gRPC توسعه می‌دهید، اولین کاری که می‌کنید **تعریف یک service interface** است.

تعریف service interface شامل اطلاعات زیر است:

| به چه سؤالی پاسخ می‌دهد | کجا زندگی می‌کند |
| ------------------- | -------------- |
| **سرویس شما چگونه توسط مصرف‌کننده‌ها مصرف می‌شود؟** | `service ... { ... }` |
| **چه متدهایی** را مجازید از راه دور صدا بزنید؟ | `rpc ... (...)` |
| **چه پارامترهای متدی** پاس می‌شوند؟ | نوع request message |
| **چه قالب‌های پیام** استفاده می‌شوند؟ | تعریف‌های `message` |
| **چه چیزی برگردانده می‌شود؟** | نوع `returns (...)` |

## IDL — Interface Definition Language

> زبانی که در تعریف سرویس مشخص می‌کنیم به **interface definition language (IDL)** معروف است.

```text
   ┌────────────────────────────────────────────────────────────┐
   │  product.proto            ← the IDL: the ONLY hand-written  │
   │  ─────────────────              source of truth             │
   │  syntax = "proto3";                                         │
   │  service ProductInfo { rpc GetProduct (ProductID) returns (Product); } │
   └────────────────────────────────────────────────────────────┘
                    │  protoc  /  Grpc.Tools
        ┌───────────┴────────────┬─────────────────────┐
        ▼                        ▼                     ▼
   C# server base          C# client stub         C# message types
   (override methods)      (call as if local)     (Product, ProductID)
```

> [!info] چرا IDL مهم است
> قرارداد **یک بار نوشته می‌شود**، **در زمان compile بررسی می‌شود** و **برای هر زبان دوباره تولید می‌شود**. HTTP client دست‌نویس وجود ندارد، URL رشته‌ای ندارد، خطای تایپی در نام فیلد بی‌صدا رخ نمی‌دهد.

> [!note] بعدی
> اینکه دقیقاً این interface چطور نوشته می‌شود — و gRPC در واقع از چه زبانی برای آن استفاده می‌کند: [[07 - Service Definition]].

---

**قبلی:** [[05 - Types of RPC Frameworks]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Service Definition]]

#grpc/idl
