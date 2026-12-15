# What is a Modular Monolith?

A **Modular Monolith** is an architectural style in which an application is built and deployed as a single unit, while its source code is organized into separate modules.

Each module represents a business capability and is responsible for its own rules and implementation details.

The key idea is:

> One deployable application, with explicit internal boundaries.

## Important characteristics

- The application usually runs in one process.
- Modules are built and deployed together.
- Each module has a clearly defined responsibility.
- Modules expose a small public API or set of contracts.
- Internal implementation details should remain hidden from other modules.
- Modules should avoid directly accessing one another''s data and internal classes.

## Example

In a doctor appointment system:

- **Doctor Management** manages doctor profiles and professional information.
- **Appointment Management** manages availability, reservations, and appointment status.
- **Payment Management** manages payments and refunds.
- **Notification Management** sends messages and notifications.

These modules belong to one application, but each has a distinct responsibility.

## What makes it modular?

Creating separate folders or projects does not automatically create a Modular Monolith. The architecture becomes modular when boundaries are enforced through dependency rules, public contracts, encapsulation, and data ownership.

## In .NET

A Modular Monolith can be implemented with ASP.NET Core using multiple projects or assemblies. The ASP.NET Core application acts as the host and composes the modules at startup.

See also:
- [[04 - Modules and Module Boundaries]]
- [[06 - Organizing Modules in .NET]]
- [[07 - Encapsulation and Dependencies]]
