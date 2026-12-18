---
title: gRPCui
lang: fa
dir: rtl
chapter: 20
section: ابزارها
tags:
  - grpc
  - grpcui
  - tooling
created: 2026-11-14
---

> [!abstract] فصل ۲۰ — ابزارها
> **gRPCui** یک **رابط وب تعاملی برای gRPC** است — همان Swagger UI در دنیای gRPC. **روی gRPCurl** ساخته شده است.

# ۲۰ — gRPCui

## چیست

> **gRPCui** یک **رابط وب تعاملی برای gRPC** است. gRPCui **روی gRPCurl ساخته شده است**. gRPCui یک **GUI برای کشف و تست سرویس‌های gRPC** ارائه می‌دهد، مشابه **ابزارهای HTTP مثل Swagger UI**.

| | **gRPCurl** | **gRPCui** |
| --- | ----------- | ---------- |
| رابط | خط فرمان | **مرورگر وب** |
| موتور زیرین | خودش | **gRPCurl** |
| کشف سرویس‌ها | `list` | dropdown / درخت |
| ارسال request | `-d '{...}'` | **فرم با ویرایشگر JSON** |
| Streaming | خروجی ترمینال | لیست به‌روزشوندهٔ زنده |
| مناسب برای | اسکریپت‌ها، CI، بررسی سریع | کاوش، دمو، تست دستی |

## نصب و اجرا

```text
go install github.com/fullstorydev/grpcui/cmd/grpcui@latest

# then open the URL it prints (default: http://127.0.0.1:random-port)
grpcui -plaintext localhost:5000
```

این ابزار چیزی شبیه این چاپ می‌کند:

```text
gRPC Web UI available at http://127.0.0.1:53664/
```

آن URL را در مرورگر باز کنید و از لیست یک سرویس انتخاب کنید.

## روند کار

```text
 1. pick service        ┌───────────────────────────┐
    ecommerce.ProductInfo│  Method: GetProduct       │
 2. pick method         │  Request (JSON):          │
 3. edit JSON body   ──►│  { "value": "p-1" }       │
 4. Invoke              │  [ Invoke ]               │
 5. read response       │  Response:                │
                        │  { "id": "p-1", ... }     │
                        └───────────────────────────┘
```

> [!info] همان وابستگی gRPCurl
> gRPCui سرویس‌ها را از طریق **gRPC reflection API** کشف می‌کند (زیر پوست `list`/`describe`). بدون reflection، به یک فایل `.proto` از طریق `-proto` نیاز دارد.

> [!tip] چرا برای تیم‌ها مهم است
> REST به‌خاطر متنی‌بودن OpenAPI، **Swagger UI را مجانی** دارد. معادل gRPC، **reflection + gRPCui** است — reflection را در development فعال کنید و هر developer یک سطح API مستند و کلیک‌پذیر می‌گیرد ([[21 - gRPC Server Reflection]]).

> [!danger] به‌اشتباه reflection را به production نبرید
> reflection **کل schema شما** — هر سرویس، پیام و فیلد — را افشا می‌کند. با یک بررسی environment از آن محافظت کنید.

> [!info] بعدی
> چطور چیزی را که هر دو ابزار به آن تکیه می‌کنند فعال کنیم: [[21 - gRPC Server Reflection]].

---

**قبلی:** [[19 - gRPCurl]] · **فهرست:** [[00 - Index]] · **بعدی:** [[21 - gRPC Server Reflection]]

#grpc/tooling
