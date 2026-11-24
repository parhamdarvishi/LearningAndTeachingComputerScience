---
title: Final Group Project
chapter: 22
section: Operability and Security
tags:
  - system-design
  - project
  - presentation
created: 2026-11-15
---

> [!abstract] Chapter 21 — Operability and Security
> The last session is a **group project**: design a **Spotify / Netflix / Uber-like** system, present **design diagrams**, and defend the design in open **peer feedback and discussion**. This chapter keeps the brief, a checklist of what the panel will look for, and how to structure the presentation.

# 22 — Final Group Project

> [!example] The brief from the syllabus
> **Design a Spotify / Netflix / Uber-like system.**
>
> - Teams present **design diagrams**.
> - **Peer feedback & discussion.**

## Step 1 — choose and scope

| Track | Hardest part |
| ----- | ------------ |
| **Spotify-like** | streaming delivery + playlist metadata + offline sync |
| **Netflix-like** | global video delivery (CDN, encoding ladder), recommendation, DRM |
| **Uber-like** | geospatial matching in seconds, pricing, trip state machine |

> [!important] Scope beats ambition
> A **narrow** system with a clear, defended design scores higher than a broad one with hand-waving. Pick **one user journey** (play a song / start a trip / watch a title) and design it end-to-end.

## Step 2 — the deliverable checklist

- [ ] **Requirements** — functional list + non-functional targets **with numbers**.
- [ ] **Estimates** — requests/s, storage/day, bandwidth, connection counts.
- [ ] **HLD diagram** — clients, edge, services, stores, async paths.
- [ ] **Data model** — the main entities and the **partitioning key**.
- [ ] **API surface** — the 5–8 endpoints of the chosen journey.
- [ ] **The hot path** — the one request that must be fast, drawn step by step.
- [ ] **Scale story** — what breaks first, and the fix.
- [ ] **Failure story** — one dependency down: what degrades, what still works.
- [ ] **Trade-offs** — two decisions with their cost, written as *context → decision → consequences*.
- [ ] **Observability** — the 3 metrics and 1 alert you would ship first.

> [!tip] The five slides that matter
> 1. Requirements and numbers. 2. One architecture diagram. 3. The hot path. 4. The bottleneck and the fix. 5. Trade-offs and what we would do next.

## Step 3 — peer review questions

> [!question] What the audience should ask every team
> - What is your **read/write ratio**, and did it change the design?
> - Which store is the **system of record**, and which are derived?
> - What is your **evaluation**: what breaks at 10× current load?
> - What happens if the **cache** disappears? If the **queue** is down?
> - Where is the **money/state** operation, and is it **idempotent**?
> - Which requirement did you **deliberately not** meet, and why?

> [!warning] The three answers that lose marks
> “We will scale it later.” · “Kafka solves that.” · “It is consistent because it is in a database.” Each one skips the mechanism the exercise is testing.

> [!info] Next
> Back to the definitions, for a clean second pass → [[23 - What is System Design]].

> [!info] Next
> The definition, the BRD and the functional / non-functional split → [[23 - What is System Design]].

---

**Index:** [[00 - Index]] · **Prev:** [[21 - Requirements Engineering - The Ride-Hailing Scenario]] · **Next:** [[23 - What is System Design]]

#system-design/operability
