---
title: What approach should enterprises take
chapter: 6
section: Enterprise
tags:
  - generative-ai
  - enterprise
  - strategy
  - governance
  - adoption
created: 2026-12-18
---

> [!abstract] Chapter 6 — Enterprise
> The possibilities are **vast and exciting** — but a **foundational model such as GPT-4 does not make any difference by itself**. Generative AI has to be **implemented and connected to the enterprise's business lines and processes like any other external software**. This chapter is the strategy: **eleven considerations** that span **strategic, business and technical** dimensions.

# 6 — What approach should enterprises take

## The promise

> [!quote] Verbatim
> Generative AI can **offset the limitations of traditional data-driven AI systems** and offer an **extraordinary toolkit to build smarter applications and systems**; for enterprises, the possibilities are vast and exciting. Imagine designing systems that **self-optimize over time** or developing **AI assistants (Copilots)** that can draft emails and reports, generate code snippets, and so on, thereby improving productivity and **reducing time-to-market**.

> [!warning] Don't fall for the magic
> Many organizations may **fall for the excitement and fear of missing out (FOMO)** on generative AI, which appears to be magical. However, the truth is that **having a foundational model such as GPT-4 ... does not make any difference by itself**. These advanced AI systems must be **implemented and connected to the enterprise's business lines and processes** like any other external software.

> [!info] The good news
> **At a high level, there should be few changes from an overall approach**; enterprises are still advised to take a **thoughtful and strategic approach** when incorporating generative AI. The considerations below span **strategic → business → technical** dimensions.

## Table 1.4 — how generative AI differs from traditional AI

| Area | Traditional AI | Generative AI |
| ---- | -------------- | ------------- |
| **Creation versus prediction** | focuses on **prediction / classification** — identifying what something *is* or forecasting what will happen next from existing data | **creates new content and outputs** that did not exist in the original data |
| **Hosting and inference** | less complex, fewer compute resources — runs from **small edge devices to large cloud clusters** (cloud-to-edge flexibility is a huge advantage) | **large and complex**; for the most part available **only on large cloud compute nodes via an API** — world knowledge encoded in the foundational model is available to everyone, but there are other constraints |
| **Training method** | standard supervised training | **self-supervision and multitask learning** — longer and much more expensive because of the massive scale of data, model sizes and compute |
| **Training dataset** | typically **smaller datasets of labelled data** — e.g. a few thousand labelled images for classification | typically **large datasets of existing content** — e.g. millions of images for image generation |
| **Model complexity** | simpler | often **more complex** — it must learn the patterns and relationships in the data to generate new content *similar* to the existing content |
| **Adaptation approach** | **no adaptive techniques** other than labelling more data and going through a full ML loop (train → deploy → evaluate) | has **vast world knowledge**; when needed it is **tailored via adaptation** to specific needs, tasks or private proprietary knowledge — with several techniques |

> [!note] A note on open-source models
> There is a **growing set of smaller open-source models that can be run on-premises**, but today they are still more **experimental and nascent**. Many claim to be **AI Quality (AIQ)**, similar to OpenAI's models. Given the broad spectrum generative AI covers, an emerging set of **benchmarks** exists — such as Stanford's **HELM** (*Holistic Evaluation of Language Models*) and Hugging Face's **Open LLM Leaderboard** — covered later when talking about evaluations and benchmarks.

## The eleven key considerations

> [!quote] Verbatim — the list
> At a high level, there should be few changes from an overall approach; enterprises are still advised to take a **thoughtful and strategic approach** when incorporating generative AI. The following are a few key considerations — these span various dimensions that most enterprises need to consider, **from strategic to business to technical**.

