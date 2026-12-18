---
title: Schema و Schemaless
lang: fa
dir: rtl
chapter: 10
section: Schema و Indexing
tags:
  - database
  - schema
  - nosql
  - sql-server
created: 2026-11-14
---

> [!abstract] فصل ۱۰ — Schema و schema-less
> یک **schema** نقشهٔ پایگاه داده است؛ یک پایگاه دادهٔ **schema-less** آن را با انعطاف per-record جایگزین می‌کند. و در SQL Server، *schema* معنای دیگری هم دارد ــ یک **container از objectها و مجوزها**.

# ۱۰ — Schema و Schema-Less

## Schema چیست

> [!quote] Schema
> یک **schema** در پایگاه داده یک **ساختار خوش‌تعریف‌شده است که تعیین می‌کند داده چطور سازمان‌دهی می‌شود**. آن را **نقشهٔ** پایگاه داده در نظر بگیرید.

یک schema توصیف می‌کند:

- **جدول‌ها / Collectionها**
- **ستون‌ها / فیلدها**
- **انواع داده** — `integer`، `string`، `datetime` و غیره
- **رابطه‌ها** — foreign keyها، constraintها
- **Indexها**

## پایگاه‌های دادهٔ Schema-less

> [!info] نیازی به ساختار از پیش تعریف‌شده نیست
> یک پایگاه دادهٔ **schema-less** به ساختار از پیش تعریف‌شده نیازی ندارد. داده می‌تواند فیلدهای متغیر داشته باشد، و ساختار **انعطاف‌پذیر** است.

- عموماً در پایگاه‌های دادهٔ **NoSQL** مثل **MongoDB، CouchDB، Cassandra، DynamoDB** یافت می‌شود.
- به‌جای جدول از **collectionها** (برای سندها) یا **جفت‌های key-value** استفاده می‌کنند.
- **هر رکورد / سند می‌تواند فیلدهای متفاوتی داشته باشد.**

> [!warning] «Schema-less» ≠ «بدون طراحی»
> *پایگاه داده* یک schema را اجبار نمی‌کند؛ **application** هنوز باید بداند چه شکلی را انتظار دارد. انتقال اعتبارسنجی از پایگاه داده به کد تصمیمی است با پیامدهای واقعی.

## Schema در SQL Server

> [!info] در SQL Server، schema یک container است
> یک schema در SQL Server یک **container است که objectهای پایگاه داده را گروه‌بندی می‌کند** — مثل **جدول‌ها، viewها و procedureها** — و به شما کمک می‌کند آن‌ها را **سازمان‌دهی** و **مجوزها را مدیریت** کنید. schemaها به شما اجازه می‌دهند امنیت را در سطح بالاتر اعمال کنید: می‌توانید **دسترسی به کل یک schema را grant یا deny کنید**.

| معنای *schema* | کجا |
| ------------------- | ----- |
| **ساختار** داده (فیلدها، typeها، keyها) | نظریهٔ عمومی پایگاه داده |
| **ساختار انعطاف‌پذیر / غایب** | پایگاه‌های دادهٔ NoSQL بدون schema |
| یک **namespace / container امنیتی** مثل `dbo` | SQL Server |

```sql
-- A SQL Server schema is a container, not a description of columns
CREATE SCHEMA Sales;
GRANT SELECT ON SCHEMA::Sales TO ReportingUser;
```

---

**قبلی:** [[09 - Scaling Up and Out]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Indexing]]

#database/schema
