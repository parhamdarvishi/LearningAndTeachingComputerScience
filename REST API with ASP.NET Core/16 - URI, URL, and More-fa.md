---
title: URI، URL و بیشتر
lang: fa
dir: rtl
chapter: 16
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - uri
  - url
created: 2026-12-19
---

> [!abstract] فصل ۱۶ — HTTP
> **URI** شناسایی می‌کند، **URL** مکان‌یابی می‌کند. این‌جا آناتومی و ظرافت آن را می‌بینید.

# ۱۶ — URI، URL و بیشتر

## آناتومی یک URI

```text
         authority               path        query      fragment
             │                    │            │           │
  https://api.example.com:443/v1/products?page=2#results
  └─┬──┘   └──────┬──────┘└┬┘ └────┬────┘└──┬───┘└───┬───┘
  scheme      host       port   segments  query    fragment
```

| مؤلفه | معنا |
| --------- | ------- |
| **Scheme** | کدام پروتکل/روش دسترسی (`https`، `ftp`، `mailto`، …) |
| **Authority** | host و پورت اختیاری |
| **Path** | مسیر resource |
| **Query** | پارامترهای key–value (`?page=2`) |
| **Fragment** | anchor سمت client (`#results`)، به سرور فرستاده نمی‌شود |

## تفاوت URL و URI

> تفاوت این دو ظریف است و کمتر توسعه‌دهنده‌ای از آن خبر دارد. یک **URI هویت یک resource را تعریف می‌کند**، در حالی که **URL یک resource را به یک روش دسترسی مشخص که با `scheme` تعریف می‌شود پیوند می‌دهد**. در زیربخش «URI»، همان مثال همیشه با مقدار `http` که HTTP را صدا می‌زند داده می‌شود. یک URL اجازهٔ صدا زدن پروتکل‌های دیگری را هم می‌دهد، مثل:

| پروتکل | مقدار scheme |
| -------- | ------------ |
| File Transfer Protocol | `ftp` |
| Gopher protocol | `gopher` |
| Electronic mail protocol | `mailto` |
| Usenet protocol | `news` |
| NNTP | `nntp` |
| Telnet protocol | `telnet` |
| Wide Area Information Server protocol | `wais` |
| Host-specific file names protocol | `file` |
| Prospero Directory Service protocol | `prospero` |

> [!info] رابطهٔ رسمی
> هر **URL یک URI است**، اما هر **URI یک URL نیست**. یک URN (`urn:isbn:...`) یک URI است که *URL نیست*.

---

**قبلی:** [[15 - Different Types of Protocols]] · **بعدی:** [[17 - Difference Between URI and URL]]

#rest-api/uri