| # | Consideration | Dimension | In one line |
| :-: | ------------- | --------- | ----------- |
| 1 | **Crawl, walk, and run** | Strategy | Start small; do not rush; do not expect results overnight |
| 2 | **Define clear objectives and the right use cases** | Business | Pick the use case that is most likely to deliver value |
| 3 | **Establish governance policies** | Governance | Sensitive / harmful data must be used responsibly |
| 4 | **Establish responsible AI and ethical governance** | Ethics | Separate policies for bias, misuse, hallucinations, automation |
| 5 | **Experiment and iterate** | Delivery | GenAI is **nondeterministic** — learn from outcomes |
| 6 | **Design for failure** | Engineering | Cloud APIs are complex and **high-latency** — retry, backoff, cache |
| 7 | **Expand existing architecture** | Architecture | GenAI endpoints are just **additional pieces** of the system |
| 8 | **Bring your data** | Data | Your **proprietary data and prompts** are the differentiator |
| 9 | **Manage cost** | Finance | Cost is measured in **tokens**, not API calls — it can get out of hand |
| 10 | **Complement traditional AI** | Strategy | Both technologies **support each other** — not mutually exclusive |
| 11 | **Open-source versus commercial models** | Legal | Validate the model, the licensing, and the legal / regulatory aspects |

> [!example] 1. Crawl, walk, and run
> **Crawl:** one pilot project with a narrow use case — evaluate, learn, adapt.
> **Walk:** connect it to a real business process and measure it.
> **Run:** scale to more teams and use cases.
> This is a **complex technology**; it takes time to develop and deploy effective generative AI applications. **Do not expect to see results overnight.**

> [!example] 2. Define clear objectives and the right use cases
> The **selected use case guides the choice of AI models, data preparation, and resource allocations**. Some generative AI applications are **more mature and have a proven record of success** (e.g. summarisation, drafting assistants), while others are **still in their early days**.

> [!example] 3. Establish governance policies
> Generative AI **can generate data, some of which may be sensitive or harmful**. Governance policies must address **data ownership, privacy, and security** — who owns the output, what may be sent to a model, and what must never leave the organization.

> [!example] 4. Establish responsible AI and ethical governance
> Establish a **separate** responsible AI and ethical set of policies that **reflect the company's values** and protect its **reputation and brand**. It must cover:
> - **bias** in AI outputs,
> - the potential **misuse of generated content**,
> - **hallucinations and incorrect details**,
> - the implications of **automating tasks that humans previously performed**.
> A robust **AI governance and ethics framework** helps manage these risks.

> [!example] 5. Experiment and iterate
> Unlike computer science, AI — particularly generative AI — is **nondeterministic**, and depending on the model parameters and settings the output can be **quite different**. Take an **iterative approach**: start with smaller projects, **learn from the outcomes**, and gradually scale up. This manages risk and gains practical experience.

> [!example] 6. Design for failure
> Most generative AI models today are **commercially available as cloud APIs**. As such they are complex and have **considerable latency** compared to traditional APIs. Adhere to **cloud best practices** and design for failure: **retry mechanics**, including **exponential backoff** policies, **caching**, **security**, etc.

> [!example] 7. Expand existing architecture
> These new generative AI endpoints are **just additional pieces of the overall system**. Most organizations will want to **keep their existing architecture guidance and practices** and **expand** them rather than starting from scratch. **New constructs — context windows, tokens, embeddings — need to be incorporated.**

> [!example] 8. Bring your data
> One of the main differentiators enterprises have is their **proprietary data and associated prompts**. Determining how to **utilize proprietary internal data** when using GenAI-powered applications is **crucial**. It must be **anchored in the use case at hand** — and if not managed properly it can **get complex quickly** (the subject of **RAG**, later).

> [!example] 9. Manage cost
> Generative AI is complex and **much more expensive**. The cost is typically measured **differently (such as in tokens) — not in API calls**. Much of this is new and different for enterprises, and **the costs can easily get out of hand**.

> [!example] 10. Complement traditional AI
> In most cases, generative AI will **help assist existing investment in traditional AI** that enterprises already have. **Both sets of technologies are not mutually exclusive but rather support each other.**

> [!example] 11. Open-source versus commercial models
> Some models are **commercially available** (such as Azure OpenAI's GPT models) and some are **open source** (such as Stable Diffusion). Depending on the use case, it is important to **validate which models to use, what the licensing allows, and what legal and regulatory aspects are already covered**.

> [!tip] The one-sentence takeaway
> **A model is not a strategy.** Start small, pick a clear use case, govern the data, measure the cost in tokens, and **expand** the architecture you already have.

## Where this leads

> [!info] Next
> The architectural view of the same story — **what changes in the architecture** → [[007-Architecture considerations]].

---

**Prev:** [[005-Entities extraction]] · **Index:** [[00 - Index]] · **Next:** [[007-Architecture considerations]]

#generative-ai/enterprise