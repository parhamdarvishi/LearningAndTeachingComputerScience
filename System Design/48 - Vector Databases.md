---
title: Vector Databases
chapter: 48
section: Data
tags:
  - system-design
  - vector-database
  - ai
created: 2026-11-15
---

> [!abstract] Chapter 47 — Data
> Traditional databases are excellent for **exact** lookups and relationships, but poor at **similarity in high-dimensional space**. A **vector database** is built for exactly that: fast nearest-neighbour search, high-dimensional indexing and scaling to billions of vectors.

# 48 — Vector Databases

> [!quote] Why a special database is needed
> Traditional databases (SQL / NoSQL) are great for **structured data** like text, numbers and relationships, but **searching for similarity in high-dimensional space** is slow and inefficient there.

## What a vector database optimises

> [!info] The three pillars
> - **Fast similarity search** — nearest-neighbour search over embeddings.
> - **High-dimensional indexing** — an index that still works with hundreds or thousands of dimensions.
> - **Scalability** — millions or billions of vectors.

## How it fits in a system

```text
  text / image ──► embedding model ──► vector [0.12, -0.98, …]  (e.g. 1536 dims)
                                          │
                                          ▼
                     vector database  ──► top-k nearest neighbours
                                          │
                     metadata filter ─────┘  (tenant, language, date)
```

| Distance metric | Meaning |
| --------------- | ------- |
| **Cosine** | angle between vectors — most common for text |
| **Dot product** | magnitude-aware similarity |
| **Euclidean (L2)** | straight-line distance |

| Index type | Trade-off |
| ---------- | --------- |
| **Flat (exact)** | perfect recall, linear scan |
| **IVF** | clusters, then search n closest clusters — fast, approximate |
| **HNSW** | graph-based, excellent recall/latency, memory-heavy |
| **PQ / quantization** | compressed vectors — less memory, less accuracy |

> [!warning] Vector search is *approximate* by default
> ANN indexes trade **recall** for speed. Always measure **recall@k** against a flat baseline before promising "search never misses". And a vector DB is **not** a replacement for your transactional store — it is a **secondary index**.

> [!tip] Design questions to ask
> - Are embeddings recomputed when the model changes? (Version them.)
> - How are deletions handled? (The index must forget.)
> - Is metadata filtering applied **before** the ANN search (cheaper) or after (simpler)?
> - Is tenant isolation enforced at query time?

> [!info] Next
> The other specialised store — for large binary objects → [[49 - Blob Storage]].

---

**Index:** [[00 - Index]] · **Prev:** [[47 - Batch Processing vs Stream Processing]] · **Next:** [[49 - Blob Storage]]

#system-design/data
