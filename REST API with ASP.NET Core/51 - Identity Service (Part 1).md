---
title: Identity Service (Part 1)
chapter: 51
section: Security
tags:
  - rest-api
  - aspnet-core
  - identity
  - security
  - jwt
created: 2026-11-14
---

> [!abstract] Chapter 51 — Security
> Setting up **ASP.NET Core Identity** with **JWT bearer** authentication — part 1: packages and entities.

# 51 — Identity Service (1)

## Install the packages

```powershell
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Tools
dotnet add package Microsoft.AspNetCore.Identity.EntityFrameworkCore
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
```

| Package | Purpose |
| ------- | ------- |
| `Microsoft.EntityFrameworkCore.SqlServer` | SQL Server provider for EF Core |
| `Microsoft.EntityFrameworkCore.Tools` | `Add-Migration`, `Update-Database` |
| `Microsoft.AspNetCore.Identity.EntityFrameworkCore` | `IdentityDbContext`, user/role stores |
| `Microsoft.AspNetCore.Authentication.JwtBearer` | Validates JWT access tokens |

## Create your custom entities

```csharp
public class AppUser : IdentityUser
{
    public string FirstName { get; set; } = "";
    public string LastName  { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class AppRole : IdentityRole
{
    public string? Description { get; set; }
}
```

## Program.cs registrations

```csharp
builder.Services
    .AddIdentityCore<AppUser>(options =>
    {
        options.Password.RequiredLength = 8;
        options.User.RequireUniqueEmail = true;
        options.Lockout.MaxFailedAccessAttempts = 5;
    })
    .AddRoles<AppRole>()
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer           = true,
            ValidateAudience         = true,
            ValidateLifetime         = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer   = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))
        };
    });
```

> [!warning] Keep the signing key out of source control
> `Jwt:Key` must come from **user secrets**, environment variables or a vault — never from a committed `appsettings.json`.

> [!info] Continue with
> - **Identity Service (2)** — `ApplicationDbContext` inheriting `IdentityDbContext`
> - **Identity Service (3)** — connection string and JWT configuration
> - **Token Payload** — what goes inside the token

---

**Prev:** [[44 - Error Handling]] · **Next:** [[52 - Problem Details]]

#rest-api/identity
