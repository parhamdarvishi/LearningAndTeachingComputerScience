---
title: Bidirectional Streaming
lang: fa
dir: rtl
chapter: 27
section: قرارداد، Streaming و مرور
tags:
  - grpc
  - streaming
  - csharp
  - realtime
created: 2026-11-14
---

> [!abstract] فصل ۲۷ — قرارداد، Streaming و مرور
> **Bidirectional streaming:** هر دو طرف هم‌زمان **می‌فرستند** و **می‌گیرند**، روی **یک** اتصال. این همان قابلیتی است که پشت کیس‌های استفادهٔ real-time gRPC است.

# ۲۷ — Bidirectional Streaming

## قرارداد

```protobuf
syntax = "proto3";
package ecommerce;

service ProductSync {
  rpc SyncProducts (stream SyncRequest) returns (stream SyncEvent);
}

message SyncRequest {
  string id      = 1;
  string payload = 2;
}

message SyncEvent {
  string id     = 1;
  string status = 2;      // "applied" | "rejected"
}
```

> [!info] `stream` **دو بار** ظاهر می‌شود
> `rpc SyncProducts (stream SyncRequest) returns (stream SyncEvent);`
> — client می‌تواند هر زمان بفرستد، و server می‌تواند هر زمان پاسخ دهد، **مستقل از هم**.

## Server

```csharp
public override async Task SyncProducts(
    IAsyncStreamReader<SyncRequest> requestStream,
    IServerStreamWriter<SyncEvent> responseStream,
    ServerCallContext context)
{
    await foreach (var request in requestStream.ReadAllAsync(context.CancellationToken))
    {
        // respond as soon as each item arrives — no batching required
        await responseStream.WriteAsync(new SyncEvent
        {
            Id     = request.Id,
            Status = "applied"
        });
    }
}
```

## Client

```csharp
using var call = client.SyncProducts();

// reader runs concurrently with the writer
var reader = Task.Run(async () =>
{
    await foreach (var evt in call.ResponseStream.ReadAllAsync())
    {
        Console.WriteLine($"{evt.Id} → {evt.Status}");
    }
});

// writer
foreach (var item in items)
{
    await call.RequestStream.WriteAsync(new SyncRequest { Id = item.Id, Payload = item.Data });
}

await call.RequestStream.CompleteAsync();
await reader;
```

```text
   Client                                     Server
     │  ─── SyncRequest #1 ───►                  │
     │  ─── SyncRequest #2 ───►                  │  handles each
     │  ◄─── SyncEvent #1 ──────────────────     │  independently
     │  ─── SyncRequest #3 ───►                  │
     │  ◄─── SyncEvent #2 ──────────────────     │
     │  ◄─── SyncEvent #3 ──────────────────     │
     │  ─── CompleteAsync() ──►                  │
     │  ◄─── (closed) ──────────────────────     │
     └───────────────────────────────────────────┘
     Both directions live simultaneously — full duplex.
```

## چرا مهم است

> [!tip] قیاس Zoom
> مطالب منبع آن را با یک **جلسهٔ Zoom** مقایسه می‌کند: صدا و تصویر هم‌زمان در **هر دو جهت** جریان دارند، نه «حرف بزن، منتظر بمان، گوش کن». یک duplex stream دقیقاً همین است — و به همین دلیل gRPC برای **signalling، chat، همکاری و صدا/تصویر** استفاده می‌شود.

| کیس استفاده | چرا duplex |
| -------- | ---------- |
| Chat / presence | پیام‌ها بدون polling می‌رسند |
| ویرایش مشارکتی | هر client عملیات push می‌کند و عملیات می‌گیرد |
| signalling صدا / تصویر | تبادل SDP/ICE در هر دو جهت |
| Telemetry + command | دستگاه گزارش می‌دهد، server دستور می‌فرستد، همان socket |
| بازی‌ها | sync وضعیت با latency پایین |

> [!warning] دو task، یک call
> writer و reader **باید** مستقل اجرا شوند. اشتباه رایج نوشتن در یک حلقه و سپس خواندن است — که به‌محض پر شدن بافرهای flow control deadlock می‌شود. task reader را **اول** شروع کنید.

> [!danger] Deadline، نه امید
> callهای duplex بلندمدت هم به **deadline / cancellation** و یک استراتژی **reconnect** نیاز دارند. وقتی شبکه قطع می‌شود، stream «ازسرگیری» نمی‌شود — client باید دوباره برقرارش کند و از یک cursor بازپخش کند.

> [!info] بعدی
> یک جدول مقایسه‌ای برای هر چهار نوع call: [[28 - Unary vs Streaming]].

---

**قبلی:** [[26 - Server Streaming]] · **فهرست:** [[00 - Index]] · **بعدی:** [[28 - Unary vs Streaming]]

#grpc/streaming
