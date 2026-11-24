---
title: Requirements Engineering - The Ride-Hailing Scenario
chapter: 21
section: Requirements
tags:
  - system-design
  - requirements
  - case-study
created: 2026-11-15
---

> [!abstract] Chapter 21 — Requirements
> Before a single box is drawn, the requirements must be **functional** (what the system does) and **non-functional** (how well it does it). The material uses a **ride-hailing app** (an Uber-like, in-city taxi service) as the worked example — the same scenario referenced in the source as the teaching scenario.

# 21 — The Ride-Hailing Scenario

> [!info] About this scenario
> The original document contains a Persian teaching scenario for designing an **in-city ride-hailing** system. It is reproduced here **in English**, structured as the requirement brief a designer would receive.

## The scenario brief

| Actor | Description |
| ----- | ----------- |
| **Passenger** | requests a trip, pays, tracks the driver |
| **Driver** | receives trip offers, accepts, completes |
| **Support agent** | resolves disputes, refunds, complaints |

> [!example] Requirements as stated by the business
> - **Identity** — identity data is needed for **all roles** (driver, passenger, support) and must be **verified** through backend services.
> - **Payment** — payments may be **online, credit, wallet or cash** (post-payment).
> - **Trip** — the **trip type** must be specified, and the **price algorithm** must be defined, including a **price ladder** (surge steps).
> - **Support** — support must be available via **call or chat**.

## User & identity requirements

| Requirement | Detail |
| ----------- | ------ |
| Sign-up / login | phone + OTP, then email or national id |
| Verification | driver documents and passenger identity verified by a **backend service** |
| Roles | passenger, driver, support agent, operations admin |
| Sessions | device-bound, revocable |

## Trip requirements

- **Match** a passenger to a driver based on **time and proximity**.
- Support **trip type** (economy, comfort, pool, …).
- Deterministic **pricing**: base fare + distance + time + **surge ladder**.
- Live **driver location** on the map during the trip.
- Cancellation rules per side, with fees.

## Payment requirements

| Method | Timing |
| ------ | ------ |
| **Online** | before or at the end of the trip, via a PSP |
| **Credit** | account balance, settled later |
| **Wallet** | pre-paid balance |
| **Cash** | collected by the driver, recorded post-paid |

> [!warning] Money is a distributed-systems problem
> A payment must be **idempotent** (one trip ≠ two charges), must survive retries and must be **reconciled** nightly against the PSP statement — see [[45 - Reconciliation and the Reconciliation Loop]].

## Non-functional requirements

> [!important] The `-ilities` for this product
> - **Match latency** — a driver and passenger matched **within seconds** during peak hours.
> - **Availability** — the trip flow must be up even when the pricing/recommendation services are not.
> - **Consistency** — a trip can never be assigned twice (**strong** consistency on assignment).
> - **Scalability** — peak hour can be 10× the average; location updates are high-frequency.
> - **Security** — location and payment data are personal; least privilege per role.

> [!tip] Turning prose into numbers
> “Within seconds” → **p95 match < 5 s**. “High availability” → **99.95 %** on the trip flow. “Peak hour” → **10× average RPS for 90 minutes**. Every adjective in the brief becomes a number in the design.

> [!info] Next
> The second scenario — a full product brief → [[24 - Requirements Engineering - The Crypto Exchange Scenario]].

---

**Index:** [[00 - Index]] · **Prev:** [[20 - Cost vs Performance Trade-offs]] · **Next:** [[22 - Final Group Project]]

#system-design/requirements
