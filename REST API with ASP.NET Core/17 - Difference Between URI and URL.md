---
title: Difference Between URI and URL
chapter: 17
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - uri
  - url
created: 2026-11-14
---

> [!abstract] Chapter 17 — HTTP
> A visual, example-driven explanation of **identity (URI)** versus **location + access method (URL)**.

# 17 — Difference Between URI and URL

## URI — Uniform Resource Identifier

- Identifies the **identity of a resource**
- It only says *"who this resource is"* — it does **not** say *"how to access it"*
- Analogy: a person's **national ID number**
- Example:

```text
urn:isbn:0-486-27557-4
```

> This identifies a book, but does not say where to get it from.

## URL — Uniform Resource Locator

- Specifies the **location and the access method** of a resource
- It says *"where this resource is and with which protocol you access it"*
- Analogy: a **home address + means of transport** (car, bus, …)
- Example:

```text
http://example.com/book.pdf
```

> This says: *"go to this address over the HTTP protocol and fetch the file."*

## Comparison table

| Aspect | URI | URL |
| ------ | --- | --- |
| Stands for | Uniform Resource **Identifier** | Uniform Resource **Locator** |
| Answers | **Who / what** is the resource | **Where** it is and **how** to reach it |
| Requires a scheme/protocol | No | Yes |
| Example | `urn:isbn:0-486-27557-4` | `http://example.com/book.pdf` |
| Relationship | Superset | Subset of URI |

> [!tip] One-sentence summary
> **All URLs are URIs, but a URI that only names a resource (a URN) is not a URL.**

---

**Prev:** [[16 - URI, URL, and More]] · **Next:** [[18 - HTTP Status Code Classes]]

#rest-api/uri
