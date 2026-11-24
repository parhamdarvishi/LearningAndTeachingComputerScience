---
title: Core Subdomain
chapter: 9
section: The Domain
tags:
  - ddd
  - domain
  - core-domain
created: 2026-11-14
---

> [!abstract] Chapter 09 — The Domain
> The **Core Domain** is the central focus of the business: the primary source of **competitive advantage**, the place where custom software pays off — and the place where you should spend your best people.

# 09 — Core Subdomain

## Definition

> [!quote] Core Domain / Core Subdomain
> This is the **central focus of the business** and represents the **primary source of competitive advantage**. It is where the most significant **business value** is concentrated and where investment in **custom software development** can yield the most benefit.

## The characteristics

The source lists them one by one — they are worth memorising, because they are the questions that reveal whether an area is truly Core:

| # | Characteristic | What it really means |
| :-: | -------------- | -------------------- |
| 1 | The **main line of business** and the **main source of revenue** — the thing that makes the difference | If this stops working, the company stops earning |
| 2 | Its most important feature is its **complexity** | If it were simple, it would not protect you from competitors |
| 3 | It is the organisation's **competitive advantage** | Customers choose you *because of it* |
| 4 | **Changes never stop** in this area | It is a moving target — the model must be easy to change |
| 5 | **A business is not always a technical matter** | Core-ness is a business decision, not an architectural taste |

> [!warning] Complexity is the point
> A business rule that is *hard to explain* is exactly where software earns its keep. If the rule were trivial, an off-the-shelf product would already exist and the area would be **Generic** ([[10 - Generic Subdomain]]).

## Three remarks from the source

> [!question] Can a business have several Core Domains?
> **Yes.** A single business may compete on two different fronts, and each of them is a Core Domain — but each one typically gets its **own Bounded Context** and its own team.

> [!question] Can a Core Domain be temporary?
> **Yes — a Short-Term Core Domain exists.** Something can be Core *for now*: a launch feature, a migration, a regulatory deadline, a strategic bet for a quarter. When the window closes it usually drops to Supporting or Generic — and the investment level should drop with it.

> [!question] Does a Core Domain have to be temporary?
> **No.** It *can* be temporary; it does not *have* to be. Long-lived Core Domains are the normal case in companies whose product *is* the differentiator.

## Identifying the Core

A short, practical checklist:

1. **Ask the CEO** — "what do our customers pay us for that nobody else does as well?" The answer is usually a name, and it is usually a subdomain.
2. **Follow the revenue** — not the number of tickets, the number of *euros*.
3. **Follow the change** — where does the business change its mind most often? That is where the model must be richest.
4. **Follow the talent** — where would you hire a specialist rather than a generalist?

> [!tip] The inversion test
> Ask: *"If a competitor copied exactly this part of our software, would we lose customers?"*
> **Yes** → Core. **No** → Generic or Supporting, and buying it is fine.

> [!warning] Core is not the same as "most code"
> The Core Domain is usually the **smallest** part of the codebase. Most lines of code are Generic and Supporting infrastructure. A codebase where 80 % of the model is Core usually means nothing was classified at all.

---

**Prev:** [[08 - Subdomains]] · **Index:** [[00 - Index]] · **Next:** [[10 - Generic Subdomain]]
