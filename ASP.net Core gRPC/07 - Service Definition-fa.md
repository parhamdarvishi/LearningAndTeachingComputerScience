---
title: تعریف سرویس
lang: fa
dir: rtl
chapter: 7
section: تعریف سرویس
tags:
  - grpc
  - protobuf
  - idl
  - proto3
created: 2026-11-14
---

> [!abstract] فصل ۰۷ — تعریف سرویس
> gRPC از **Protocol Buffers** به‌عنوان IDL استفاده می‌کند. یک فایل `.proto` **سرویس**، **متدهای از راه دورش** و **پیام‌هایی** که بین client و server جابه‌جا می‌شوند را تعریف می‌کند.

# ۰۷ — تعریف سرویس

## تعریف

> gRPC از **Protocol Buffers** به‌عنوان **IDL** برای تعریف service interface استفاده می‌کند. Protocol Buffers یک مکانیزم **مستقل از زبان**، **بی‌طرف نسبت به پلتفرم** و **قابل توسعه** برای **serialize کردن دادهٔ ساخت‌یافته** است.

## قرارداد نمونه

مثال منبع، یک سرویس e-commerce است. هر annotation زیر معادل یک مفهوم شماره‌دار است:

```protobuf
syntax = "proto3";

package ecommerce;

service ProductInfo {
  rpc addProduct (Product)   returns (ProductID);
  rpc getProduct (ProductID) returns (Product);
}

message Product {
  string id    = 1;
  string name  = 2;
  string desc  = 3;
  float  price = 4;
}

message ProductID {
  string value = 1;
}
```

| # | مفهوم | توضیح |
| :-: | ------- | ----------- |
| ① | `package ecommerce;` | **نام package از تداخل نام بین typeهای message پروتکل جلوگیری می‌کند** و **برای تولید کد استفاده می‌شود** |
| ② | `service ProductInfo { ... }` | **تعریف interface سرویس** یک سرویس gRPC |
| ③ | `rpc addProduct(...)` | **متد از راه دور** برای افزودن محصول که **شناسهٔ محصول را به‌عنوان پاسخ برمی‌گرداند** |
| ④ | `rpc getProduct(...)` | **متد از راه دور** برای گرفتن یک محصول **بر اساس شناسهٔ محصول** |
| ⑤ | `message Product { ... }` | **تعریف قالب / نوع پیام** `Product` |
| ⑥ | `string id = 1;` | **فیلدها** (جفت نام–مقدار) **شماره‌گذاری یکتا** دارند؛ آن عدد شمارهٔ فیلد در **قالب دودویی** است |
| ⑦ | `message ProductID { ... }` | **نوع تعریف‌شده توسط کاربر** برای شمارهٔ شناسایی محصول |

## خواندن اعلان یک فیلد

```protobuf
  string   id     = 1;
  ────┬─── ─┬─    ─┬─
      │     │      └── field number (wire identity) — 1..15 encode in one byte
      │     └───────── field name (comes from the domain / Ubiquitous Language)
      └─────────────── field type (scalar, enum, or another message)
```

> [!warning] هرگز شمارهٔ فیلد را دوباره استفاده نکنید
> آنچه روی wire سفر می‌کند **شماره** است، نه نام. تغییر نام فیلد امن است؛ **استفادهٔ دوباره از شمارهٔ بازنشسته** بی‌صدا دادهٔ اشتباه decode می‌کند. شماره‌های حذف‌شده را با `reserved 7, 9;` علامت بزنید.

> [!tip] قرارداد نام‌گذاری
> در فایل‌های `.proto` فیلدها **`snake_case`** هستند (`product_id`). مولد C# به‌طور خودکار propertyهای **`PascalCase`** (`ProductId`) تولید می‌کند — ببینید [[23 - Contract First and API Rules]].

## همان الگو بدون service

یک فایل `.proto` لازم نیست حتماً یک بلوک `service` داشته باشد. یک فایل **فقط-message** یک library DTO کاملاً معتبر و فشرده است که بین پروژه‌ها به اشتراک گذاشته می‌شود.

> [!note] بعدی
> با نوشته‌شدن قرارداد، پروژه به یک server و یک client نیاز دارد: [[08 - Create gRPC Project (Server)]] و [[09 - Create gRPC Project (Client and Protos)]].

---

**قبلی:** [[06 - What is gRPC (Service Interface)]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Create gRPC Project (Server)]]

#grpc/protobuf
