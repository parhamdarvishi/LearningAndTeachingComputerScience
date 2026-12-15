# Encapsulation and Dependencies

**Encapsulation** means hiding a module''s internal implementation and exposing only what other parts of the application need.

A module should own its internal domain model, application logic, persistence implementation, and data access.

## What should other modules avoid accessing?

Other modules should not directly depend on:

- Internal entities and value objects
- Internal repositories
- Another module''s `DbContext`
- Infrastructure implementations
- Internal application handlers or services

Instead, they should use the module''s public contracts.

## Example: Appointment needs doctor information

Avoid directly querying the Doctor module''s DbContext:

```csharp
// Avoid: Appointment reaches into Doctor''s persistence details.
var doctor = await doctorDbContext.Doctors
    .FirstOrDefaultAsync(x => x.Id == doctorId);
```

Expose a public contract instead:

```csharp
public interface IDoctorQueries
{
    Task<DoctorInfoDto?> GetDoctorAsync(
        Guid doctorId,
        CancellationToken cancellationToken);
}

public sealed record DoctorInfoDto(
    Guid Id,
    string FullName,
    string Specialty,
    bool IsActive);
```

The implementation of `IDoctorQueries` belongs to Doctor Management. Appointment Management depends on the contract, not on the Doctor module''s internal implementation.

## Enforcing boundaries in C#

Useful techniques include:

- Use `internal` for implementation details that should not be visible outside an assembly.
- Keep public types limited to the module''s intended API.
- Avoid project references to another module''s Infrastructure or Domain internals.
- Add architecture tests to detect forbidden dependencies.

## Important

A public contract should expose only what consumers need. Do not expose an entire domain entity just because another module needs two of its properties.
