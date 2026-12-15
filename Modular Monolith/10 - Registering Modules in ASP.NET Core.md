# Registering Modules in ASP.NET Core

In an ASP.NET Core Modular Monolith, the main application commonly acts as the **Host** and **Composition Root**.

It starts the application and registers the services and endpoints exposed by each module.

## Service registration

A module can expose an extension method for registering its dependencies:

```csharp
public static class AppointmentModuleRegistration
{
    public static IServiceCollection AddAppointmentModule(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.AddAppointmentApplication();
        services.AddAppointmentInfrastructure(configuration);

        return services;
    }
}
```

The host calls the registration method:

```csharp
builder.Services.AddAppointmentModule(
    builder.Configuration);
```

## Endpoint registration

A module can also expose an endpoint-mapping method:

```csharp
public static IEndpointRouteBuilder MapAppointmentModule(
    this IEndpointRouteBuilder endpoints)
{
    // Map the modules endpoints here.
    return endpoints;
}
```

The host maps the module:

```csharp
app.MapAppointmentModule();
```

The exact method names and organization are design choices. The important point is that the host composes modules through their intended public entry points rather than reaching into their internal classes.

## Why use this approach?

- Keeps startup configuration organized.
- Gives each module control over its own registrations.
- Reduces knowledge the host needs about module internals.
- Makes module composition explicit.
