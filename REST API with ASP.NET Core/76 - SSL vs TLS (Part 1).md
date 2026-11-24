---
title: SSL vs TLS (Part 1)
chapter: 76
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - tls
  - ssl
created: 2026-11-14
---

> [!abstract] Chapter 76 — Security
> How a secure connection is established — steps **1 to 2** of the handshake.

# 76 — SSL vs TLS — Part 1

## The difference in one sentence

> **SSL** (Secure Sockets Layer) and **TLS** (Transport Layer Security) are **cryptographic protocols** designed to provide **secure communication over a network**. **TLS is the successor to SSL** and has addressed the **vulnerabilities** present in SSL.

To understand the differences, let's walk through the workflow of how data is sent using these protocols:

## 1) Initiating communication

> **SSL & TLS:** Before data can be sent, a connection must first be established. Both protocols work very similarly at this stage. The client and server establish a connection, usually on **port 443** for web traffic (the default port for HTTPS).

```text
Client                                Server
  │ ── TCP connect (port 443) ───────► │
  │ ◄──────── TCP ack ─────────────── │
```

## 2) ClientHello & ServerHello messages

> After establishing a connection, the client and server need to **agree on security settings**.

| Protocol | Client sends | Server responds |
| -------- | ------------ | --------------- |
| **SSL** | A list of supported **cipher suites** and other settings | Response selecting the **SSL version**, cipher suites and other settings |
| **TLS** | Along with supported cipher suites and other settings, the client can also send a **"key share"** for **Diffie-Hellman (DH)** or **Elliptic Curve Diffie-Hellman (ECDH)** (if supported) | Response selecting the **TLS version**, cipher suites and other settings |

> [!info] Why the key share matters
> In TLS 1.3 the client guesses the key-exchange group and sends its DH/ECDH public key immediately — this is what enables the **1-RTT** handshake. SSL had no such mechanism, so it required extra round-trips.

> [!warning] SSL is deprecated
> SSL 2.0 and 3.0 are broken (POODLE, DROWN). Never enable them; modern servers speak **TLS 1.2 and TLS 1.3** only.

---

**Prev:** [[73 - HTTPS, TLS and HSTS]] · **Next:** [[77 - SSL vs TLS (Part 2)]]

#rest-api/tls
