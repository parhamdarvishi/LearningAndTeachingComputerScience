# When to Choose a Modular Monolith

A Modular Monolith is worth considering when an application has multiple business capabilities that need clear boundaries, but does not yet need independently deployed services.

## It may be a good fit when

- The domain has several distinct business areas.
- The team wants to organize code around business capabilities.
- A single deployment is acceptable.
- In-process communication is sufficient.
- The operational cost of Microservices is not justified.
- The team wants to preserve the option of extracting a module later.

## It may not be necessary when

- The application is very small and has few business rules.
- A simple, well-structured monolith is sufficient.
- There is no meaningful need for module boundaries.
- Independent deployment and scaling are essential requirements.

## Decision reminder

Choose architecture based on business and operational requirements, not trends. A Modular Monolith can be a practical starting point, but it should not be treated as an automatic stepping stone to Microservices.

