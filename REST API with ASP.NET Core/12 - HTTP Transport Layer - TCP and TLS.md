---
title: HTTP Transport Layer - TCP and TLS
chapter: 12
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
  - tcp
  - tls
created: 2026-11-14
---

> [!abstract] Chapter 12 — HTTP
> HTTP is an **application-layer** protocol. This chapter explains what carries it: **TCP** and **TLS**.

# 12 — HTTP Transport Layer

## The key sentence

> **HTTP is an application layer protocol that is sent over TCP, or over a TLS-encrypted TCP connection**, though any reliable transport protocol could theoretically be used.

In other words: HTTP is an *application layer* protocol that is usually sent over **TCP**, or over **TCP encrypted with TLS** — although in theory any reliable transport protocol could be used.

> [!info] The OSI view
> ```text
> ┌───────────────────────────────┐
> │ Application layer  →  HTTP    │
> ├───────────────────────────────┤
> │ Security layer     →  TLS     │
> ├───────────────────────────────┤
> │ Transport layer    →  TCP     │
> ├───────────────────────────────┤
> │ Network layer      →  IP      │
> └───────────────────────────────┘
> ```

## TCP — Transmission Control Protocol

> A standard method for **sending data reliably** over the internet. It guarantees that data arrives **complete and in order**.

- Establishes a connection (three-way handshake)
- Numbers and re-assembles segments
- Re-transmits lost packets
- Applies flow and congestion control

## TLS-encrypted TCP

> The same TCP, but with a **TLS security layer** that encrypts the information so data cannot be stolen or modified. (Think of addresses that start with **`https`**.)

| | `http://` | `https://` |
| --- | --- | --- |
| Port | 80 | 443 |
| Encrypted | ❌ | ✅ |
| Tamper-proof | ❌ | ✅ |
| Server identity verified | ❌ | ✅ (certificate) |

> [!warning] HTTP/3 changes the transport, not the idea
> HTTP/3 runs over **QUIC** (built on UDP) instead of TCP, because QUIC re-implements reliability and ordering itself. The requirement for a **reliable, ordered transport** remains.

---

**Prev:** [[11 - An Overview of HTTP]] · **Next:** [[13 - Which API Styles Use HTTP]]

#rest-api/http
