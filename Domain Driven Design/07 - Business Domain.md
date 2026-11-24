---
title: Business Domain
chapter: 7
section: The Domain
tags:
  - ddd
  - domain
  - business-domain
created: 2026-11-14
---

> [!abstract] Chapter 07 — The Domain
> The **specific area of work or expertise** in which a company operates — the container that subdomains live inside.

# 07 — Business Domain

## Definition

> [!quote] Business Domain
> A **specific area of work or expertise** within a business that **encapsulates the values and interests of the company**.

## Two properties worth remembering

> [!info] Property 1 — one business may act in several domains
> A business is not restricted to a single domain. A bank may be active in retail banking, investment banking and insurance at the same time; a retailer may be active in retail, logistics and media. Each of those is a **different area of expertise** with its own vocabulary.

> [!info] Property 2 — the domain changes over time
> There is always a **possibility of change** in the domain itself. The business does not stand still: regulations change, products change, competitors change, and the domain model must be allowed to change with them.

| Property | Consequence for the design |
| -------- | -------------------------- |
| Multiple domains per business | Do not force one model to serve all of them — that is how ambiguity appears |
| The domain evolves | Models must be **refactorable**; boundaries must be **explicit** rather than implied by the folder structure |

## Domain → Subdomain

A business domain is too large to model as a whole, so it is decomposed:

```text
Business Domain (e.g. an online store)
 ├── Subdomain: Catalog
 ├── Subdomain: Ordering
 ├── Subdomain: Payments
 └── Subdomain: Shipping
```

> [!tip] The decomposition test
> If two parts of the business need **different people, different vocabulary or different rules**, they are probably different subdomains — see the criteria in [[18 - Bounded Context Criteria]].

> [!warning] Domain is not the organisation chart
> Departments are a political structure; subdomains are a **modelling** structure. They often overlap, but a department can own two subdomains, and one subdomain can span two departments. See [[12 - Subdomain Distilling]].

---

**Prev:** [[06 - What is a Domain]] · **Index:** [[00 - Index]] · **Next:** [[08 - Subdomains]]
