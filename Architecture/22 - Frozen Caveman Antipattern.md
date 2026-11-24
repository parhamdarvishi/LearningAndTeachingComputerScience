---
title: Frozen Caveman Antipattern
chapter: 22
section: History and Evolution
tags:
  - architecture
  - antipattern
  - frozen-caveman
created: 2026-11-15
---

> [!abstract] Chapter 22 — History and Evolution
> The **frozen caveman** anti-pattern describes someone who keeps doing the work **the way it was done in the past** and never updates. In software architecture it means the architecture you produce today is the architecture of **ten years ago** — which is why modern architects and engineers must stay close to each other.

# 22 — Frozen Caveman Antipattern

## The anti-pattern

> [!warning] Definition
> The **frozen caveman** anti-pattern says: a person comes and wants to do the work **on the basis of how it was done in the past**. What they do **looks like the past**.
>
> This also applies to software architects: if a person **does not update themselves**, then the architecture they produce is the architecture of **the past**.

```text
   Frozen caveman                        Current architect
   ─────────────                         ─────────────────
   "We always built it this way"         "These characteristics, these options,
   "One server, one database"             these trade-offs — here is the why."
        ▲                                      ▲
        └── no new input ──────────────────────┘
```

## Symptoms

| Symptom | What it really means |
| ------- | -------------------- |
| Every problem gets the same solution | The toolkit never grew |
| New styles rejected without a trade-off analysis | The architect stopped learning |
| *"We did it like this in 2010"* used as an argument | Authority replaced reasoning |
| Teams route around the architect | The architecture became a blocker |

## The antidote

> [!quote] From the source
> At present, architects and engineers are **very close to each other** — the gap that allowed a frozen caveman to survive has closed.

- Keep **technical breadth** current → [[04 - Technical Breadth vs Technical Depth]]
- Re-evaluate decisions instead of defending them → [[24 - Architecture Decisions Revisited]]
- Judge every style by its **trade-offs**, not by familiarity → [[16 - Laws of Software Architecture]]

> [!tip] A simple test
> Ask the architect: *"which thing you recommended five years ago would you **not** recommend today, and why?"* A frozen caveman has no answer.

> [!info] Next
> Back to the `-ilities`, this time as a checklist → [[23 - Architecture Characteristics Revisited]].

---

**Prev:** [[21 - Clean Architecture]] · **Index:** [[00 - Index]] · **Next:** [[23 - Architecture Characteristics Revisited]]

#architecture/history
