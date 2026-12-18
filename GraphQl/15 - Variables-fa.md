---
title: Variableها
lang: fa
dir: rtl
chapter: 15
section: Operationها در عمل
tags:
  - graphql
  - variables
  - query
  - security
created: 2026-11-15
---

> [!abstract] فصل ۱۵ — Operationها در عمل
> **Variableها** مقدارها را از string مربوط به query بیرون می‌برند و به یک object جدای
> typed به نام `variables` می‌سپارند — همان query، با ورودی‌های متفاوت قابل‌استفادهٔ مجدد.

# ۱۵ — Variableها

## مسئله

```graphql
query {
  user(id: 1) { family }     # the id is BAKED IN
  user(id: 2) { family }     # a second copy for a second value
}
```

string مربوط به query حالا **قابل‌استفادهٔ مجدد نیست**، **قابل cache نیست**، و هر مقدار تازه یعنی یک سند تازه.

## راه‌حل

**① اعلام** variable روی operation، به‌همراه **type** آن:

```graphql
query GetUser($id: ID!) {
  user(id: $id) {
    family
    address
  }
}
```

**② فرستادن** مقدار به‌طور جداگانه، در object JSON `variables`:

```json
{
  "id": "1"
}
```

```graphql
# the same document, a different value
# variables: { "id": "2" }
query GetUser($id: ID!) { user(id: $id) { family address } }
```

اسکرین‌شات منبع دقیقاً همین است: **«Get by variables»** با استفاده از **`$id`** در تب *Variables*.

## قاعده‌ها

| قاعده | جزئیات |
| ---- | ------ |
| **Type الزامی است** | `$id: ID!` — GraphQL strongly typed است، یک variable به type نیاز دارد |
| **`!` یعنی الزامی** | یک variable الزامیِ گم‌شده → عملیات **قبل از اجرا** رد می‌شود |
| **مقدارهای پیش‌فرض** | `query GetUser($id: ID! = "1")` |
| **Input objectها** | `$input: AddUserInput!` برای آرگومان‌های چندفیلدی (`$input` منبع) |
| **Scope** | یک variable **فقط** درون operation خودش دیده می‌شود |

## Variableها در برابر literalها

| | inline literal | variable |
| --- | --- | --- |
| سند قابل‌استفادهٔ مجدد | ❌ | ✅ |
| typed توسط schema | ✅ | ✅ **در زمان اعلام بررسی می‌شود** |
| امن در برابر injection | ⚠️ | ✅ |
| cacheable / persisted query | ❌ | ✅ |
| خوب برای | ثابت‌ها، پیش‌فرض‌ها | ورودی کاربر |

> [!danger] هرگز ورودی کاربر را در string query الحاق نکنید
> ```csharp
> // ❌ string interpolation = GraphQL injection
> var q = $"{{ user(id: \"{userId}\") {{ family }} }}";
> ```
> این معادل **SQL injection** در GraphQL است. یک variable یک **پارامتر typed** است — executor آن را parse و validate می‌کند، پس یک مقدار هرگز نمی‌تواند به syntax تبدیل شود. همیشه از `variables` استفاده کنید.

> [!tip] Persisted queryها
> چون **متن** query ثابت می‌ماند، می‌توانید آن را یک‌بار ثبت کنید (یک *persisted query*) و فقط `{ "id": "abcd", "variables": { ... } }` را روی سیم بفرستید. payload کوچک‌تر، و هیچ query خودساختهٔ دلخواه client در production.

> [!info] Input objectها
> وقتی یک آرگومان به **چند فیلد** نیاز دارد، از یک **input type** استفاده کنید به‌جای scalarهای زیاد:
> ```graphql
> mutation AddUser($input: AddUserInput!) {
>   addUser(input: $input) { id family }
> }
> ```
> ```json
> { "input": { "family": "Darvishi", "address": "Tehran" } }
> ```

> [!note] بعدی
> سمت نوشتن GraphQL: [[16 - Mutation]].

---

**قبلی:** [[14 - Fragmentation]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - Mutation]]

#graphql/variables
