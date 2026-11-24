---
title: How to Develop OOP Applications
chapter: 4
section: Object-Oriented Analysis
tags:
  - csharp
  - oop
  - analysis
created: 2026-11-14
---

> [!abstract] Chapter 04 — Object-Oriented Analysis
> **Finding the objects** before writing a single line of code: entities, identity, properties and relationships.

# 04 — How to Develop OOP Applications

## Two ways to find the entities

| Approach | How it works |
| -------- | ------------ |
| **1. Listen to the domain** | Identify the real-world concepts whose **names** you hear when the domain expert talks. People normally mention the nouns again and again — those nouns are your candidates. |
| **2. Brainstorm the story** | Tell the *story* of the project and collect every noun/verb that appears in it. |

## Worked example — extracting entities

> [!example] "We want to write an application for a restaurant, a school, a pharmacy, or an entry/exit system."
> Once the list of entities is out, the real work begins:

- **Every entity gets its own properties.** Each operating system has its own specific properties, so define the fields per entity — do not share one giant "Person" for everything.
  - `.NET` concepts apply: for example, do not make a `Name` property nullable when the domain says it is required.
- **Find something that makes the entity unique.** Look for an attribute that is unique among entities — like a **national ID** for people. That becomes the identity (key).
- **Model the relationships between entities.** Which entity *has* which? Which one *is a* kind of another?
- **Sometimes a process is itself an entity.** In an educational system, a **semester** is not a simple field; it is a concept with its own data and behaviour, so it deserves to be an entity. In analysis, a *process* that carries data can become an object in its own right.

> [!tip] Nouns → entities, verbs → methods
> A reliable heuristic: **nouns** become classes, **verbs** become methods, **adjectives** become properties, and *"is a" / "has a"* phrases become inheritance / composition.

## Defining appropriate members

The classic analysis sheet groups the members of each candidate entity:

| Entity | Members (data) | Behaviour |
| ------ | -------------- | --------- |
| **Customer** | Name, Email address, Home address, Work address | `Validate()`, `Retrieve()`, `Save()` |
| **Product** | Product name, Description, Current price | `Validate()`, `Retrieve()`, `Save()` |
| **Order** | Order date, Shipping address, Order items | `Validate()`, `Retrieve()`, `Save()` |
| **OrderItem** | Product, Quantity | `Validate()`, `Retrieve()`, `Save()` |

> [!warning] Watch the duplication
> Notice that `Validate()`, `Retrieve()` and `Save()` appear on **every** entity. That repetition is exactly what [[39 - SOLID Principles#Single Responsibility Principle|SRP]] and [[24 - Extension Methods|interfaces / generic repositories]] push you to factor out.

## Entity

> [!quote] Definition
> An **entity** is anything that exists **independently** inside an operating system **and carries value** — it has its own identity and can be referred to on its own.

From the entity we move to the class — see [[05 - Class and Object]].

---

**Prev:** [[03 - Software Design Principles]] · **Next:** [[05 - Class and Object]]

#csharp/oop/analysis
