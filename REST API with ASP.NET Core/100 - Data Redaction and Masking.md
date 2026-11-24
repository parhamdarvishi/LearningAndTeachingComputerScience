---
title: Data Redaction and Masking
chapter: 100
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - privacy
  - data-redaction
created: 2026-11-14
---

> [!abstract] Chapter 100 — Security
> Hiding sensitive values in logs, responses and telemetry — and how this differs from **encryption** and **masking**.

# 100 — Data Redaction and Masking

## Three different techniques

| Technique | Reversible? | Purpose |
| --------- | :---------: | ------- |
| **Encryption** | ✅ With the key | Protect data at rest / in transit |
| **Data Masking** | ⚠️ Sometimes | Replace real values with fake/random ones |
| **Redaction** | ❌ **Permanently** | Remove sensitive data from a specific copy |

## Redaction vs encryption

> **Difference from encryption:** with encryption, data is transformed into an unreadable form, but **with the key it can be restored** to its original state. With **redaction**, sensitive data is **permanently and irreversibly removed** from that particular copy.

## Redaction vs data masking

> **Difference from data masking:** data masking is a **broader concept**, and redaction is **one of its methods**. Data masking can involve **replacing data with random or meaningless characters**, whereas redaction usually means **completely removing and "blacking out"** that part of the data.

```text
Original        : 4111 1111 1111 1234
Encrypted       : x9F2kL0pQ...                (reversible with key)
Masked          : **** **** **** 1234         (replacement pattern)
Redacted (logs) : [REDACTED]                  (gone forever)
```

## Redacting in ASP.NET Core logs

```csharp
public static class Redactor
{
    private static readonly string[] SensitiveKeys =
        { "password", "token", "authorization", "cookie", "secret" };

    public static string Redact(string key, string? value)
        => SensitiveKeys.Any(k => key.Contains(k, StringComparison.OrdinalIgnoreCase))
            ? "[REDACTED]"
            : value ?? string.Empty;
}
```

```csharp
app.Use(async (context, next) =>
{
    var authorization = context.Request.Headers.Authorization.ToString();
    Log.Information("Auth header: {AuthHeader}",
        string.IsNullOrEmpty(authorization) ? "(none)" : "[REDACTED]");

    await next();
});
```

## Redacting in responses

```csharp
public sealed class UserDto
{
    public string Email { get; init; } = "";
    public string NationalId => "***";
}
```

## Where to apply it

| Location | Risk if not redacted |
| -------- | -------------------- |
| **Logs** | Credentials and PII persisted for months |
| **Error responses** | Internal paths, SQL, connection strings |
| **Telemetry / traces** | Tokens exported to a third-party backend |
| **Test fixtures** | Real customer data committed to git |

> [!danger] Redaction must happen **before** the data leaves the process
> Scrubbing at the log-collector stage is too late — the sensitive value already crossed the network and may be retained by a transport buffer.

> [!tip] Prefer allow-lists
> Logging an explicit set of known-safe fields is far easier to audit than a deny-list of field names you must keep updating.

---

**Prev:** [[99 - Migrations]] · **Back to:** [[00 - Index]]

#rest-api/redaction
