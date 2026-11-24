---
title: Requirements Engineering - The Crypto Exchange Scenario
chapter: 24
section: Requirements
tags:
  - system-design
  - requirements
  - case-study
  - fintech
created: 2026-11-15
---

> [!abstract] Chapter 23 — Requirements
> The second teaching scenario in the material is a **crypto exchange**: a system available as a **mobile app and a website**, with **buy/sell** of a single cryptocurrency, prices coming from an **external provider**, **anonymous browsing** but **verified trading**, a **24/7** service, an **accounting/invoicing** service, a **support** service, and a **TV campaign three times a week** that creates predictable traffic spikes.

# 24 — The Crypto Exchange Scenario

## The brief

> [!example] Requirements as stated by the business
> - Please build a system available **both as a mobile application and through a website**.
> - Our **cryptocurrency data** is received from a **third-party provider** through a service; users can **buy and sell** a cryptocurrency through this service.
> - **Viewing the latest prices requires no identity verification**, but **all users must be verified to buy and sell**.
> - It is a **7 × 24** service.
> - **Security must be at the highest possible level.**
> - **System speed must be acceptable** — we run a **TV campaign three times a week**.
> - We need a **financial and accounting service** for **invoicing and tax**.
> - We need a **support** service for customer support.

## Derived requirements

| Area | Functional | Non-functional |
| ---- | ---------- | -------------- |
| **Access** | mobile app + web on the same API | responsive, consistent identity across channels |
| **Market data** | live prices from the provider | freshness in **seconds**, never stale prices at order time |
| **Trading** | buy / sell orders for one pair | strong consistency, idempotent orders, audit trail |
| **Identity (KYC)** | anonymous read, verified trade | verification gating every order, no PII leakage |
| **Money** | balance, ledger, invoice, tax | double-entry ledger, nightly **reconciliation** |
| **Support** | tickets, chat, order lookup | read models, no access to full card data |
| **Availability** | 24/7 operation | high availability; price display degrades gracefully |
| **Peak load** | TV campaigns 3×/week | pre-scale + queue + rate limit before the ad airs |

## The ordering rule that saves money

> [!danger] The stale-price bug
> If the UI shows the price from cache and the order is executed against the same cached value, a user trades on a price that no longer exists. **Read the price from the provider at order time**, or quote with an explicit **expiry** (a firm quote with a TTL) and accept the risk of the quote, not of the market.

## The components implied by the brief

```text
  mobile app ─┐                     ┌─ price service ──► external provider
              ├─► API gateway ─►───┤
  website  ───┘   (rate limit, auth)├─ trading service ─► order book / matching
                                    ├─ identity (KYC) service
                                    ├─ wallet & ledger (double entry)
                                    ├─ accounting / invoicing / tax
                                    └─ support (tickets, chat)
                                          │
                                    events ──► audit, notifications, reconciliation
```

> [!tip] What the question is really testing
> Not the matching engine — the **boundaries**: which reads are public, which actions need identity, which state must be authoritative, and what happens when the external price provider is down.

> [!info] Next
> Everything after requirements: HLD, LLD and the design workflow → [[25 - High-Level Design and Low-Level Design]].

---

**Index:** [[00 - Index]] · **Prev:** [[23 - What is System Design]] · **Next:** [[25 - High-Level Design and Low-Level Design]]

#system-design/requirements
