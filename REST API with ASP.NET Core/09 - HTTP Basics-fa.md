---
title: مبانی HTTP
lang: fa
dir: rtl
chapter: 9
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
created: 2026-12-19
---

> [!abstract] فصل ۰۹ — HTTP
> **HTTP** زبان transport مربوط به REST APIهاست. این فصل پوشش می‌دهد که چیست و چرا وب بر آن بنا شده است.

# ۰۹ — HTTP

## تعریف

> **HyperText Transfer Protocol (HTTP)** یک پروتکل شبکه برای تبادل داده بین **clientها و serverها** است.

## هدف اصلی

**HTTP بنیان وب است.**

هر بار یک website را باز می‌کنید (مثلاً `google.com`)، مرورگر شما یک **request** روی HTTP به سرور می‌فرستد و سرور **responseهایی** مثل صفحه‌های HTML، تصاویر یا فایل‌های دیگر برمی‌گرداند.

```text
Browser (client)                        Server
      │                                     │
      │  GET / HTTP/1.1                     │
      │  Host: google.com            ─────► │  route the request
      │                                     │  build the response
      │  ◄─────  HTTP/1.1 200 OK            │
      │          Content-Type: text/html    │
      │          <html> ... </html>         │
```

> [!info] Request / Response واحد کار است
> یک تعامل HTTP همیشه **یک request → یک response** است. client همیشه آغازگر است؛ سرور هرگز خودش به‌تنهایی پاسخ push نمی‌کند.

---

**قبلی:** [[08 - What is a RESTful API]] · **بعدی:** [[10 - Characteristics of HTTP]]

#rest-api/http
