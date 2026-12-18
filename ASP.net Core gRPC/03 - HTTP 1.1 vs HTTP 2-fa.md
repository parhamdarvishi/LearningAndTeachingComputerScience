---
title: HTTP/1.1 در برابر HTTP/2
lang: fa
dir: rtl
chapter: 3
section: مبانی
tags:
  - grpc
  - http2
  - http
created: 2026-11-14
---

> [!abstract] فصل ۰۳ — مبانی
> gRPC **به HTTP/2 نیاز دارد**. این فصل توضیح می‌دهد HTTP/2 چه چیزی را عوض می‌کند، و چرا تفاوت در **response time** دلیل سریع‌بودن gRPC است.

# ۰۳ — HTTP/1.1 در برابر HTTP/2

## HTTP/1.1 — هر بار یک request در هر اتصال

در HTTP/1.1 یک اتصال **در هر لحظه یک request/response** را مدیریت می‌کند. مرورگری که به شش فایل نیاز دارد **شش TCP connection** باز می‌کند و همهٔ requestها را به‌صورت موازی می‌فرستد — یا، روی یک اتصال، requestها در صف منتظر می‌مانند.

```text
HTTP/1.1 — parallel TCP connections

  Client                                   Server
    │  ═══ TCP connection #1 ── Request: jquery.js  ──────► │
    │  ═══ TCP connection #2 ── Request: example.css ─────► │
    │  ═══ TCP connection #3 ── Request: image.png ───────► │
    │                                                        │
    │  ◄──── jquery.js  (connection #1)                      │
    │  ◄──── example.css (connection #2)                     │
    │  ◄──── image.png  (connection #3)                      │
    └────────────────────────────────────────────────────────┘
    4 separate TCP connections for 3 files — plus an extra one for every
    additional request. Each connection pays TCP + TLS setup.
```

> [!warning] Head-of-line blocking
> روی یک اتصال HTTP/1.1، request **#2 نمی‌تواند شروع شود** تا وقتی response **#1 تمام شده است**. مرورگرها با **domain sharding** و **connection poolها** دورش می‌زنند — یک راه‌حل موقت، نه رفع مشکل.

## HTTP/2 — چند stream روی یک اتصال

HTTP/2 **multiplexing** را معرفی می‌کند: هر request یک **stream** با id خودش است، و **همهٔ streamها از یک TCP connection مشترک استفاده می‌کنند**.

```text
HTTP/2 — one TCP connection, many streams

  Client                                          Server
    │  ═══════════ one TCP connection ═══════════
    │  stream #1 ── Request: jquery.js  ───────► │
    │  stream #2 ── Request: example.css ──────► │
    │  stream #3 ── Request: image.png ────────► │
    │                                             │
    │  ◄── stream #2: example.css  (arrives first)│
    │  ◄── stream #1: jquery.js                   │
    │  ◄── stream #3: image.png                   │
    └─────────────────────────────────────────────┘
    Responses are interleaved — a slow file no longer blocks a fast one.
```

## Response time

نکتهٔ تصویر multiplexing همان **زمان** است:

```text
HTTP/1.1   — requests are serialized per connection

  time ──►
  Request #1  ████████████
  Request #2              ████████████
  Request #3                          ████████████
  total: 3 × latency  ────────────────────────────►

HTTP/2     — requests are interleaved on one stream-multiplexed connection

  time ──►
  Request #1  ████████████
  Request #2  ████████████
  Request #3  ████████████
  total: ≈ 1 × latency  ────►
```

> [!tip] چه چیزی فنی عوض شد
> - **Binary framing** به‌جای متن — ارزان‌تر برای parse.
> - **Multiplexing** — streamهای هم‌زمان بسیار، یک اتصال.
> - **فشرده‌سازی header با HPACK** — headerهای تکراری یک بار فرستاده می‌شوند.
> - **Flow control** برای هر stream و هر اتصال.
> - **Server push** (امروز کم‌کاربرد).

| | HTTP/1.1 | HTTP/2 |
| --- | -------- | ------ |
| قالب | متن | **دودویی** |
| هم‌زمانی | ۱ request در هر اتصال | **streamهای بسیار در هر اتصال** |
| اتصال‌های لازم | یکی برای هر request موازی | **یکی** |
| Headerها | هر بار کامل فرستاده می‌شوند | **فشرده‌شده با HPACK** |
| Streaming | chunked، یک‌طرفه | **streamهای دوطرفه** |
| پشتیبانی gRPC | ❌ پشتیبانی ندارد | ✅ **الزامی** |

> [!danger] gRPC روی HTTP/1.1 کار نمی‌کند
> gRPC **به HTTP/2 نیاز دارد** (و در عمل، **TLS**). اگر یک proxy یا client اتصال را به HTTP/1.1 downgrade کند، call شکست می‌خورد — این رایج‌ترین مسئلهٔ deployment در gRPC است.

---

**قبلی:** [[02 - What is gRPC]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Benefits of gRPC]]

#grpc/http2
