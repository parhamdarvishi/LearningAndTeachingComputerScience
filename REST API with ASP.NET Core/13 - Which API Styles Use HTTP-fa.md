---
title: کدام سبک‌های API از HTTP استفاده می‌کنند
lang: fa
dir: rtl
chapter: 13
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
  - protocols
created: 2026-12-19
---

> [!abstract] فصل ۱۳ — HTTP
> پروتکل HTTP در چند سبک معماری استفاده می‌شود
> (REST، GraphQL، Webhooks، …) — اما در همهٔ آن‌ها **یکسان** نیست.

# ۱۳ — کدام سبک‌های API از HTTP استفاده می‌کنند؟

## 🟠 SOAP

بله — معمولاً از **HTTP** استفاده می‌کند (مثلاً `POST` برای فرستادن یک پیام XML)، اما **لزوماً محدود به HTTP نیست**. می‌تواند روی پروتکل‌هایی مثل **SMTP** هم اجرا شود.

## 🟠 GraphQL

بله — معمولاً از **HTTP** استفاده می‌کند (به‌ویژه متدهای `POST` و `GET`). دقیقاً مثل REST، اما **ساختار request و response** متفاوت است.

## 🟠 gRPC

نه — مستقیماً از HTTP استفاده نمی‌کند، از **HTTP/2** استفاده می‌کند.

gRPC روی HTTP/2 بنا شده و از قابلیت‌هایی مثل **multiplexing** و **streaming** بهره می‌برد. به‌جای JSON، پیام‌ها در فرمت فشرده‌تری به نام **Protocol Buffers** فرستاده می‌شوند.

## 🟠 WebSocket

با **HTTP شروع می‌شود**، اما پس از **handshake** اولیه، اتصال به پروتکل دیگری به نام **WebSocket** سوئیچ می‌شود که یک اتصال دائمی، دوطرفه و **full-duplex** برقرار می‌کند.

## خلاصه

| سبک | از HTTP استفاده می‌کند؟ | جزئیات |
| ----- | ---------- | ------- |
| **SOAP** | ✅ معمولاً | محدود به آن نیست — SMTP ممکن است |
| **GraphQL** | ✅ معمولاً | `POST`/`GET`؛ شکل payload متفاوت |
| **gRPC** | ⚠️ از طریق HTTP/2 | Protocol Buffers باینری، streamهای multiplex‌شده |
| **WebSocket** | ⚠️ فقط برای upgrade | full-duplex پس از handshake |
| **MQTT / AMQP** | ❌ | پروتکل‌های باینری خودشان روی TCP |

---

**قبلی:** [[12 - HTTP Transport Layer - TCP and TLS]] · **بعدی:** [[14 - What is a Protocol]]

#rest-api/http
