---
title: SSL vs TLS (Part 2)
chapter: 77
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - tls
  - ssl
created: 2026-11-14
---

> [!abstract] Chapter 77 — Security
> Steps **3 to 6**: certificate, key exchange, client certificate, and completion.

# 77 — SSL vs TLS — Part 2

## 3) Server certificate

> **SSL & TLS:** After the "ClientHello" and "ServerHello" messages have been communicated, the server sends its **digital certificate** to the client.

```text
Server ──► Certificate (public key + identity + CA signature) ──► Client
                │
                └─► Client verifies: chain, expiry, hostname, revocation
```

## 4) Key exchange

> At this phase, the protocols **significantly differ**.

| Protocol | Key exchange |
| -------- | ------------ |
| **SSL** | Predominantly uses **RSA** for key exchange |
| **TLS** | Uses other mechanisms like **DH** and **ECDH** |

> [!info] Why RSA key exchange was retired
> With RSA key exchange, the session key is encrypted with the server's long-term key. Anyone who records traffic and later obtains that key can decrypt **all past sessions** (no *forward secrecy*). DH/ECDH generate a **fresh** key per session, so compromising the certificate does not expose history.

## 5) Client certificate (optional)

> **SSL & TLS:** After keys have been exchanged, the server can request a **client certificate** if it must validate the client's identity.

```csharp
// Mutual TLS in Kestrel
builder.WebHost.ConfigureKestrel(options =>
{
    options.ConfigureHttpsDefaults(https =>
    {
        https.ClientCertificateMode = ClientCertificateMode.RequireCertificate;
    });
});
```

## 6) Client and Server "Finished" messages

> **SSL & TLS:** Once the authentication phase is complete, "Finished" messages are sent. The only difference between the protocols here is that the **cryptographic computations behind the message can differ**.

| Step | SSL | TLS |
| ---- | --- | --- |
| Certificate | ✅ | ✅ |
| Key exchange | RSA | DH / ECDH |
| Client certificate | ✅ optional | ✅ optional |
| Handshake MAC | MD5/SHA-1 based | HMAC over the whole transcript |

> [!tip] Certificate hygiene
> Automate renewal (Let's Encrypt / ACME, or managed certificates), monitor expiry, and pin nothing manually that you cannot rotate.

---

**Prev:** [[76 - SSL vs TLS (Part 1)]] · **Next:** [[78 - SSL vs TLS (Part 3)]]

#rest-api/tls
