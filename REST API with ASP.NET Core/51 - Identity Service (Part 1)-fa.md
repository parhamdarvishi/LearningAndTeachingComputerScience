---
title: Identity Service (قسمت ۱)
lang: fa
dir: rtl
chapter: 51
section: Security
tags:
  - rest-api
  - aspnet-core
  - identity
  - security
  - jwt
created: 2026-12-19
---

> [!abstract] فصل ۵۱ — Security
> راه‌اندازی **ASP.NET Core Identity** با authentication به‌سبک **JWT bearer** — قسمت ۱: پکیج‌ها و entityها.

# ۵۱ — Identity Service (۱)

## نصب پکیج‌ها

```powershell
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Tools
dotnet add package Microsoft.AspNetCore.Identity.EntityFrameworkCore
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
```

| پکیج | هدف |
| ------- | ------- |
| `Microsoft.EntityFrameworkCore.SqlServer` | provider مربوط به SQL Server برای EF Core |
| `Microsoft.EntityFrameworkCore.Tools` | `Add-Migration`، `Update-Database` |
| `Microsoft.AspNetCore.Identity.EntityFrameworkCore` | `IdentityDbContext`، user/role storeها |
| `Microsoft.AspNetCore.Authentication.JwtBearer` | اعتبارسنجی JWT access tokenها |

## ساخت entityهای سفارشی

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

## ثبت‌ها در Program.cs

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

> [!warning] کلید امضا را از source control دور نگه دارید
> `Jwt:Key` باید از **user secrets**، environment variableها یا یک vault بیاید — هرگز از یک `appsettings.json` کامیت‌شده.

> [!info] ادامه دهید با
> - **Identity Service (2)** — `ApplicationDbContext` که از `IdentityDbContext` ارث می‌برد
> - **Identity Service (3)** — connection string و پیکربندی JWT
> - **Token Payload** — چه چیزی داخل token است

---

**قبلی:** [[44 - Error Handling]] · **بعدی:** [[52 - Problem Details]]

#rest-api/identity
