---
title: انواع RPC Frameworkها
lang: fa
dir: rtl
chapter: 5
section: مبانی
tags:
  - grpc
  - soap
  - rest
  - rpc
created: 2026-11-14
---

> [!abstract] فصل ۰۵ — مبانی
> RPC یک تکنیک محبوب **ارتباط بین‌پردازه‌ای (inter-process communication)** برای ساخت applicationهای client–service بود. سه framework غالب‌اند: **SOAP**، **REST** و **gRPC**.

# ۰۵ — انواع RPC Frameworkها

> [!quote] از منبع
> RPC یک **تکنیک محبوب ارتباط بین‌پردازه‌ای** برای ساخت **applicationهای client–service** بود. سه framework که معمولاً مقایسه می‌شوند **SOAP**، **REST** و **gRPC** هستند.

## ۱. SOAP — Simple Object Access Protocol

> SOAP یک **پروتکل برای تبادل دادهٔ ساخت‌یافته** با **XML** است. از **HTTP یا پروتکل‌های transport دیگر** برای ارسال و دریافت پیام بین applicationهای client و server استفاده می‌کند. SOAP یک **مجموعهٔ استاندارد از قواعد** برای **encode کردن پیام‌ها**، **تعریف سرویس‌ها** و **مشخص‌کردن نحوهٔ فراخوانی آن‌ها** تعریف می‌کند.

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetProduct xmlns="urn:ecommerce">
      <ProductId>42</ProductId>
    </GetProduct>
  </soap:Body>
</soap:Envelope>
```

| ویژگی | مقدار |
| -------- | ----- |
| Payload | **XML** (پرگو، متنی) |
| قرارداد | **WSDL** (XML schema) |
| Transport | HTTP، SMTP، TCP، MSMQ… |
| نقاط قوت | رسمی، تراکنشی، استانداردهای امنیتی WS-* |
| نقاط ضعف | سنگین، کند برای parse، سخت برای خواندن انسان |

## ۲. REST — Representational State Transfer

> REST یک **سبک معماری برای ساخت web serviceها** است که از **HTTP به‌عنوان پروتکل ارتباطی زیربنایی** استفاده می‌کند. web serviceهای RESTful از متدهای HTTP مثل **GET، POST، PUT و DELETE** برای تعامل با **منابعی که با URL مشخص می‌شوند** استفاده می‌کنند. REST **سبک**، **مقیاس‌پذیر** و **به‌وسعت استفاده‌شده** در توسعهٔ وب مدرن است.

```http
GET /api/products/42 HTTP/1.1
Host: api.example.com
Accept: application/json
```

| ویژگی | مقدار |
| -------- | ----- |
| Payload | معمولاً **JSON** (متنی) |
| قرارداد | **OpenAPI / Swagger** (اختیاری، توصیفی) |
| Transport | HTTP/1.1 یا HTTP/2 |
| نقاط قوت | ساده، قابل cache، مرورگرپسند، ابزار در همه‌جا |
| نقاط ضعف | بدون streaming، بدون قرارداد سخت‌گیرانه، به‌طور پیش‌فرض type-safe نیست |

## ۳. gRPC

> gRPC یک **RPC framework پرperformance و متن‌باز** است که Google توسعه داده. از قالب serialization **Protocol Buffers** استفاده می‌کند و از **streaming دوطرفه**، **flow control** و **فشرده‌سازی پیام** پشتیبانی می‌کند. gRPC طوری طراحی شده که **سریع، کارآمد و آسان برای استفاده** باشد، با **پشتیبانی از زبان‌ها و پلتفرم‌های برنامه‌نویسی بسیار**.

```protobuf
syntax = "proto3";

service ProductInfo {
  rpc GetProduct (ProductID) returns (Product);
}
```

| ویژگی | مقدار |
| -------- | ----- |
| Payload | **Protocol Buffers** (دودویی) |
| قرارداد | فایل **`.proto`** — *الزامی*، برای تولید کد استفاده می‌شود |
| Transport | **HTTP/2** (در عمل TLS) |
| نقاط قوت | سریع، type-safe، streaming، چندزبانه |
| نقاط ضعف | خوانا برای انسان نیست، به ابزار نیاز دارد، پشتیبانی بومی مرورگر ندارد |

## کنار هم

| | **SOAP** | **REST** | **gRPC** |
| --- | -------- | -------- | -------- |
| سبک | RPC روی XML | منبع‌محور | RPC روی دودویی |
| Payload | XML | JSON (معمولاً) | Protobuf |
| قرارداد | WSDL (سخت‌گیرانه) | OpenAPI (اختیاری) | `.proto` (سخت‌گیرانه) |
| Transport | HTTP/SMTP/… | HTTP/1.1 | **HTTP/2** |
| Streaming | محدود | فقط یک‌طرفه | ✅ **هر چهار نوع** |
| پشتیبانی مرورگر | خوب | عالی | از طریق **gRPC-Web** |
| کاربرد معمول | enterprise / legacy | APIهای عمومی | **سرویس‌های داخلی** |

> [!tip] انتخاب
> **API عمومی برای اشخاص ثالث → REST.** **سرویس‌به‌سرویس داخلی، پرحجم، streaming → gRPC.** **قرارداد enterprise قدیمی → SOAP** (و احتمالاً نمی‌توانید عوضش کنید).

---

**قبلی:** [[04 - Benefits of gRPC]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - What is gRPC (Service Interface)]]

#grpc/rpc
