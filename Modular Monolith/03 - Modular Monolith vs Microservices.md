# Modular Monolith vs Microservices

A Modular Monolith and Microservices both aim to separate business responsibilities. They differ mainly in their deployment and runtime boundaries.

| Aspect | Modular Monolith | Microservices |
|---|---|---|
| Deployment | One application | Services are deployed independently |
| Runtime | Usually one process | Multiple processes |
| Communication | In-process calls, contracts, or in-process events | Network calls and messaging |
| Data | Can use one physical database with module-level ownership and isolation | Each service should own its data |
| Scaling | Scale the application as a whole | Services can be scaled independently |
| Operations | Usually simpler | Requires distributed-system operations |
| Failure boundaries | A process-level failure can affect the whole application | Services can fail independently, although failures can still propagate |

## Why choose a Modular Monolith?

It can provide clear internal boundaries without immediately introducing network communication, service discovery, distributed tracing, deployment pipelines for many services, and other operational concerns.

## Can a Modular Monolith become Microservices?

Potentially, yes. Well-defined module boundaries can make future extraction easier. However, extraction is not automatic. It may require changes to communication, data ownership, transactions, deployment, reliability, and observability.

## Key point

Do not choose Microservices only because an application has many features. Independent deployment, scaling, team ownership, and operational needs should justify the additional complexity.
