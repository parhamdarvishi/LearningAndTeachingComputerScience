---
title: Generic Subdomain
chapter: 10
section: The Domain
tags:
  - ddd
  - domain
  - generic-subdomain
created: 2026-11-14
---

> [!abstract] Chapter 10 — The Domain
> The parts every system needs and nobody wins with: **required, complex, and not a differentiator**. Buy them, adopt standards, do not invest your best people.

# 10 — Generic Subdomain

## Definition

> [!quote] Generic Subdomain
> These areas of the business are **required**, but they **do not offer differentiation** in the marketplace. In many cases generic subdomains can be satisfied with **off-the-shelf solutions** or by using **industry-standard practices / models** — for example billing systems or inventory management.

## Characteristics

> [!info] Features
> - **Essential for almost every system and business** — this part of the domain usually contains capabilities that most systems need.
> - **General need, not domain-specific** — they are used in most industries and businesses; they are *general-purpose functions*, not something specific to one domain.
> - **Similar implementation across systems** — the implementation is usually the same from system to system.

## Examples

| Generic subdomain | Where it appears |
| ----------------- | ---------------- |
| **Payment Processing** | Online stores, banks, subscription systems — everywhere money moves |
| **Authentication** | Login, two-factor authentication, identity providers |
| **Inventory Management** | Retail and manufacturing alike |
| Logging, auditing, notification, e-mail | Every system |

## Recognising a Generic subdomain

> [!quote] The pragmatic view
> Fixed routines that are **not your winning card** but you still need — logging, authentication, finance.
>
> Its **complexity is high**, and it is worth having **one** person write it once — for everyone.

> [!warning] The generic trap
> The danger of a Generic subdomain is not that it is hard — it is that it is **hard and boring at the same time**. Teams rebuild authentication from scratch, badly, on every project. Every hour spent there is an hour not spent on the Core Domain ([[09 - Core Subdomain]]).

> [!example] The Million Gold question
> For a site like *Million Gold*: is **the website itself** the main work of the business, or is it **how the goods are sourced, settled, purchased…**?
>
> If sourcing and settlement are what customers pay for, then that is the **Core**, and the storefront — payment, login, cart — is largely **Generic**.

## Handling strategy

| Strategy | When to use |
| -------- | ----------- |
| **Buy / SaaS** | Payment, authentication, e-mail, e-signature — almost always |
| **Adopt an industry standard model** | Inventory, accounting — the standard model is better than yours |
| **Build once, share across systems** | When no product exists and the logic is identical everywhere |
| **Wrap it behind an interface** | Always — so that replacing it later is a local change (see [[25 - Anti-Corruption Layer]]) |

> [!tip] Keep Generic out of the domain model
> A Generic subdomain usually belongs **outside** the core model, behind an interface or in a separate bounded context. If `PasswordHasher` appears inside your `Order` aggregate, Generic has leaked into Core.

> [!info] Complexity is not the criterion
> "It is complex" does **not** make a subdomain Core. "It is complex **and** it differentiates us" does. Generic subdomains are frequently the most complex code in the system and the least valuable.

---

**Prev:** [[09 - Core Subdomain]] · **Index:** [[00 - Index]] · **Next:** [[11 - Supporting Subdomain]]
