---
title: Composition and Aggregation
chapter: 10
section: The Four Pillars of OOP
tags:
  - csharp
  - oop
  - composition
  - aggregation
created: 2026-11-14
---

> [!abstract] Chapter 10 — The Four Pillars of OOP
> Two **has-a** relationships that look alike and behave differently: **composition** (part-of) and **aggregation** (uses).

# 10 — Composition and Aggregation

## Composition

> [!quote] By reference
> Composition is about **what an object is made of**. For example, a **Car** is composed of different parts: four **Wheel** objects, several **Seat** objects, and an **Engine**.

- It is a **part-of** relationship with **strong ownership**.
- The parts **cannot exist meaningfully without the whole**: destroy the car, and *its* wheels and engine go with it.
- The parts are created and destroyed by the whole.

```csharp
public class Car : IDisposable
{
    private readonly Wheel[] _wheels =                 // created by the car
    {
        new Wheel(), new Wheel(), new Wheel(), new Wheel()
    };
    private readonly Engine _engine = new();           // created by the car

    public void Start() => _engine.Ignite();
    public void Dispose() { /* dispose engine & wheels here */ }
}
```

## Aggregation

> [!warning] Careful — the source repeats the composition sentence
> The original text for **Aggregation** uses the same example (a car built from wheels, seats and an engine). In UML terms aggregation is the **weak** form: the object **has a** reference to parts that **exist independently** and can be shared.

- It is a **has-a** relationship with **weak ownership**.
- The parts **live outside** the whole and can survive it.
- The whole receives the parts; it does **not** create them.

```csharp
public class Hangar
{
    private readonly List<Airplane> _planes = new();

    // the airplane is passed in — the hangar does not own its lifetime
    public void Park(Airplane airplane) => _planes.Add(airplane);
    public void Release(Airplane airplane) => _planes.Remove(airplane);
}
```

## Composition vs Aggregation

| Question | **Composition** | **Aggregation** |
| -------- | --------------- | --------------- |
| Relationship | part-of (*is part of*) | has-a (*uses*) |
| Ownership | **strong** | **weak** |
| Who creates the child? | the parent | someone else |
| Child lifetime | bound to the parent | independent |
| Can the child be shared? | no | yes |
| UML line | filled diamond ◆ | hollow diamond ◇ |
| Example | `Order` → `OrderItem` | `OrderItem` → `Product` |

> [!tip] Favour composition over inheritance
> Prefer building behaviour by **combining objects** instead of deep inheritance trees. Composition is easier to change, test, and reason about — a common industry guideline (and it keeps you out of [[39 - SOLID Principles]] trouble).

> [!info] Related reading
> For the UML multiplicity beside these relationships see [[06 - Object Relationships]].

---

**Prev:** [[09 - Encapsulation]] · **Next:** [[11 - Inheritance and Polymorphism]]

#csharp/oop/composition
