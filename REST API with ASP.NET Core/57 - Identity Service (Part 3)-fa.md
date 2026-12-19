---
title: Identity Service (قسمت ۳)
lang: fa
dir: rtl
chapter: 57
section: Security
tags:
  - rest-api
  - aspnet-core
  - identity
  - security
  - configuration
created: 2026-12-19
---

> [!abstract] فصل ۵۷ — Security
> **Connection string** و **پیکربندی JWT** برای سرویس Identity.

# ۵۷ — Identity Service (۳)

## افزودن connection string و پیکربندی JWT

```json
// appsettings.json
{
  "ConnectionStrings": {
    "Default": "Server=localhost,1433;Database=MyApiDb;User Id=sa;Password=***;TrustServerCertificate=True"
  },
  "Jwt": {
    "Issuer": "https://localhost:5001",
    "Audience": "https://localhost:5001",
    "Key": "",                 // ⚠️ هرگز کامیت نکنید — از user secrets / env vars
    "AccessTokenMinutes": 15,
    "RefreshTokenDays": 7
  }
}
```

## secretهای development

```powershell
dotnet user-secrets init
dotnet user-secrets set "Jwt:Key" "a-very-long-random-signing-key-at-least-32-bytes"
```

## کلاس Option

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

## تولید token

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

> [!danger] هرگز `Jwt:Key` را در `appsettings.json` ذخیره نکنید
> یک کلید امضای کامیت‌شده یعنی هر کسی می‌تواند tokenهای معتبر بسازد. محلی از **user secrets** و در production از **environment variableها** یا یک **vault** (Azure Key Vault، AWS Secrets Manager) استفاده کنید.

> [!tip] access token کوتاه + refresh token
> access tokenها را کوتاه‌عمر (۵–۱۵ دقیقه) نگه دارید و آن‌ها را با یک refresh token جفت کنید. آن‌وقت revocation فقط نیاز دارد refresh token را باطل کند.

---

**قبلی:** [[56 - Identity Service (Part 2)]] · **بعدی:** [[58 - Token Payload]]

#rest-api/identity
