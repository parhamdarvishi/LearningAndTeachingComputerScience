---
title: Architecture considerations
chapter: 7
section: Enterprise
tags:
  - generative-ai
  - enterprise
  - architecture
  - patterns
  - vendor
created: 2026-12-18
---

> [!abstract] Chapter 7 — Enterprise
> A developer seeing all the generative AI news might think *everything has changed*. **In reality, nothing has changed** — most of it is **things to add to existing architecture best practices and guidance, rather than throwing out anything**. This chapter lists the **architectural patterns** that must be accounted for at a high level: prompts, model adaptation, integration, design for failure, cost/ROI, open-source vs commercial, and the vendors.

# 7 — Architecture considerations

## The blunt truth

> [!quote] Verbatim
> Suppose you are an enterprise developer who is seeing all the news on generative AI and the various product announcements from major technology companies. In that case, you might think that **for AI, everything has changed**. Still, **in reality, nothing has changed**.
>
> From an enterprise perspective, there are **new aspects of generative AI** that one needs to consider — **most, if not all, of these would be things to add to existing architecture best practices and guidance, rather than throwing out anything**.

> [!tip] The mental model
> **GenAI is a set of new endpoints inside the system you already have.** Context windows, tokens and embeddings are **new constructs** — but the enterprise principles (security, retries, observability, cost control) **stay exactly the same**.

## The seven architectural patterns at a glance

> [!quote] Verbatim — the key ones
> We will cover the details later in the book, but **new architectural patterns must be accounted for at a high level**. We have already touched on many of these, but the key ones are:

| # | Pattern | What it is about |
| :-: | ------- | ---------------- |
| 1 | **Prompts** | assessing engineering and managing aspects around prompts — **including tokens and context windows** |
| 2 | **Model adaptation** | making the **output better for specific tasks** |
| 3 | **Integrating generative AI into existing line-of-business systems** | the new AI models alone **do not solve a business problem** |
| 4 | **Design for failure** | nothing new per se for mission-critical systems — **but many still take shortcuts** |
| 5 | **Cost and ROI** | the systems are **tremendously expensive** — plan and design it up front |
| 6 | **Open source (OSS) versus commercial models** | newer models every week; **different licensing structures** |
| 7 | **Vendor** | which provider to utilize and **depend on** |

> [!example] 1. Prompts — the new "configuration"
> A prompt is not a string literal — it is a **versioned, evaluated, reviewed artifact**. The two new constructs you must budget for are:
> - **tokens** — the unit you are billed in and the size your input+output may have,
> - the **context window** — the hard ceiling on how much fits in one call.
> See [[003-Deep Learning]] for the token/next-token view and [[005-Entities extraction]] for a prompt-as-a-contract example.

> [!example] 2. Model adaptation
> The **aim is to make the output better for specific tasks** — through prompt engineering, **RAG** (retrieval of your own data), or **fine-tuning** a model on your own examples. The decision of *which* adaptation technique is an architecture decision, not a prompt trick.

> [!example] 3. Integrating into line-of-business systems
> **These new AI models alone do not solve a business problem.** They must be **connected to the enterprise's business lines and processes** like any other external software — with authentication, authorization, data contracts, retry, audit and monitoring.

> [!example] 4. Design for failure
> This aspect is **nothing new per se when building mission-critical systems** — but **many still take shortcuts**. Model APIs are **high-latency and can rate-limit or fail**: use timeouts, **retries with exponential backoff**, caching, fallbacks and circuit breakers.

> [!example] 5. Cost and ROI
> These generative AI systems are **tremendously expensive because the underlying compute is very expensive as well**. The costs will **come down over time**, but they **must be consciously planned and designed up front**.
>
> For example, the cost of **GPT-3.5 Turbo** from OpenAI **came down by 90%**, and its **quality went up by 90%** compared to GPT-3 [5].

> [!example] 6. OSS versus commercial models
> **Each week, newer models power AI systems and are released.** Some are **commercial**, others are **OSS**, **with different licensing structures**. Policy and process for which model is allowed where belong in the architecture.

> [!example] 7. Vendor
> There are a **few vendors in production** that enterprises can use today, but **more are coming soon**. Enterprises need to **consider each as a vendor** and identify **which one they would want to utilize and depend on**.

## The vendor landscape

| Vendor | Positioning | Notes |
| ------ | ----------- | ----- |
| **OpenAI** | smaller companies and **startups** | the most mature vendor, direct API |
| **Azure OpenAI** | **enterprises** | OpenAI models inside Azure — enterprise controls |
| **Google Cloud** | enterprises | releasing its **generative AI suite** on Google Cloud |
| **Amazon** | enterprises | similar **announcements** |
| **Anthropic**, **Mistral** | well-funded startups | **announced similar products** |

> [!info] Two of the most mature today
> **Today, two of the most mature are OpenAI and Azure OpenAI.** The former targets **smaller companies and startups**, whereas the latter targets **enterprises**.

> [!warning] Vendor choice is an architecture decision
> Choosing a vendor locks in **latency, pricing model, data residency, rate limits and exit cost**. Treat the model API behind an **abstraction** so you can change vendor without rewriting the application — the same rule you already apply to any external dependency.

## How this ties back to the previous chapter

| From [[006-What approach should enterprises take]] | Architectural consequence |
| -------------------------------------------------- | ------------------------- |
| **Crawl, walk, run** | one integration path first, then scale |
| **Design for failure** | retry, exponential backoff, cache, circuit breaker |
| **Expand existing architecture** | add endpoints; add **tokens, context windows, embeddings** |
| **Manage cost** | budget **tokens**; measure cost per request and ROI |
| **Open-source versus commercial** | licensing policy per model |
| **Complement traditional AI** | the GenAI endpoint sits **beside** the existing ML system |

> [!tip] The one-sentence takeaway
> **Nothing has changed — except the constructs.** Keep the enterprise architecture, **add** prompts, model adaptation and the integration path, and treat the model API as **just another external, expensive, failure-prone dependency**.

---

**Prev:** [[006-What approach should enterprises take]] · **Index:** [[00 - Index]] · **Next:** [[00 - Index]]

#generative-ai/enterprise