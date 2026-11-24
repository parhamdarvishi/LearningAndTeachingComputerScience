---
title: What is a Protocol
chapter: 14
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - protocols
created: 2026-11-14
---

> [!abstract] Chapter 14 — HTTP
> A protocol is an **agreed language**. This chapter defines the term before the different families are listed.

# 14 — What is a Protocol?

## Definition

> A protocol generally refers to a **set of rules or standards** that define how data or information is exchanged between systems, devices, or software. It ensures that communication happens in a **standardized, predictable way**, enabling different systems to work together efficiently.

## The mental model

> Think of a protocol as a **language** that two devices agree to use so they can understand each other and exchange information correctly.

```text
Device A                       Device B
   │   "HELLO" (rule 1)          │
   │ ──────────────────────────► │
   │   "HI" (rule 2)             │
   │ ◄────────────────────────── │
   │   [payload, rule 3]         │
   Both sides know the rules ────► both sides understand
```

## What a protocol usually defines

| Element | Question it answers |
| ------- | ------------------- |
| **Syntax** | What does a message look like? |
| **Semantics** | What does each field/command mean? |
| **Timing** | When may messages be sent, and in which order? |
| **Error handling** | What happens when something goes wrong? |

> [!tip] Why this matters for API design
> When you design a REST API you are designing a **contract** (see [[01 - What is an API]]), and a contract is a small protocol: rules for *what* to send, *in which shape*, and *in what order*.

---

**Prev:** [[13 - Which API Styles Use HTTP]] · **Next:** [[15 - Different Types of Protocols]]

#rest-api/protocols
