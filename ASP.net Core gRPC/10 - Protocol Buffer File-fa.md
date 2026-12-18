---
title: فایل Protocol Buffer
lang: fa
dir: rtl
chapter: 10
section: Protocol Bufferها
tags:
  - grpc
  - protobuf
  - serialization
created: 2026-11-14
---

> [!abstract] فصل ۱۰ — Protocol Bufferها
> یک فایل `.proto` *چیست*: راهی **مستقل از زبان، مستقل از پلتفرم و قابل توسعه** برای توصیف دادهٔ ساخت‌یافته — *«به XML فکر کن، اما کوچک‌تر، سریع‌تر و ساده‌تر.»*

# ۱۰ — فایل Protocol Buffer

## تعریف

> [!quote] از منبع
> Protocol Buffers مکانیزم **مستقل از زبان، مستقل از پلتفرم و قابل توسعهٔ** Google برای **serialize کردن دادهٔ ساخت‌یافته** است — *به XML فکر کن، اما کوچک‌تر، سریع‌تر و ساده‌تر*. شما **یک بار تعریف می‌کنید داده‌تان چطور ساختار بگیرد**، سپس می‌توانید با **سورس‌کد تولیدشدهٔ** ویژه، دادهٔ ساخت‌یافته‌تان را به‌راحتی **در طیفی از جریان‌های داده و با طیفی از زبان‌ها بنویسید و بخوانید**.

## جایگاه فایل `.proto`

```text
   ┌──────────────┐        ┌──────────────┐
   │ gRPC Client  │        │ gRPC Server  │
   └──────┬───────┘        └──────┬───────┘
          │      HTTP/2            │
          │   ┌──────────────┐     │
          ├──►│ Request      │────►│
          │   ├──────────────┤     │
          │◄──│ Response     │◄────┤
          │   └──────────────┘     │
          │                        │
     ┌────┴────────────────────────┴────┐
     │        product.proto             │   ← ONE contract,
     │   (messages + rpc methods)       │     compiled on BOTH sides
     └──────────────────────────────────┘
```

| لایه | مسئولیت |
| ----- | -------------- |
| `.proto` | داده **چه شکلی** دارد (schema، شمارهٔ فیلدها، typeها) |
| کد تولیدشده | **چطور** این داده را در زبان شما بخوانیم/بنویسیم |
| runtime gRPC | **کجا** سفر می‌کند (streamهای HTTP/2) |

## یک بار تعریف کن، همه‌جا تولید کن

> [!example] یک تعریف، زبان‌های بسیار
> ```protobuf
> syntax = "proto3";
> package ecommerce;
> option csharp_namespace = "Ecommerce.Contracts";
>
> message Product {
>   string id    = 1;
>   string name  = 2;
>   string desc  = 3;
>   float  price = 4;
> }
> ```
> ```csharp
> // generated — never hand-written
> public sealed partial class Product : pb::IMessage<Product>
> {
>     public string Id    { get; set; }
>     public string Name  { get; set; }
>     public string Desc  { get; set; }
>     public float  Price { get; set; }
>     // WriteTo(CodedOutputStream) / MergeFrom(CodedInputStream) ...
> }
> ```

> [!tip] چرا «قابل توسعه»
> افزودن یک **فیلد جدید با شمارهٔ جدید** تغییری امن و backward-compatible است: خواننده‌های قدیمی نادیده‌اش می‌گیرند، خواننده‌های جدید وقتی غایب است مقدار پیش‌فرض را می‌بینند. به همین دلیل قرارداد می‌تواند بدون نسخهٔ endpoint جدید تکامل یابد.

> [!info] Protobuf در برابر یک serializer مثل JSON
> Protobuf **نام فیلدها را** روی wire **حمل نمی‌کند** — فقط شماره‌ها. همین است که payload را کوچک و encoding را ارزان می‌کند. فصل بعد این دو را کنار هم می‌گذارد: [[11 - JSON vs Protobuf]].

---

**قبلی:** [[09 - Create gRPC Project (Client and Protos)]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - JSON vs Protobuf]]

#grpc/protobuf
