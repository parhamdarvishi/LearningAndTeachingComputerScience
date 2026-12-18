---
title: gRPC چیست
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - grpc
  - aspnet-core
  - rpc
created: 2026-11-14
---

> [!abstract] فصل ۰۲ — مبانی
> **gRPC** یک **RPC framework** متن‌باز و پرperformance است که Google ساخته. نامش به چه معناست، و چرا به پیش‌فرضِ callهای سرویس‌به‌سرویس تبدیل شد.

# ۰۲ — gRPC چیست

## نام

> **gRPC** سرواژه‌ای است که مخفف **Remote Procedure Calls** است. حرف کوچک **«g»** در اصل به معنای **Google** بود — gRPC در ابتدا توسط Google به‌عنوان یک **RPC framework داخلی** ساخته شد.

> [!info] «g» دیگر برند نیست
> از وقتی gRPC در سال ۲۰۱۵ یک **پروژهٔ open-source** شد، «g» **دیگر رسماً به Google وابسته نیست** و می‌توان آن را **general-purpose** یا **generic** تفسیر کرد.

| حرف | معنا | یادداشت |
| ------ | ------- | ---- |
| **g** | Google → *general-purpose / generic* | وابستگی رسمی در ۲۰۱۵ برداشته شد |
| **RPC** | Remote Procedure Calls | الگوی ارتباطی |

## تعریف

> [!quote] تعریف یک‌جمله‌ای
> gRPC یک **RPC framework پرperformance و متن‌باز** است که از **Protocol Buffers** به‌عنوان قالب serialization و از **HTTP/2** به‌عنوان پروتکل transport استفاده می‌کند.

سه قطعهٔ سازنده هر سیستم gRPC را می‌سازند:

| قطعه | نقش |
| ----- | ---- |
| **Protocol Buffers** | **interface definition language (IDL)** و قالب **serialization دودویی** |
| **HTTP/2** | **حمل‌کنندهٔ مسیر (wire transport)** — streamهای multiplexed، فشرده‌سازی header، flow control |
| **کد تولیدشده** | **client stubهای strongly-typed** و **server baseها**، تولیدشده از فایل `.proto` |

```text
   .proto file  ──►  protoc + Grpc.Tools  ──►  C# stubs / server base
   (contract)         (code generation)         (typed, no hand-written JSON)
```

> [!note] بعدی
> خود framework فقط نیمی از ماجراست — **transportی** که روی آن نشسته بخش زیادی از سرعتش را تعیین می‌کند: [[03 - HTTP 1.1 vs HTTP 2]].

---

**قبلی:** [[01 - What is RPC]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - HTTP 1.1 vs HTTP 2]]

#grpc/rpc
