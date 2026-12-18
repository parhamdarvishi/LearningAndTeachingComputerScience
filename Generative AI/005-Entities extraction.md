---
title: Entities extraction
chapter: 5
section: Use Cases
tags:
  - generative-ai
  - entities
  - ner
  - llm
  - extraction
created: 2026-12-18
---

> [!abstract] Chapter 5 — Use Cases
> **Entity extraction** means pulling the **pieces of information you care about** out of free text — names, dates, amounts, products, locations. The classic way was a **named entity recognition (NER)** model that had to be **trained on labelled data**. With an **LLM** you can do it **without any training** — and usually more accurately. This chapter is the textbook example of *traditional AI being more rigid and less flexible than generative AI*.

# 5 — Entities extraction

## The definition

> [!quote] Verbatim
> We can use generative AI, specifically a **large language model (LLM)**, to extract **entities** from text. **Entities are pieces of information that are of interest to us.** In the past, we would need to use a **named entity recognition (NER) model** for entity extraction; furthermore, that model would need to have seen the data and be trained as part of its dataset. With LLM models, we can do this **without any training**, and they are **more accurate**.

## What an entity looks like

> [!example] One sentence, many entities
> *“On **March 3, 2026**, **Sara Ahmadi** paid **$1,250** to **Acme Corp** in **Berlin** using her **Visa** card.”*

| Entity | Type |
| ------ | ---- |
| March 3, 2026 | **DATE** |
| Sara Ahmadi | **PERSON** |
| $1,250 | **MONEY / AMOUNT** |
| Acme Corp | **ORGANIZATION** |
| Berlin | **LOCATION** |
| Visa | **PRODUCT / PAYMENT METHOD** |

## NER model vs LLM extraction

| | Classic **NER model** | **LLM extraction** |
| --- | -------------------- | ------------------- |
| Training needed | ✅ **yes** — labelled dataset, retrain per domain | ❌ **no** — zero-shot |
| Label set | fixed — `PERSON`, `ORG`, `DATE`… | **any label you name** in the prompt |
| New entity type ("add `invoice_number`") | retrain + re-label | edit one sentence in the prompt |
| Domain | one domain per model | any domain, same model |
| Setup | pipeline + model + training data | **one prompt** |
| Accuracy | good on its fixed set | often **higher**, and better on messy text |
| Cost | cheap per call | a little more per call — but no training cost |

> [!quote] Verbatim — why the shift matters
> While **traditional NER methods are effective**, they often require **manual effort and domain-specific customization**. **LLMs have significantly reduced this burden**, offering a **more efficient and often more accurate approach to NER across various domains**. A key reason is the **Transformer architecture** — this is a great example of **traditional AI being more rigid and less flexible than generative AI**.

## The prompt — no training data, no pipeline

> [!example] Extraction in one prompt
> ```text
> You are an information extraction engine.
> Read the text and return ONLY a JSON array of objects
> with the keys "type", "value" and "confidence".
>
> Types to extract: PERSON, ORGANIZATION, DATE, MONEY,
> LOCATION, INVOICE_NUMBER — any other type: "OTHER".
>
> Text:
> "On March 3, 2026, Sara Ahmadi paid $1,250 to Acme Corp
>  in Berlin using invoice #INV-2041."
> ```
>
> ```json
> [
>   { "type": "DATE",           "value": "March 3, 2026", "confidence": 0.99 },
>   { "type": "PERSON",         "value": "Sara Ahmadi",   "confidence": 0.97 },
>   { "type": "MONEY",          "value": "$1,250",        "confidence": 0.98 },
>   { "type": "ORGANIZATION",   "value": "Acme Corp",     "confidence": 0.96 },
>   { "type": "LOCATION",       "value": "Berlin",        "confidence": 0.99 },
>   { "type": "INVOICE_NUMBER", "value": "INV-2041",      "confidence": 0.95 }
> ]
> ```

> [!tip] A type the classic model never had
> `INVOICE_NUMBER` is not in any standard NER label set. With a classic NER model you would **collect hundreds of labelled examples and retrain**. With an LLM it is **one word in the prompt**. That is the flexibility difference in one line.

## When to use which

| Situation | Prefer |
| --------- | ------ |
| Millions of documents per day, fixed label set | **classic NER** (cheap, fast) |
| Ad-hoc, new or many entity types | **LLM** (prompt-level change) |
| Unstructured / noisy / multi-language text | **LLM** (understands context) |
| Strict schema + JSON output | **LLM** with a JSON schema |
| Fully offline / tiny model | **NER** or a small fine-tuned model |

> [!warning] An LLM is not automatically "better"
> It is **flexible**, not infallible: it can **miss** an entity, **invent** one (*hallucinate*), or return slightly different JSON shapes on different calls. For production, always **validate the output** (schema + rules), and use **low temperature** for deterministic extraction. On a fixed, high-volume task, a small fine-tuned model can still win on cost and speed.

> [!info] Why this works at all
> The **Transformer architecture** (covered in the next chapters) lets the model attend to the **whole sentence at once** — it knows «Sara Ahmadi» is a *person* because of *paid*, *Berlin* is a *place* because of *in*, and `#INV-2041` is an *invoice number* because of *invoice*. That contextual understanding is what an old-school fixed-label NER model never had.

## Recap of the folder so far

| Chapter | Idea | One line |
| ------- | ---- | -------- |
| 1 | [[001-Generative AI]] | generates something **new**, not a label |
| 2 | [[002-Machine Learning]] | **learns rules** from data |
| 3 | [[003-Deep Learning]] | learns **representations** with layered neural nets |
| 4 | [[004-AI Model]] | a **trained, frozen** structure used for a task |
| 5 | 005 — Entities extraction | **zero-shot extraction** is the flexibility proof |

---

**Prev:** [[004-AI Model]] · **Index:** [[00 - Index]] · **Next:** [[00 - Index]]

#generative-ai/use-cases