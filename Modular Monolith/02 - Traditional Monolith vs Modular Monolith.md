# Traditional Monolith vs Modular Monolith

Both architectures are generally deployed as one application. Their main difference is how the code and dependencies are organized.

| Aspect | Traditional Monolith | Modular Monolith |
|---|---|---|
| Deployment | One unit | One unit |
| Internal structure | May become organized around technical layers or shared code | Organized into explicit modules |
| Boundaries | Often implicit or weak | Deliberate and enforced |
| Dependencies | Can become tightly coupled | Should follow explicit rules |
| Data access | Often shared across features | Data ownership is assigned to modules |
| Change impact | Changes can spread across the codebase | Boundaries aim to limit change impact |

## Traditional monolith

A traditional monolith can begin as a simple application. As features grow, business logic may become scattered across shared services, repositories, and database tables.

Without clear boundaries, one feature may depend on the internal implementation of another feature.

## Modular Monolith

A Modular Monolith keeps the single deployment model but introduces explicit boundaries. Each module owns a specific business capability and exposes only the functionality other modules need.

## Important distinction

A traditional monolith is not necessarily badly designed, and a Modular Monolith is not automatically well-designed. Modularity depends on the quality and enforcement of the boundaries, not on the name or folder structure.
