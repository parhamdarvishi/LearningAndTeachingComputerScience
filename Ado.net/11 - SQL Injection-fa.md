---
title: SQL Injection
lang: fa
dir: rtl
chapter: 11
section: پردازش Query و امنیت
tags:
  - ado-net
  - sql
  - sql-statements
  - security
  - sql-injection
created: 2026-11-14
---

> [!abstract] فصل ۱۱ — پردازش Query و امنیت
> **SQL injection** زمانی رخ می‌دهد که ورودی کاربر **الحاق (concatenate)** به یک رشتهٔ SQL می‌شود: ورودی از *داده* بودن دست می‌کشد و به *کد* تبدیل می‌شود. جلوی آن با **parameterها** گرفته می‌شود، نه با escapeکردن.

# ۱۱ — SQL Injection

> [!danger] یک خط برای یاد سپردن
> هر رشته‌ای که در ادامه می‌بینید — یک username، یک جعبهٔ جستجو، یک پارامتر URL — به محض اینکه آن را با `+` داخل یک query بگذارید، یک **دستور SQL بالقوه** است.

## حمله

```text
  Login form                              The query the server builds
  ────────────────────────────────────    ──────────────────────────────────────────
  Username: admin' --                     SELECT * FROM Users
  Password: anything                          WHERE Username = 'admin' --' AND Password = 'anything'
                                                                  ▲
                                            everything after -- is a comment → password check gone
```

```text
  Username: ' OR '1'='1' --               SELECT * FROM Users
                                              WHERE Username = '' OR '1'='1' --' AND Password = '…'
                                                                  ▲
                                            the condition is always TRUE → every row matches
```

```text
  Username: '; DROP TABLE Users; --       SELECT * FROM Users WHERE Username = ''; DROP TABLE Users; --'
                                                                               ▲
                                            stacked statements → the table is gone (if the provider allows it)
```

## کد آسیب‌پذیر

```csharp
// 🚨 VULNERABLE — user input is concatenated straight into the SQL
string sql = "SELECT * FROM Users WHERE Username = '" + txtUser.Text +
             "' AND Password = '" + txtPass.Text + "'";

using var command = new SqlCommand(sql, connection);
using var reader = command.ExecuteReader();
bool isLoggedIn = reader.Read();
```

## راه‌حل — parameterها

```csharp
// ✅ SAFE — the value is sent as a typed parameter, never parsed as SQL
const string sql = @"
    SELECT Id, Username
    FROM   Users
    WHERE  Username = @Username AND PasswordHash = @PasswordHash;";

using var command = new SqlCommand(sql, connection);
command.Parameters.Add("@Username",     SqlDbType.NVarChar, 100).Value = txtUser.Text;
command.Parameters.Add("@PasswordHash", SqlDbType.VarBinary, 32).Value = hash;

using var reader = command.ExecuteReader();
bool isLoggedIn = reader.Read();
```

```text
  Client ──► SqlCommand(sql, params) ──► SQL Server parses the query ONCE
                                         (@Username is a parameter slot)
                                          then binds the value as DATA
                                          → no input can ever change the syntax
```

> [!warning] injection کجا پنهان می‌شود
> Parameterها از **مقدار** محافظت می‌کنند، نه از **ساختار**. این موارد هنوز به allow-list نیاز دارند:
> - **شناسه‌ها (identifiers)** — نام جدول و ستون (`ORDER BY <userColumn>`، `SELECT` پویا).
> - **فهرست‌های `IN (…)`** — فهرست parameterها را پویا بسازید (`@p0, @p1, …`)، نه مقدارها را.
> - **جستجوی `LIKE`** — `@term` را parameterize کنید، اما `%` و `_` درونش را escape کنید.
> - **SQL پویا در procedureها** — از `sp_executesql` با parameterها استفاده کنید، نه `EXEC (@sql)`.

```csharp
// ORDER BY cannot be a parameter — map the input to a known-safe column
string column = sort switch
{
    "name"  => "Name",
    "price" => "Price",
    _       => "Id"
};

string sql = $"SELECT Id, Name, Price FROM Products ORDER BY {column};"; // now safe: column is ours
```

## دفاع چندلایه (Defence in depth)

| لایه | اقدام |
| ----- | ------- |
| **کد** | **queryهای parameterized** (`SqlParameter`) — هر مقدار، هر بار |
| **کد** | **stored procedureها** با parameterهای typed |
| **کد** | اعتبارسنجی **allow-list** برای هر چیزی که باید ساختاری باشد (sort، ستون، جهت) |
| **پایگاه داده** | login با کمترین امتیاز: **بدون** `DROP`، `ALTER`، `xp_cmdshell` یا `db_owner` برای کاربر application |
| **پایگاه داده** | بدون stacked statement؛ اجرا با یک role محدود برای هر application |
| **Application** | **hash** کردن رمزها (هرگز متن ساده را ذخیره یا مقایسه نکنید) |
| **تشخیص** | `SqlException` را بگیرید و **log کنید** — هرگز متن SQL یا exception را به client برنگردانید |

> [!tip] هرگز خطا را echo نکنید
> ```csharp
> catch (SqlException ex)
> {
>     logger.LogError(ex, "Query failed");         // full detail → server log
>     return Results.Problem("An error occurred."); // generic text → client
> }
> ```
> یک پیام خام *"Incorrect syntax near …"* یک **oracle رایگان** است که دقیقاً به مهاجم می‌گوید query شما کجا شکسته است.

> [!example] چک‌لیست بازبینی
> - [ ] هیچ `"…" + variable + "…"` درون هیچ رشتهٔ SQL نیست.
> - [ ] هر `SqlCommand` یا `Parameters` دارد یا هیچ ورودی کاربری ندارد.
> - [ ] نام ستون / جدول از یک **فهرست ثابت** می‌آید، نه از request.
> - [ ] login پایگاه دادهٔ application **`sa` یا `db_owner` نیست**.
> - [ ] Exceptionها log می‌شوند، برنمی‌گردند.

---

**قبلی:** [[10 - SQL Query Execution Order]] · **بازگشت به:** [[00 - Index]]

#ado-net/sql-statements/security
