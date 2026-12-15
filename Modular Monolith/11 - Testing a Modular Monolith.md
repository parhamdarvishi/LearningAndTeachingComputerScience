# Testing a Modular Monolith

A Modular Monolith can be tested at several levels.

## 1. Unit tests

Test domain rules and application logic in isolation.

Example: verify that a patient cannot reserve an unavailable appointment slot.

## 2. Integration tests

Test interactions with infrastructure such as EF Core, the database, and external services.

## 3. Module tests

Test a module through its public API or contracts. These tests help verify that the module behaves correctly for its consumers.

## 4. Architecture tests

Verify architectural rules, such as:

- Appointment Management must not reference Doctor Management''s Infrastructure project.
- A module''s internal implementation should not be publicly exposed.
- Dependencies should follow the intended direction.
- Modules should not access another module''s database context.

## Important

A single deployment can make some end-to-end testing and local development simpler than a distributed system, but it does not automatically make every test easy. Testability still depends on good design, clear boundaries, and manageable dependencies.
