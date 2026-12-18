---
title: Protocol Buffer
lang: fa
dir: rtl
chapter: 22
section: قرارداد، Streaming و مرور
tags:
  - grpc
  - protobuf
  - serialization
created: 2026-11-14
---

> [!abstract] فصل ۲۲ — قرارداد، Streaming و مرور
> اصلاً چرا Protobuf وجود دارد. *ترجمه از منبع:* جابه‌جایی اطلاعات بین برنامه‌ها موضوعی همیشگی در هر پروژه است، و `serialization` راه انجام آن است — **JSON در برابر Protobuf**، دو قالبی که مهم‌اند.

# ۲۲ — Protocol Buffer

## مسئله، به فارسی

> [!quote] از منبع (ترجمه)
> یکی از بحث‌های همیشگی در هر پروژه **نحوهٔ جابه‌جایی اطلاعات بین برنامه‌ها** است. این فصل دقیقاً دربارهٔ همین است.
>
> جابه‌جایی اطلاعات در **هر** پروژه‌ای وجود دارد. می‌تواند **server-to-server** یا **client-to-server** باشد، پس باید یک رویکرد انتخاب کنیم — و **حجم داده** و **بهینگی روش** مهم‌اند، به همین دلیل **قالب داده** را هم تعیین می‌کنیم. دو قالب برای جابه‌جایی اطلاعات رایج‌ترند: **JSON** (JavaScript Object Notation) و **XML** (Extensible Markup Language).

## Serialization همان مکانیزم است

> [!quote] از منبع (ترجمه)
> می‌دانیم جابه‌جایی اطلاعات به **serialization** نیاز دارد، و باید مطمئن باشیم طرف دیگر می‌تواند آن را به **همان type** در برنامهٔ گیرنده **deserialize** کند. مهم است که این کار چطور انجام شود.
>
> **Compatibility** هم مهم است: یعنی **اگر قالب داده تغییر کند، application نباید بشکند**.

## چرا مقایسه JSON در برابر Protobuf

> [!quote] از منبع (ترجمه)
> به این منظور **Protobuf** را با **JSON** مقایسه می‌کنیم، چون JSON برای جابه‌جایی اطلاعات بین **client و server** به‌شدت رایج است. مقایسهٔ آن دو تصویر روشن‌تری از **performance** و **موارد استفاده** می‌دهد.

| مفهوم | به چه سؤالی پاسخ می‌دهد |
| ------- | ------------------- |
| **Serialization** | چطور object را به بایت تبدیل کنم؟ |
| **Deserialization** | چطور بایت‌ها را به همان type برگردانم؟ |
| **Compatibility** | آیا تغییر قالب، clientهای موجود را می‌شکند؟ |
| **Performance** | چند بایت و چقدر CPU؟ |

## فایل `.proto`، از نو

یک schema پروتوباف **قرارداد + توصیف یک serializer** در یک فایل است:

```protobuf
syntax = "proto3";
package ecommerce;

message Product {
  string id    = 1;
  string name  = 2;
  string desc  = 3;
  float  price = 4;
}
```

```text
   product.proto ──► protoc ──► Product (C# class)
                           ├──► Product (Java class)
                           ├──► Product (Go struct)
                           └──► Product (Python class)
```

> [!info] نتیجهٔ اصلی
> Protobuf فقط «یک JSON کوچک‌تر» نیست. یک **schema**، یک **code generator** و یک **قالب دودویی** در یک چیز است — و دقیقاً همین است که gRPC آن را به‌عنوان IDL خود انتخاب کرد ([[07 - Service Definition]]).

> [!tip] انتخاب بین آن‌ها
> **payloadهای کوچک، بررسی‌شده توسط انسان، آزاد → JSON** ([[11 - JSON vs Protobuf]]). **بزرگ، ساختار مشابه، performance-حیاتی → Protobuf.**

---

**قبلی:** [[21 - gRPC Server Reflection]] · **فهرست:** [[00 - Index]] · **بعدی:** [[23 - Contract First and API Rules]]

#grpc/protobuf
