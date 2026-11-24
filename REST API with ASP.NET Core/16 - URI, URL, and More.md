---
title: URI, URL, and More
chapter: 16
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - uri
  - url
created: 2026-11-14
---

> [!abstract] Chapter 16 — HTTP
> **URI** identifies, **URL** locates. Here is the anatomy and the nuance.

# 16 — URI, URL, and More

## Anatomy of a URI

```text
         authority               path        query      fragment
             │                    │            │           │
  https://api.example.com:443/v1/products?page=2#results
  └─┬──┘   └──────┬──────┘└┬┘ └────┬────┘└──┬───┘└───┬───┘
  scheme      host       port   segments  query    fragment
```

| Component | Meaning |
| --------- | ------- |
| **Scheme** | Which protocol/access method (`https`, `ftp`, `mailto`, …) |
| **Authority** | Host and optional port |
| **Path** | The resource path |
| **Query** | Key–value parameters (`?page=2`) |
| **Fragment** | Client-side anchor (`#results`), not sent to the server |

## Difference between URL and URI

> The difference between the two is subtle and little known to developers. A **URI defines a resource's identity**, while the **URL links a resource to a specific access method** defined by the **scheme**. In the "URI" subsection, the same example is always given using the `http` scheme value, which invokes HTTP. A URL allows invoking other protocols such as:

| Protocol | Scheme value |
| -------- | ------------ |
| File Transfer Protocol | `ftp` |
| Gopher protocol | `gopher` |
| Electronic mail protocol | `mailto` |
| Usenet protocol | `news` |
| NNTP | `nntp` |
| Telnet protocol | `telnet` |
| Wide Area Information Server protocol | `wais` |
| Host-specific file names protocol | `file` |
| Prospero Directory Service protocol | `prospero` |

> [!info] The formal relationship
> Every **URL is a URI**, but not every **URI is a URL**. A URN (`urn:isbn:...`) is a URI that is *not* a URL.

---

**Prev:** [[15 - Different Types of Protocols]] · **Next:** [[17 - Difference Between URI and URL]]

#rest-api/uri
