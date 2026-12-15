# Modules and Module Boundaries

A **module** is a cohesive part of an application that owns a specific business capability and hides its internal implementation.

A good module boundary groups related behavior and keeps unrelated responsibilities separate.

## Characteristics of a good module

- **High Cohesion:** Related business rules and behavior live together.
- **Low Coupling:** The module depends as little as possible on other modules.
- **Encapsulation:** Internal classes and data are hidden.
- **Clear Responsibility:** The module has a well-understood purpose.
- **Explicit Public API:** Other modules use a small set of public contracts.

## Example: appointment system

Possible modules include:

- Doctor Management
- Appointment Management
- Payment Management
- Notification Management

For example, Appointment Management owns reservation rules and appointment status. It should not become the owner of doctor profiles or payment transactions.

## Avoid splitting by technical type alone

A structure such as `Controllers`, `Services`, and `Repositories` across the entire solution may organize code technically, but it does not necessarily create business modules.

Prefer boundaries that reflect business capabilities. Technical layers can exist inside each module.

## Module boundary is not just a folder

Separate folders are organizational. Separate projects/assemblies, restricted visibility (`internal`), controlled project references, and architecture tests can help enforce the boundary.

See also:
- [[05 - DDD and Bounded Contexts]]
- [[07 - Encapsulation and Dependencies]]
