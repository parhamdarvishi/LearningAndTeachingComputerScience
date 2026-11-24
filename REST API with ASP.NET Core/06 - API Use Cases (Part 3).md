---
title: API Use Cases (Part 3)
chapter: 6
section: Fundamentals
tags:
  - rest-api
  - aspnet-core
  - use-cases
  - websockets
  - mqtt
created: 2026-11-14
---

> [!abstract] Chapter 06 — Fundamentals
> Real-time, bidirectional and constrained-network protocols: **WebSockets** and **MQTT**.

# 06 — API Use Cases — Part 3

## 🟣 WebSockets

> A communication protocol providing **full-duplex** communication channels over a **single TCP connection**.

**Use it for:**

- Building **real-time, interactive** applications such as chat systems and live sports updates.
- Implementing **notifications** and **real-time feeds** in web applications.

## 🟣 MQTT (Message Queuing Telemetry Transport)

> A lightweight messaging protocol designed for **low-bandwidth, high-latency or unreliable** networks.

**Use it for:**

- **Internet of Things (IoT)** applications, where devices must communicate under bandwidth constraints.
- **Messaging in mobile applications** where network bandwidth is limited or variable.

## How the handshake differs

```text
WebSockets                        MQTT
──────────                        ────
TCP connect                       TCP/TLS connect
HTTP Upgrade: websocket    ──►    CONNECT packet (client id, credentials)
101 Switching Protocols           CONNACK (session present)
Bidirectional frames         ◄─►  PUBLISH / SUBSCRIBE on topics
```

> [!info] Why two protocols and not one?
> **WebSockets** assume a persistent browser connection with a reliable network. **MQTT** assumes fragile, metered links (sensors, SIM cards) — so it adds QoS levels, retained messages and last-will messages to survive disconnects.

---

**Prev:** [[05 - API Use Cases (Part 2)]] · **Next:** [[07 - What is REST]]

#rest-api/use-cases
