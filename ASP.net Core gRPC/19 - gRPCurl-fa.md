---
title: gRPCurl
lang: fa
dir: rtl
chapter: 19
section: ابزارها
tags:
  - grpc
  - grpcurl
  - tooling
created: 2026-11-14
---

> [!abstract] فصل ۱۹ — ابزارها
> **gRPCurl** همان `curl` برای gRPC است: یک client خط فرمان که سرویس‌های gRPC — از جمله سرویس‌های streaming — را با استفاده از **server reflection** به‌جای فایل `.proto` صدا می‌زند.

# ۱۹ — gRPCurl

## چیست

> **gRPCurl** یک **ابزار خط فرمان ساخته‌شده توسط جامعهٔ gRPC** است. ویژگی‌های آن شامل:
> - **صدا زدن سرویس‌های gRPC**، از جمله **سرویس‌های streaming**.
> - **کشف سرویس (service discovery)** با استفاده از **gRPC reflection**.
> - **فهرست‌کردن و توصیف‌کردن** سرویس‌های gRPC.
> - با سرورهای **امن (TLS)** و **ناامن (متن‌ساده)** کار می‌کند.

> **مخزن GitHub:** https://github.com/fullstorydev/grpcurl#installation

## نصب

```text
# macOS
brew install grpcurl

# Windows (winget)
winget install grpcurl

# or as a .NET global tool
dotnet tool install --global grpcurl
```

## دستورهای روزمره

```text
# 1. what services does the server expose?  (needs reflection)
grpcurl -plaintext localhost:5000 list

# 2. what methods does a service have?
grpcurl -plaintext localhost:5000 list ecommerce.ProductInfo

# 3. describe a message or a method
grpcurl -plaintext localhost:5000 describe ecommerce.Product

# 4. call a method with a JSON body
grpcurl -plaintext -d '{"value":"p-1"}' \
        localhost:5000 ecommerce.ProductInfo/GetProduct

# 5. without reflection: point at the .proto file directly
grpcurl -plaintext -import-path ./Protos -proto product.proto \
        -d '{"value":"p-1"}' localhost:5000 ecommerce.ProductInfo/GetProduct
```

| Flag | معنا |
| ---- | ------- |
| `-plaintext` | صحبت **بدون TLS** (برای endpoint محلی که فقط HTTP/2 است لازم است) |
| `-d '...'` | بدنهٔ **JSON** درخواست |
| `-import-path` / `-proto` | استفاده از یک `.proto` محلی به‌جای reflection |
| `-H "key: value"` | افزودن یک **header** (مثلاً `authorization`) |
| `-insecure` | رد کردن **اعتبارسنجی** گواهینامه روی سرورهای TLS |
| `-v` | پرگو — headerها، trailerها و زمان‌بندی‌ها را نشان می‌دهد |

## خواندن خروجی

```text
$ grpcurl -plaintext -d '{"value":"p-1"}' localhost:5000 ecommerce.ProductInfo/GetProduct
{
  "id": "p-1",
  "name": "Pen",
  "desc": "Blue ink",
  "price": 1.5
}
```

با اینکه قالب روی wire **Protobuf دودویی** است، gRPCurl پاسخ را به‌شکل **JSON** نشان می‌دهد — و همین است که آن را به‌عنوان ابزار debugging قابل استفاده می‌کند ([[11 - JSON vs Protobuf]]).

> [!warning] reflection باید فعال باشد
> `grpcurl list` با خطای `server does not support the reflection API` شکست می‌خورد، مگر اینکه server سرویس reflection را map کرده باشد. آن را مطابق [[21 - gRPC Server Reflection]] فعال کنید — یا خودتان `-proto` بدهید.

> [!tip] Streaming
> gRPCurl هر چهار نوع call را مدیریت می‌کند. برای **client streaming**، JSON با جداکنندهٔ خط بدهید؛ برای **server streaming**، نتایج را همان‌طور که می‌رسند چاپ می‌کند:
> ```text
> grpcurl -plaintext -d @ localhost:5000 ecommerce.ProductInfo/UploadProducts <<EOF
> {"id":"p-1","name":"Pen"}
> {"id":"p-2","name":"Pencil"}
> EOF
> ```

> [!info] بعدی
> یک GUI روی همان موتور: [[20 - gRPCui]].

---

**قبلی:** [[18 - Empty in gRPC]] · **فهرست:** [[00 - Index]] · **بعدی:** [[20 - gRPCui]]

#grpc/tooling
