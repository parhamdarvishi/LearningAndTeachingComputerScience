---
title: Which API Styles Use HTTP
chapter: 13
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
  - protocols
created: 2026-11-14
---

> [!abstract] Chapter 13 — HTTP
> The protocol HTTP is used across several architectural styles
> (REST, GraphQL, Webhooks, …) — but **not identically** in all of them.

# 13 — Which API Styles Use HTTP?

## 🟠 SOAP

Yes — it normally uses **HTTP** (for example `POST` to send an XML message), but it is **not necessarily limited to HTTP**. It can also run over protocols such as **SMTP**.

## 🟠 GraphQL

Yes — it normally uses **HTTP** (especially the `POST` and `GET` methods). Exactly like REST, but the **request and response structure** is different.

## 🟠 gRPC

No — it does not use HTTP directly, it uses **HTTP/2**.

gRPC is built on HTTP/2 and takes advantage of features such as **multiplexing** and **streaming**. Instead of JSON, messages are sent in a more compact format called **Protocol Buffers**.

## 🟠 WebSocket

It **starts with HTTP**, but after the initial **handshake** the connection switches to a different protocol called **WebSocket**, which establishes a permanent, two-way, **full-duplex** connection.

## Summary

| Style | Uses HTTP? | Details |
| ----- | ---------- | ------- |
| **SOAP** | ✅ usually | Not restricted to it — SMTP is possible |
| **GraphQL** | ✅ usually | `POST`/`GET`; different payload shape |
| **gRPC** | ⚠️ via HTTP/2 | Binary Protocol Buffers, multiplexed streams |
| **WebSocket** | ⚠️ only to upgrade | Full-duplex after the handshake |
| **MQTT / AMQP** | ❌ | Own binary protocols over TCP |

---

**Prev:** [[12 - HTTP Transport Layer - TCP and TLS]] · **Next:** [[14 - What is a Protocol]]

#rest-api/http
