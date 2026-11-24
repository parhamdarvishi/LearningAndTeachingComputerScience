---
title: HTTP Client & Resiliency — Index
tags:
  - http-client
  - resiliency
  - polly
  - index
created: 2026-11-15
---

> [!abstract] HTTP Client & Resiliency
> A complete, chapter-by-chapter reference of the **HTTP Client** notes: from **calling an API directly** (`new HttpClient()`), through the **three factory registrations** (named, typed, per-type), the **short-lived vs long-lived** lifetime problem and **port exhaustion**, to **correlation IDs** for distributed tracing and the **resiliency** stack — **retry policies**, **exponential backoff with jitter**, and the **circuit breaker**.
>
> **11 notes** · ordered exactly like the source material · every Persian passage translated to English.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 1. Foundations · Using `HttpClient` · `01 – 03`

| # | Note |
| :-: | ---- |
| 01 | [[01 - Direct HttpClient]] |
| 02 | [[02 - Named HttpClient]] |
| 03 | [[03 - Typed HttpClient]] |

## 🟦 2. Lifetime and DNS · `04 – 06`

| # | Note |
| :-: | ---- |
| 04 | [[04 - Long-lived vs Short-lived HttpClient]] |
| 05 | [[05 - Port Exhaustion]] |
| 06 | [[06 - Which Approach to Use]] |

## 🟩 3. Correlation · `07`

| # | Note |
| :-: | ---- |
| 07 | [[07 - Correlation in HTTP Requests]] |

## 🟨 4. Resiliency · `08 – 10`

| # | Note |
| :-: | ---- |
| 08 | [[08 - Resiliency in API Calls]] |
| 09 | [[09 - Retry Policy]] |
| 10 | [[10 - Circuit Breaker Pattern]] |

## ⬛ Appendix

| # | Note |
| :-: | ---- |
| — | [[11 - Style Snippet]] *(optional CSS for this folder)* |
| — | [[HTTP Client]] *(original source material)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#http-client/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[11 - Style Snippet]] for the optional `http-client-notes.css` snippet that adds the blue/teal colour scheme, coloured callouts, zebra tables and a calmer code palette. Notes render perfectly **without** it.

> [!note] Translation policy
> The source material is almost entirely English; the only non-English fragments were mangled OCR of the slides (for example `evnc Task`, `Dr`, `ra)8`, `pS`). In these notes the code was **reconstructed** into compilable C#, and no non-English text remains anywhere in the folder.

> [!success] Verified samples
> Every C# block in this folder (typed and named clients, `IHttpClientFactory`, `PooledConnectionLifetime`, correlation handlers, **Refit**, Polly retry / circuit-breaker and Microsoft's `AddStandardResilienceHandler`) was **compiled on .NET 10** with `Microsoft.Extensions.Http`, `Microsoft.Extensions.Http.Resilience`, `Microsoft.Extensions.Http.Polly`, `Polly` and `Refit` — build passes with **0 errors**.

#http-client/index
