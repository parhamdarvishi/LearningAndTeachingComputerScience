---
title: Types of Data
chapter: 46
section: Data
tags:
  - system-design
  - data
  - structured
created: 2026-11-15
---

> [!abstract] Chapter 45 — Data
> **Structured**, **semi-structured** and **unstructured** data differ in *format*, *storage*, *ease of processing* and *depth of insight*. The choice decides the store, the pipeline and the team that can work with it.

# 46 — Types of Data

## The three types

| | **Structured** | **Semi-structured** | **Unstructured** |
| --- | -------------- | ------------------- | ---------------- |
| **Format** | rows and columns, fixed schema | some structure: markers, keys, hierarchy | no fixed format |
| **Storage** | relational databases, spreadsheets | data lakes, NoSQL, cloud storage, XML/JSON files | data lakes, object storage, NoSQL |
| **Ease of processing** | easy to enter, search and analyse with traditional tools | must be cleaned first; may need advanced tools (AI, ML, NLP) | needs specialised parsers or lightweight processing |
| **Data types** | numbers, dates, strings | text, images, audio, video, emails, social posts | emails with headers, XML, JSON, CSV with irregular structure |
| **Volume** | generally smaller and manageable | typically large and continuously growing | medium to large, moderate complexity |
| **Examples** | CRM records, sales data, financial reports | customer reviews, videos, social media content | XML documents, JSON APIs, system logs |
| **Insight depth** | limited to available fields and formats | rich, but requires advanced processing | structured insight with some customisation |

```text
  STRUCTURED          SEMI-STRUCTURED           UNSTRUCTURED
  ┌────┬────┬────┐    {"id":1,                  free text, images,
  │ id │amt │date│     "tags":["a","b"],        audio, video, PDFs
  ├────┼────┼────┤     "items":[{...}]}
  │ 1  │ 200│ ...│    XML / JSON / logs           no schema
  └────┴────┴────┘
   SQL, exact          flexible schema /          ML, NLP, search
   aggregations        document stores            indexes
```

## Choosing a store

| Data | Store | Why |
| ---- | ----- | --- |
| Transactions, balances | relational (ACID) | correctness, joins |
| Documents with evolving shape | document DB | flexible schema |
| Logs, events | append-only log / search index | volume, time-ordered queries |
| Files, media | object storage (+ CDN) | cheap, large, immutable |
| Embeddings | vector database | similarity search |

> [!warning] “Unstructured” is not “unqueryable”
> Logs and JSON are unstructured only until someone defines an index. Decide **which questions** you must answer, then decide the format — not the other way around.

> [!info] Next
> The pipeline question: process in batches or streams → [[47 - Batch Processing vs Stream Processing]].

---

**Index:** [[00 - Index]] · **Prev:** [[45 - Reconciliation and the Reconciliation Loop]] · **Next:** [[47 - Batch Processing vs Stream Processing]]

#system-design/data
