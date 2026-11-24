---
title: SSL vs TLS (Part 3)
chapter: 78
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - tls
  - ssl
created: 2026-11-14
---

> [!abstract] Chapter 78 — Security
> Steps **7 to 8**: encrypted data transfer and termination — where the practical difference shows.

# 78 — SSL vs TLS — Part 3

## 7) Encrypted data transfer

> The connection has been established, settings agreed upon, and authentication has been completed — **data transfer can finally begin**.

| Protocol | Encryption |
| -------- | ---------- |
| **SSL** | Uses **older encryption algorithms**, some of which are **vulnerable** |
| **TLS** | Uses **updated and more robust** encryption algorithms |

| Generation | Typical cipher | Status |
| ---------- | -------------- | ------ |
| SSL 3.0 | RC4, 3DES-CBC, MD5 MAC | ❌ Broken (POODLE) |
| TLS 1.0 / 1.1 | AES-CBC, SHA-1, RSA key exchange | ❌ Deprecated |
| TLS 1.2 | AES-GCM, SHA-256, ECDHE | ✅ Acceptable |
| TLS 1.3 | AES-GCM / ChaCha20-Poly1305, AEAD only | ✅ Recommended |

## 8) Termination

> **SSL & TLS:** After the data transfer has been completed, **alert messages** can be sent by the client and server to **terminate the connection**.

```text
Client ──► close_notify ──► Server
Client ◄── close_notify ◄── Server
        (TCP connection closed)
```

## Enforcing modern TLS in ASP.NET Core

```csharp
// Kestrel — only TLS 1.2 and 1.3
builder.WebHost.ConfigureKestrel(options =>
{
    options.ConfigureHttpsDefaults(https =>
        https.SslProtocols = SslProtocols.Tls12 | SslProtocols.Tls13);
});

// Outbound HttpClient — refuses weaker servers
builder.Services.AddHttpClient("secure", c => { })
    .ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler
    {
        SslProtocols = SslProtocols.Tls12 | SslProtocols.Tls13
    });
```

> [!danger] Compliance context
> PCI-DSS, HIPAA and most auditors now require **TLS 1.2 minimum**. Scanning tools (SSL Labs) will flag TLS 1.0/1.1 as a failure — remove them before an audit, not during one.

> [!tip] Prefer TLS 1.3 when you control both ends
> It has fewer round-trips, removes non-AEAD ciphers entirely, and encrypts more of the handshake. The only reason to keep 1.2 is older clients.

---

**Prev:** [[77 - SSL vs TLS (Part 2)]] · **Next:** [[79 - Software Architecture Patterns]]

#rest-api/tls
