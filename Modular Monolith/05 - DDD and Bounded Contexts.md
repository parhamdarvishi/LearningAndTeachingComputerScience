# DDD and Bounded Contexts

Domain-Driven Design (DDD) provides concepts and techniques for understanding complex business domains and modeling them around business rules.

One important DDD concept is the **Bounded Context**.

## What is a Bounded Context?

A Bounded Context is an explicit boundary within which a particular domain model and its terminology have a consistent meaning.

The same word can represent different concepts in different contexts. A Bounded Context makes clear which model and rules apply in a given area.

## How does it relate to a module?

A Bounded Context and a software module are not exactly the same thing:

- **Bounded Context** is a domain-model boundary.
- **Module** is an implementation boundary in the software.

In a Modular Monolith, a Bounded Context often provides a strong starting point for defining a module. The mapping should still be validated against the system''s actual responsibilities and dependencies.

## Example: doctor appointment system

Possible contexts might include:

- Doctor Management: doctor profile and professional details.
- Appointment Management: availability, booking, confirmation, and cancellation.
- Payment Management: payment and refund rules.
- Notification Management: delivery of SMS and email notifications.

These are candidate boundaries, not a rule that every noun must become a separate context or module.

## A practical sequence

1. Understand business requirements and workflows.
2. Identify domain concepts, rules, and language.
3. Find areas with distinct models and responsibilities.
4. Define Bounded Contexts and their relationships.
5. Use these boundaries to design modules.
6. Review the boundaries as the domain becomes better understood.

DDD helps discover boundaries; it does not prescribe that every Bounded Context must become a separate deployable service.
