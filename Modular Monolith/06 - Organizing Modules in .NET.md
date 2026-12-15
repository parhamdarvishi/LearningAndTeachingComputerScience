# Organizing Modules in .NET

A Modular Monolith can be implemented in .NET using one ASP.NET Core host and multiple module projects or assemblies.

The exact project structure depends on the size of the application and the architectural style chosen inside each module.

## Example solution structure

```text
src/
  
├── WebHost/

│ └── WebHost.csproj

│

├── Modules/

│ ├── DoctorManagement/

│ │ ├── DoctorManagement.Domain/

│ │ ├── DoctorManagement.Application/

│ │ ├── DoctorManagement.Infrastructure/

│ │ └── DoctorManagement.Contracts/

│ │

│ ├── AppointmentManagement/

│ │ ├── AppointmentManagement.Domain/

│ │ ├── AppointmentManagement.Application/

│ │ ├── AppointmentManagement.Infrastructure/

│ │ └── AppointmentManagement.Contracts/

│ │

│ └── PaymentManagement/

│ ├── PaymentManagement.Domain/

│ ├── PaymentManagement.Application/

│ ├── PaymentManagement.Infrastructure/

│ └── PaymentManagement.Contracts/

│

└── BuildingBlocks/

```

This is an example, not a mandatory structure. A small module may not need a separate project for every layer.

## Responsibilities inside a module

- **Domain:** Entities, value objects, domain services, and business rules.
- **Application:** Use cases and application-level orchestration.
- **Infrastructure:** Database access and external technical integrations.
- **Contracts:** Public interfaces, request/response models, and integration-event contracts exposed to other modules.

A Presentation layer can also be organized per module, or the host can map endpoints using module-provided endpoint registration methods.

## Clean Architecture inside modules

Clean Architecture can be used inside each module to organize responsibilities and dependency direction.

This is separate from Modular Monolith:

- Modular Monolith defines boundaries between modules.
- Clean Architecture organizes responsibilities and dependencies inside a module.

## Project references

Project references should follow intentional dependency rules. For example, another module should not reference a module''s Infrastructure project just to access its database or repository.

See also:
- [[07 - Encapsulation and Dependencies]]
- [[10 - Registering Modules in ASP.NET Core]]
