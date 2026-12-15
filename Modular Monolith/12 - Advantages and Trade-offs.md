# Advantages and Trade-offs

A Modular Monolith aims to balance internal modularity with the simplicity of a single deployable application.

## Advantages

- **Simpler Operations:** Usually requires fewer distributed-system components than Microservices.
- **Simple Deployment:** The application is deployed as one unit.
- **In-process Communication:** Modules can collaborate without network calls.
- **Clearer Code Ownership:** Business capabilities can be organized into modules.
- **Improved Maintainability:** Enforced boundaries can reduce unintended coupling.
- **Consistent Technology Stack:** Modules can share the same runtime and core platform.

## Trade-offs

- **Shared Deployment:** A change to one module generally requires deploying the application.
- **Shared Runtime:** Modules cannot be independently scaled as separate processes.
- **Failure Scope:** A process-level failure can affect the whole application.
- **Boundary Discipline:** Teams must actively prevent forbidden dependencies.
- **Shared Resources:** Modules may compete for the same process resources and database infrastructure.

## Key point

Modular Monolith is not a free improvement over every monolith. It introduces boundaries that need design and maintenance. Its value comes from making those boundaries useful and enforceable.
