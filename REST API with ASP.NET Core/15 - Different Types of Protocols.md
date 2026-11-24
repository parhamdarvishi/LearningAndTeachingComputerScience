---
title: Different Types of Protocols
chapter: 15
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - protocols
created: 2026-11-14
---

> [!abstract] Chapter 15 — HTTP
> Four families of protocols, classified **by context** rather than by technology.

# 15 — Different Types of Protocols

## 1. Networking Protocols

> Rules that govern communication over a network. They define how data is transmitted between devices, ensuring that the data reaches the right destination correctly.

| Protocol | Full name | Used for |
| -------- | --------- | -------- |
| **HTTP** | HyperText Transfer Protocol | Web browsing |
| **FTP** | File Transfer Protocol | Transferring files |
| **TCP/IP** | Transmission Control Protocol / Internet Protocol | The foundational protocol of the internet |

## 2. Communication Protocols

> Rules that allow devices or systems to exchange information in a structured way. Here protocols define the **format, timing and sequence** of the messages exchanged.

| Protocol | Used for |
| -------- | -------- |
| **Bluetooth** | Short-range wireless communication between devices |
| **Wi-Fi** | Wireless networking |

## 3. Security Protocols

> Designed to ensure **secure communication**, often encrypting the data being exchanged to prevent unauthorized access.

| Protocol | Full name | Used for |
| -------- | --------- | -------- |
| **SSL/TLS** | Secure Sockets Layer / Transport Layer Security | Securing communication on the internet |
| **IPSec** | Internet Protocol Security | Secure communication at the **network layer** |

## 4. Application Protocols

> Protocols used by **software applications** to communicate with one another.

| Protocol | Full name | Used for |
| -------- | --------- | -------- |
| **SMTP** | Simple Mail Transfer Protocol | Sending emails |
| **POP3** | Post Office Protocol 3 | Retrieving emails |

> [!note] Where does REST fit?
> REST is **not** in these lists on purpose — REST is an *architectural style*, not a protocol. It sits **on top of** HTTP, which is the networking/application protocol doing the actual transport (see [[07 - What is REST]]).

---

**Prev:** [[14 - What is a Protocol]] · **Next:** [[16 - URI, URL, and More]]

#rest-api/protocols
