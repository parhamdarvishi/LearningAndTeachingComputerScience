---
title: مرور Attributeها
lang: fa
dir: rtl
chapter: 33
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - attributes
created: 2026-12-19
---

> [!abstract] فصل ۳۳ — Controllerها
> مروری فشرده بر attributeهای پوشش‌داده‌شده تا این‌جا، گروه‌بندی‌شده بر اساس **آنچه پیکربندی می‌کنند**.

# ۳۳ — مرور Attributeها

## Routing

| اتریبیوت | مثال |
| --------- | ------- |
| `[Route]` | `[Route("api/[controller]")]` |
| `[HttpGet]` | `[HttpGet("{id:int}")]` |
| `[HttpPost]` | `[HttpPost]` |
| `[HttpPut]` | `[HttpPut("{id:int}")]` |
| `[HttpPatch]` | `[HttpPatch("{id:int}")]` |
| `[HttpDelete]` | `[HttpDelete("{id:int}")]` |

## منابع Binding

| اتریبیوت | منبع | مثال |
| --------- | ------ | ------- |
| `[FromQuery]` | Query string | `?page=2` |
| `[FromRoute]` | Route data | `/api/products/42` |
| `[FromForm]` | فیلدهای فرم posted | `multipart/form-data` |
| `[FromBody]` | Request body | payload JSON |
| `[FromHeader]` | هدرهای HTTP | `X-Api-Version` |

## Content negotiation و مستندسازی

| اتریبیوت | هدف |
| --------- | ------- |
| `[Produces("application/json")]` | content type پاسخ |
| `[Consumes("application/json")]` | content type request پذیرفته‌شده |
| `[ProducesResponseType(typeof(T), 200)]` | مستندسازی پاسخ Swagger |

## رفتار

| اتریبیوت | هدف |
| --------- | ------- |
| `[ApiController]` | conventionهای API |
| `[Authorize]` / `[AllowAnonymous]` | کنترل دسترسی |
| `[ResponseCache]` | caching اعلانی |
| `[ApiVersion("1.0")]` | versioning API |

> [!tip] چطور یک controller را بخوانیم
> به این ترتیب مرور کنید: **`[Route]` → attributeهای فعل → attributeهای binding → `[ProducesResponseType]`**. این کل contract عمومی endpoint است در چهار خط.

---

**قبلی:** [[32 - Filter vs Middleware]] · **بعدی:** [[34 - ServiceFilter and TypeFilter]] · **مرتبط:** [[29 - Attributes]]

#rest-api/attributes
