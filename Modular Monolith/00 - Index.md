---
tags:
  - architecture
  - modular-monolith
---

# Modular Monolith

A **Modular Monolith** is an application that is deployed as one unit but is internally divided into modules with clear responsibilities and boundaries.

## Notes

- [[01 - What is a Modular Monolith]]
- [[02 - Traditional Monolith vs Modular Monolith]]
- [[03 - Modular Monolith vs Microservices]]
- [[04 - Modules and Module Boundaries]]
- [[05 - DDD and Bounded Contexts]]
- [[06 - Organizing Modules in .NET]]
- [[07 - Encapsulation and Dependencies]]
- [[08 - Communication Between Modules]]
- [[09 - Data Ownership and EF Core]]
- [[10 - Registering Modules in ASP.NET Core]]
- [[11 - Testing a Modular Monolith]]
- [[12 - Advantages and Trade-offs]]
- [[13 - When to Choose a Modular Monolith]]

## Learning path

1. Understand the architecture and how it differs from a traditional monolith.
2. Identify business capabilities and module boundaries.
3. Use DDD concepts, especially Bounded Contexts, to inform the boundaries.
4. Organize each module and enforce encapsulation.
5. Choose suitable communication and data-ownership strategies.
6. Register and test the modules in the ASP.NET Core host.

## Example system

A doctor appointment system may contain modules such as Doctor Management, Appointment Management, Payment Management, and Notification Management. These are illustrative boundaries; the final design should follow the actual business rules and domain model.
