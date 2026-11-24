---
title: Blob Storage
chapter: 49
section: Data
tags:
  - system-design
  - storage
  - blob
created: 2026-11-15
---

> [!abstract] Chapter 48 — Data
> **Blob storage** holds large, immutable binary objects — images, video, documents, backups, logs — keyed by name, not stored in rows. It is the cheapest, most scalable storage in the cloud, and the standard answer to "where do the files go?".

# 49 — Blob Storage

> [!info] Definition
> **Blob** = *binary large object*. Object storage keeps bytes plus metadata under a **key** inside a **container/bucket**, with no file-system hierarchy and no partial updates.

| | **Object (blob) storage** | **File storage** | **Block storage** | **Database** |
| --- | ------------------------- | ---------------- | ----------------- | ------------ |
| **Unit** | object + metadata | file in a tree | block | row / document |
| **Access** | HTTP API (GET/PUT) | SMB/NFS | attached disk | SQL / driver |
| **Update** | replace the whole object | in place | in place | in place |
| **Scale** | effectively unlimited | limited | size-bound | query-bound |
| **Cost** | lowest per GB | medium | highest | highest |
| **Best for** | media, backups, logs, exports | shared app files | databases, VMs | transactional data |

## The standard pattern

```text
   client ──1──► API: "I want to upload report.pdf"
                 API ──► presigned URL (5 min, single key)
   client ──2──► PUT https://storage/…/report.pdf   (direct to blob store)
                 API ──3──► stores only metadata: { key, size, content-type, owner }
   client ──4──► GET via CDN / signed URL to download
```

> [!important] Never stream large files through the API
> Proxying uploads through the application wastes CPU, memory and bandwidth and couples file size to app instances. **Presigned URLs** let the client talk to storage directly; the app only owns the **metadata and permissions**.

## Design rules

| Rule | Why |
| ---- | --- |
| **Content-addressed or hashed keys** | deduplication, immutable cache keys (`sha256/ab/cd/…`) |
| **Store metadata in the database** | owner, size, type, retention, virus-scan status |
| **Never make the bucket public** | one misconfiguration leaks everything |
| **Use signed, short-lived URLs** | per-request authorisation |
| **Set lifecycle policies** | move to cold storage, delete after N days |
| **Versioning + soft delete** | protects against overwrite and ransomware |
| **Serve through a CDN** | offload and global latency |
| **Encrypt at rest** | per-object or per-tenant keys |

> [!warning] Consistency and listing
> Object stores are strongly consistent for **reads after writes** in modern clouds, but **listing** objects is not a query engine. If you need "all reports for tenant X", store that in the database — do not list a prefix on every request.

> [!danger] The public bucket
> The most common data breach in cloud history is a **publicly readable bucket**. Enforce block-public-access at the account level, and scan configuration in CI.

> [!info] Next
> The front door that ties services and files together → [[50 - API Gateways]].

---

**Index:** [[00 - Index]] · **Prev:** [[48 - Vector Databases]] · **Next:** [[50 - API Gateways]]

#system-design/data
