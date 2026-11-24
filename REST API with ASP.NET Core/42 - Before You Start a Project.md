---
title: Before You Start a Project
chapter: 42
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - project-setup
  - devops
created: 2026-11-14
---

> [!abstract] Chapter 42 — ASP.NET Core
> Before writing business logic, set up **six things**. They look like overhead, but they prevent a lot of pain once the solution grows.

# 42 — Before You Start a Project

## The six setup steps

### 1. Add an `.editorconfig`

> Your team should not waste time debating formatting and naming on every pull request.

```ini
root = true

[*.cs]
indent_style = space
indent_size = 4
dotnet_sort_system_directives_first = true
csharp_style_namespace_declarations = file_scoped:warning
dotnet_diagnostic.CA2007.severity = none
```

### 2. Centralize build settings

> Target framework, nullable checks, warnings, and shared build rules should live in **one place**.

```xml
<!-- Directory.Build.props -->
<Project>
  <PropertyGroup>
    <TargetFramework>net8.0</TargetFramework>
    <Nullable>enable</Nullable>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>
```

### 3. Centralize NuGet package versions

> This makes updates easier and helps you avoid different projects using different versions of the same package.

```xml
<!-- Directory.Packages.props -->
<Project>
  <PropertyGroup>
    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>
  </PropertyGroup>
  <ItemGroup>
    <PackageVersion Include="FluentValidation.AspNetCore" Version="11.3.0" />
  </ItemGroup>
</Project>
```

### 4. Add static analysis

> Catch common issues **during the build**, not weeks later during a bug hunt.

```ini
# .editorconfig
dotnet_analyzer_diagnostic.category-Usage.severity = warning
dotnet_analyzer_diagnostic.category-Performance.severity = warning
```

### 5. Make local setup repeatable

> Whether you use **Docker Compose** or **.NET Aspire**, everyone on the team should be able to run the same app setup locally.

```yaml
# docker-compose.yml
services:
  sql:
    image: mcr.microsoft.com/mssql/server:2022-latest
    ports: ["1433:1433"]
```

### 6. Set up CI early

> Every change should be **built and tested** before it reaches your main branch.

```yaml
# .github/workflows/ci.yml
- run: dotnet restore
- run: dotnet build --no-restore -c Release
- run: dotnet test --no-build -c Release
```

## Why bother?

| Step | Problem it prevents |
| ---- | ------------------- |
| `.editorconfig` | Noisy diffs, style debates |
| Central build settings | Divergent compiler rules per project |
| Central package versions | Version drift, "works on my machine" |
| Static analysis | Bugs found in production instead of CI |
| Reproducible local setup | Onboarding days, inconsistent environments |
| Early CI | Broken `main`, late integration surprises |

> [!tip] Do this on day one
> Each item takes **minutes** to add and saves **days** later. Retrofitting `.editorconfig` or central package management onto 20 projects is significantly harder.

---

**Prev:** [[41 - Attribute Routing]] · **Next:** [[43 - CORS]]

#rest-api/project-setup
