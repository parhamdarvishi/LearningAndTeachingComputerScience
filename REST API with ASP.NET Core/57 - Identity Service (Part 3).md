---
title: Identity Service (Part 3)
chapter: 57
section: Security
tags:
  - rest-api
  - aspnet-core
  - identity
  - security
  - configuration
created: 2026-11-14
---

> [!abstract] Chapter 57 — Security
> **Connection string** and **JWT configuration** for the Identity service.

# 57 — Identity Service (3)

## Add the connection string and JWT config

```json
// appsettings.json
{
  "ConnectionStrings": {
    "Default": "Server=localhost,1433;Database=MyApiDb;User Id=sa;Password=***;TrustServerCertificate=True"
  },
  "Jwt": {
    "Issuer": "https://localhost:5001",
    "Audience": "https://localhost:5001",
    "Key": "",                 // ⚠️ never commit — use user secrets / env vars
    "AccessTokenMinutes": 15,
    "RefreshTokenDays": 7
  }
}
```

## Development secrets

```powershell
dotnet user-secrets init
dotnet user-secrets set "Jwt:Key" "a-very-long-random-signing-key-at-least-32-bytes"
```

## Options class

```csharp
public sealed class JwtOptions
{
    public const string SectionName = "Jwt";
    public string Issuer { get; set; } = "";
    public string Audience { get; set; } = "";
    public string Key { get; set; } = "";
    public int AccessTokenMinutes { get; set; } = 15;
    public int RefreshTokenDays { get; set; } = 7;
}
```

```csharp
builder.Services
    .AddOptions<JwtOptions>()
    .Bind(builder.Configuration.GetSection(JwtOptions.SectionName))
    .Validate(o => o.Key.Length >= 32, "Jwt:Key must be at least 32 characters.")
    .ValidateOnStart();
```

## Token generation

```csharp
public string CreateAccessToken(AppUser user, IEnumerable<string> roles, JwtOptions options)
{
    var claims = new List<Claim>
    {
        new(JwtRegisteredClaimNames.Sub, user.Id),
        new(JwtRegisteredClaimNames.Email, user.Email!),
        new(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
    };
    claims.AddRange(roles.Select(r => new Claim(ClaimTypes.Role, r)));

    var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(options.Key));
    var token = new JwtSecurityToken(
        issuer: options.Issuer,
        audience: options.Audience,
        claims: claims,
        expires: DateTime.UtcNow.AddMinutes(options.AccessTokenMinutes),
        signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256));

    return new JwtSecurityTokenHandler().WriteToken(token);
}
```

> [!danger] Never store `Jwt:Key` in `appsettings.json`
> A committed signing key means anyone can mint valid tokens. Use **user secrets** locally, **environment variables** or a **vault** (Azure Key Vault, AWS Secrets Manager) in production.

> [!tip] Short access tokens + refresh tokens
> Keep access tokens short-lived (5–15 minutes) and pair them with a refresh token. Revocation then only needs to invalidate the refresh token.

---

**Prev:** [[56 - Identity Service (Part 2)]] · **Next:** [[58 - Token Payload]]

#rest-api/identity
