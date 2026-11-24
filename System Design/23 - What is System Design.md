---
title: What is System Design
chapter: 23
section: Requirements
tags:
  - system-design
  - requirements
  - brd
created: 2026-11-15
---

> [!abstract] Chapter 22 — Requirements
> This chapter collects the requirement vocabulary of the material: the definition of **system design**, the **Business Requirement Document (BRD)** and how it differs from a **problem statement**, plus the **functional** vs. **non-functional** split with concrete examples.

# 23 — What is System Design

> [!quote] Definition
> **System Design** is the process of defining the **structure**, **components**, **interfaces**, and **data flow** of a software system to meet specific requirements. It is essentially the **blueprint** of how the system will work **before** actual implementation.

## Business Requirement Document (BRD)

> [!info] Definition
> A **Business Requirement Document (BRD)** is a **formal document that states the business needs of a project clearly, structurally and in a way all stakeholders can agree on**.
>
> - It answers the essential question: **“What exactly does the business want — and why?”**
> - It focuses on **business needs**, **not** on the technical details of the implementation.
> - Its audience is managers, business analysts, the client, stakeholders and the delivery teams.
> - It is the primary reference for **scope**, design, development and testing.

## BRD vs. problem statement

| | **BRD** | **Problem statement** |
| --- | ------- | --------------------- |
| **States** | the agreed **need and scope** | the **pain and its evidence** |
| **Written for** | stakeholders and delivery | engineering and product |
| **Answers** | *what and why* | *what hurts and where* |
| **Feeds** | design, estimation, acceptance | framing, root-cause work |
| **Comes** | after the problem is understood | before the BRD |

## Functional requirements

> [!quote] Definition
> They define **what** the system should do — the specific behaviours, features and functions.

- User login and authentication
- Process payment transactions
- Generate reports
- Send email notifications
- Search and filter data
- CRUD operations (Create, Read, Update, Delete)

## Non-functional requirements

> [!quote] Definition
> They define **how** the system should perform — the quality attributes and constraints.

| Attribute | Example target |
| --------- | -------------- |
| **Performance** | response time under 2 seconds, handle 1 000 concurrent users |
| **Security** | data encryption, role-based access control |
| **Scalability** | support growth to 100,000 users |
| **Reliability** | 99.9 % uptime |
| **Usability** | intuitive interface, accessible to users with disabilities |
| **Maintainability** | modular code, comprehensive documentation |
| **Compatibility** | works on Chrome, Firefox, Safari |

> [!warning] Numbers without a unit are wishes
> “Under 2 seconds” for which call? at which percentile? under which load? A non-functional requirement is only usable when it names the **metric**, the **target** and the **load**.

> [!info] Next
> The requirements of a real, complete product brief → [[24 - Requirements Engineering - The Crypto Exchange Scenario]].

---

**Index:** [[00 - Index]] · **Prev:** [[22 - Final Group Project]] · **Next:** [[24 - Requirements Engineering - The Crypto Exchange Scenario]]

#system-design/requirements
