---
title: Attributes Recap
chapter: 33
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - attributes
created: 2026-11-14
---

> [!abstract] Chapter 33 — Controllers
> A compact recap of the attributes covered so far, grouped by **what they configure**.

# 33 — Attributes Recap

## Routing

| Attribute | Example |
| --------- | ------- |
| `[Route]` | `[Route("api/[controller]")]` |
| `[HttpGet]` | `[HttpGet("{id:int}")]` |
| `[HttpPost]` | `[HttpPost]` |
| `[HttpPut]` | `[HttpPut("{id:int}")]` |
| `[HttpPatch]` | `[HttpPatch("{id:int}")]` |
| `[HttpDelete]` | `[HttpDelete("{id:int}")]` |

## Binding sources

| Attribute | Source | Example |
| --------- | ------ | ------- |
| `[FromQuery]` | Query string | `?page=2` |
| `[FromRoute]` | Route data | `/api/products/42` |
| `[FromForm]` | Posted form fields | `multipart/form-data` |
| `[FromBody]` | Request body | JSON payload |
| `[FromHeader]` | HTTP headers | `X-Api-Version` |

## Content negotiation & documentation

| Attribute | Purpose |
| --------- | ------- |
| `[Produces("application/json")]` | Response content type |
| `[Consumes("application/json")]` | Accepted request content type |
| `[ProducesResponseType(typeof(T), 200)]` | Swagger response documentation |

## Behaviour

| Attribute | Purpose |
| --------- | ------- |
| `[ApiController]` | API conventions |
| `[Authorize]` / `[AllowAnonymous]` | Access control |
| `[ResponseCache]` | Declarative caching |
| `[ApiVersion("1.0")]` | API versioning |

> [!tip] How to read a controller
> Skim it in this order: **`[Route]` → verb attributes → binding attributes → `[ProducesResponseType]`**. That is the whole public contract of the endpoint in four lines.

---

**Prev:** [[32 - Filter vs Middleware]] · **Next:** [[34 - ServiceFilter and TypeFilter]] · **Related:** [[29 - Attributes]]

#rest-api/attributes
