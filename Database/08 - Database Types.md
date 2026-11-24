---
title: Database Types
chapter: 8
section: Database Models and Scaling
tags:
  - database
  - nosql
  - relational
  - data-models
created: 2026-11-14
---

> [!abstract] Chapter 08 — Database types
> From **relational** (SQL, ACID, structured data) to the **NoSQL families** — **document, key-value, columnar, graph** — plus **in-memory** stores, and how **structured / semi-structured / unstructured** data compares across storage, processing, types, volume and insight depth.

# 08 — Database Types

## 1. Structured, semi-structured and unstructured data

| | **Structured** | **Unstructured** | **Semi-structured** |
| - | -------------- | ---------------- | ------------------- |
| **Format** | Rows & columns (relational format) | No fixed format (markers, hierarchy) | Self-describing (XML, JSON, CSV) |
| **Stored in** | Relational databases, spreadsheets | Data lakes, NoSQL databases, cloud storage | NoSQL databases, XML and JSON files |
| **Ease of processing** | Easy to enter, search and analyse with traditional tools | Needs cleaning first; may need advanced tools (**AI, ML, NLP**) | Requires specialised parsers or lightweight processing |
| **Data types** | Numbers, dates, strings | Text, images, audio, video, emails, social posts | Emails with headers, XML, JSON, CSV with irregular structure |
| **Volume** | Generally smaller and more manageable | Typically large volumes, continuously growing | Medium to large, moderate complexity |
| **Examples** | CRM records, sales data, financial reports | Emails, videos, customer reviews, social media content | XML documents, JSON APIs, system logs |
| **Insight depth** | Limited to the available fields and formats | Rich in insights, but requires advanced processing | Structured insight with some customisation |

## 2. The families of databases

> [!quote] Relational (SQL)
> Tabular data with a **structure**. Uses **SQL**, honours **ACID** properties, suits **structured data**, **complex queries** and **transactions**.
> **Examples:** MySQL, PostgreSQL, Oracle Database.

> [!quote] Document
> Stores data as **JSON-like documents**. **Flexible schema**, **scalable for big data**, optimised for **complex insertion and retrieval**, with a **high-level query language**.
> **Examples:** MongoDB, Couchbase.

> [!quote] Key-value
> Stores data as **key-value pairs** — **flexible, JSON-like storage for documents**. **Main memory** storage for **speed**, ideal for **real-time analytics** and **caching**. Suitable for **IoT** and **monitoring**.
> **Examples:** Redis, Apache Ignite.

> [!quote] Columnar
> **Wide tables** of **column families** — **time-stamped data** when used as a time-series store. **Scalable for big data**, optimised for **fast insertion and retrieval** over huge volumes.
> **Examples:** Cassandra, Couchbase.

> [!quote] Graph
> Stores data as **nodes and edges**, with properties on both. **Optimised for complex relationship queries** — suits social networks, recommendations and fraud detection. Uses **Cypher**, a high-level **declarative** query language.
> **Examples:** Neo4j, Amazon Neptune.

> [!info] Reading the table above
> The original material presented these families as a comparison table whose columns were flattened into plain text, so the labels (*type of data*, *examples*) drifted between rows. The blocks above keep each model with **the products that actually implement it** — MongoDB → documents, Redis → key-value, Neo4j → graph — which is the ground truth.

> [!tip] Choosing a model
> - **Money and invariants** → relational (ACID, joins).
> - **Shifting shape of the payload** → document.
> - **Extreme read speed, trivial lookups** → key-value / in-memory.
> - **Analytics over huge volumes** → columnar.
> - **Relationships are the data** → graph.

---

**Prev:** [[07 - Storage Engine Building Blocks]] · **Index:** [[00 - Index]] · **Next:** [[09 - Scaling Up and Out]]

#database/data-models
