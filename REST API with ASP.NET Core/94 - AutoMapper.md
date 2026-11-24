---
title: AutoMapper
chapter: 94
section: Validation
tags:
  - rest-api
  - aspnet-core
  - automapper
  - mapping
created: 2026-11-14
---

> [!abstract] Chapter 94 — Validation
> Mapping entities to DTOs without writing the same assignment code a hundred times.

# 94 — AutoMapper

## Install

> Install the **AutoMapper** package

```powershell
dotnet add package AutoMapper.Extensions.Microsoft.DependencyInjection
```

## Create the profile

> Create a folder → **Profiles**, and create a class → `xProfile.cs` and inherit it from **`Profile`**

> Create a constructor and create `Map<S,T>();`

```csharp
using AutoMapper;

namespace MyApi.Profiles;

public class ProductProfile : Profile
{
    public ProductProfile()
    {
        CreateMap<Product, ProductDto>();
        CreateMap<CreateProductDto, Product>();

        // Member-level control when names differ
        CreateMap<Product, ProductDto>()
            .ForMember(d => d.DisplayPrice,
                       o => o.MapFrom(s => $"{s.Price:C}"));
    }
}
```

## Add the reference to `Program.cs`

```csharp
builder.Services.AddAutoMapper(typeof(Program).Assembly);
```

## Use it

```csharp
[HttpGet("{id:int}")]
public async Task<ActionResult<ProductDto>> GetById(int id, CancellationToken ct)
{
    var product = await _repository.FindAsync(id, ct);
    return product is null ? NotFound() : Ok(_mapper.Map<ProductDto>(product));
}
```

## Why map at all?

| Reason | Explanation |
| ------ | ----------- |
| **No entity leakage** | Prevents exposing navigation properties and internal fields |
| **Stable contract** | The DTO can evolve independently of the entity |
| **Less boilerplate** | One `CreateMap` instead of dozens of property assignments |
| **Testable configuration** | `AssertConfigurationIsValid()` catches broken maps |

> [!warning] Always validate the configuration
> ```csharp
> var config = new MapperConfiguration(c => c.AddProfile<ProductProfile>());
> config.AssertConfigurationIsValid();   // run this in a unit test
> ```
> A silently broken map throws at runtime in production, not during the build.

> [!tip] Mapping vs. projection
> For read-heavy queries, prefer **projection** — `.Select(p => new ProductDto { ... })` or `ProjectTo<ProductDto>(_mapper.ConfigurationProvider)` — so the unused columns never leave the database.

> [!info] AutoMapper is optional
> Modern C# records with `with` expressions and explicit `Select` projections cover many cases. Use AutoMapper where the mapping is genuinely repetitive.

---

**Prev:** [[93 - IValidatableObject]] · **Next:** [[95 - API Versioning]]

#rest-api/mapping
