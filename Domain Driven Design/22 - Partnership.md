---
title: Partnership
chapter: 22
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - partnership
created: 2026-11-14
---

> [!abstract] Chapter 22 — Context Mapping
> Two teams, neither in charge: they **cooperate on the fly**, warn each other about API changes, and **neither dictates** the ubiquitous language.

# 22 — Partnership

## The definition

> [!quote] Partnership
> In this model, the integration between bounded contexts is done **on the fly**. If a team decides it needs to modify its API, it **informs the other teams**, and they make the necessary changes. No drama, no fuss. In this scenario, **no team dictates the ubiquitous language** that is used. They **cooperate** and find the most appropriate solution. Teams also work together to solve any integration conflict that might arise, **rapidly**.

## Key traits

| Trait | Meaning |
| ----- | ------- |
| **Peer-to-peer** | Neither side is upstream by decree — power is balanced |
| **Mutual adjustment** | Both sides are expected to change when needed |
| **Shared decision** | The ubiquitous language is negotiated, not imposed |
| **Fast conflict resolution** | Conflicts are resolved together, quickly |

```text
   ┌────────────────┐   ◄──►   ┌────────────────┐
   │ Context A      │  notify  │ Context B      │
   │ (peer)         │  change  │ (peer)         │
   └────────────────┘   ◄──►   └────────────────┘
        both sides change together
```

## When it works

> [!tip] Good fit
> - Two contexts are part of the **same product** and ship on the **same cadence**.
> - The two teams **trust** each other and talk daily.
> - A change that breaks one side genuinely needs a change on the other.

> [!warning] When it fails
> - **Different release cycles** — one team waits for the other, and the roadmaps drift.
> - **Different organisations** — "informing the other team" becomes a ticket in a backlog.
> - **More than two parties** — partnership does not scale to a group; nothing is negotiated any more, everything is assumed.

## Partnership vs the alternatives

| | Partnership | Shared Kernel | Conformist |
| --- | ----------- | ------------- | ---------- |
| Who changes | **Both** | **Both** (via shared code) | **Downstream only** |
| Coupling | Coordination | Code | Contract |
| Power | Balanced | Balanced | Upstream |
| Scale | 2 teams | 2 teams | Many consumers |

> [!info] Docs first
> Partnership works only while communication is cheap. The moment the teams stop talking, the pattern has silently become **Conformist** (one side just accepts whatever arrives) — see [[24 - Conformist]].

---

**Prev:** [[21 - Integration of Bounded Contexts]] · **Index:** [[00 - Index]] · **Next:** [[23 - Shared Kernel]]
