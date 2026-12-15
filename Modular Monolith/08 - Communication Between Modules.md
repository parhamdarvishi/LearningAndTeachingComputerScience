# Communication Between Modules

Modules need to collaborate, but communication should preserve their boundaries.

Two common approaches are synchronous contract calls and event-based communication.

## 1. Synchronous communication through contracts

Use a contract when a module needs an answer to continue its current operation.

Example: before creating a reservation, Appointment Management needs to know whether a doctor is active.

```text
Appointment Module
       |
       | GetDoctorStatus(doctorId)
       v
Doctor Module
       |
       | returns status
       v
Appointment Module
```

The caller receives a response and decides what to do next.

## 2. Event-based communication

Use an event when a module announces that something has happened and other interested modules may react.

Example:

1. Doctor Management changes a doctor''s specialty.
2. It publishes `DoctorSpecialtyChanged`.
3. Interested modules handle the event if they need to update their own data or perform another action.

```text
Doctor Module
      |
      | publishes
      v
DoctorSpecialtyChanged
      |
      +--------------------+
      |                    |
      v                    v
Appointment Module    Notification Module
```

In a Modular Monolith, events can be dispatched in-process. This does not require an external message broker such as RabbitMQ.

## Domain Events and Integration Events

- **Domain Event:** Represents something meaningful that happened within a module''s domain. It is commonly used inside that module.
- **Integration Event:** Communicates a fact across module boundaries so other modules can react.

The exact naming and implementation depend on the architecture. A domain event may be translated into an integration event before being published to other modules.

## Which approach should we choose?

| Situation | Suitable approach |
|---|---|
| Need an immediate answer | Synchronous contract/query |
| Need to announce that something happened | Event |
| Another module must react independently | Integration event |
| Need to coordinate a workflow with a clear response | Contract or an explicit application workflow |

Events are not always better. Choose based on the business requirement.

## In-process does not mean automatically reliable

An in-process event dispatcher is simpler than a distributed message broker, but it still needs clear decisions about handler failures, transaction boundaries, ordering, and whether handlers run synchronously or asynchronously.
