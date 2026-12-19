---
title: AutoMapper
lang: fa
dir: rtl
chapter: 94
section: Validation
tags:
  - rest-api
  - aspnet-core
  - automapper
  - mapping
created: 2026-12-19
---

> [!abstract] فصل ۹۴ — Validation
> Map کردن entityها به DTOها بدون نوشتن کد تخصیص یکسان صد بار.

# ۹۴ — AutoMapper

## نصب

> پکیج **AutoMapper** را نصب کنید

```powershell
dotnet add package AutoMapper.Extensions.Microsoft.DependencyInjection
```

## ساخت profile

> یک پوشه بسازید → **Profiles**، و یک کلاس → `xProfile.cs` و از **`Profile`** ارث ببرید

> یک constructor بسازید و `Map<S,T>();` بنویسید

```csharp
using AutoMapper;

namespace MyApi.Profiles;

public class ProductProfile : Profile
{
    public ProductProfile()
    {
        CreateMap<Product, ProductDto>();
        CreateMap<CreateProductDto, Product>();

        // کنترل سطح عضو وقتی نام‌ها متفاوت‌اند
        CreateMap<Product, ProductDto>()
            .ForMember(d => d.DisplayPrice,
                       o => o.MapFrom(s => $"{s.Price:C}"));
    }
}
```

## افزودن ارجاع به `Program.cs`

```csharp
builder.Services.AddAutoMapper(typeof(Program).Assembly);
```

## استفاده

```csharp
[HttpGet("{id:int}")]
public async Task<ActionResult<ProductDto>> GetById(int id, CancellationToken ct)
{
    var product = await _repository.FindAsync(id, ct);
    return product is null ? NotFound() : Ok(_mapper.Map<ProductDto>(product));
}
```

## اصلاً چرا map کنیم؟

| دلیل | توضیح |
| ------ | ----------- |
| **بدون نشت entity** | جلوی افشای navigation propertyها و fieldهای داخلی را می‌گیرد |
| **contract پایدار** | DTO می‌تواند مستقل از entity تکامل یابد |
| **boilerplate کمتر** | یک `CreateMap` به‌جای ده‌ها تخصیص property |
| **پیکربندی قابل‌test** | `AssertConfigurationIsValid()` mapهای شکسته را می‌گیرد |

> [!warning] همیشه پیکربندی را اعتبارسنجی کنید
> ```csharp
> var config = new MapperConfiguration(c => c.AddProfile<ProductProfile>());
> config.AssertConfigurationIsValid();   // در یک unit test اجرا کنید
> ```
> یک map بی‌صدا شکسته، در production و در runtime throw می‌کند، نه حین build.

> [!tip] Mapping در برابر Projection
> برای queryهای خواندنی-سنگین، **projection** را ترجیح دهید — `.Select(p => new ProductDto { ... })` یا `ProjectTo<ProductDto>(_mapper.ConfigurationProvider)` — تا ستون‌های استفاده‌نشده هرگز از database خارج نشوند.

> [!info] AutoMapper اختیاری است
> recordهای مدرن C# با عبارت‌های `with` و projectionهای صریح `Select` بسیاری از موارد را پوشش می‌دهند. AutoMapper را آن‌جا استفاده کنید که map کردن واقعاً تکراری است.

---

**قبلی:** [[93 - IValidatableObject]] · **بعدی:** [[95 - API Versioning]]

#rest-api/mapping
