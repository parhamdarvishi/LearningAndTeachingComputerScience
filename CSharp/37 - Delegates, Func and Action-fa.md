---
title: Delegateها، Func و Action
lang: fa
dir: rtl
chapter: 37
section: تست، Delegateها و SOLID
tags:
  - csharp
  - delegates
  - func
  - action
created: 2026-11-14
---

> [!abstract] فصل ۳۷ — تست، Delegateها و SOLID
> **Delegateها** به‌عنوان اشاره‌گرهای تابع (function pointer) type-safe — و genericهای داخلی که جایشان را می‌گیرند: **`Func`**، **`Action`**، **`Predicate`**.

# ۳۷ — Delegateها، Func و Action

## Delegateها

از delegateها استفاده می‌کنیم وقتی که:

- **می‌خواهیم یک تابع را به‌عنوان پارامتر پاس دهیم.**
- **تابع callback یا event handler را مدیریت کنیم.**
- **امضای متد را تعریف کنیم.**
- **یک event اعلام کنیم.**
- **یک نوع ناشناس اعلام کنیم.** *(عبارت منبع — delegate حامل معمول یک متد ناشناس/lambda است)*

### Syntax

```csharp
[access modifier] delegate [return type] [delegate name]([parameters])
```

```csharp
public delegate void NotifyHandler(string message);          // declare the shape
```

> [!quote] از منبع
> یک delegate **می‌تواند بیرون از کلاس یا درون کلاس اعلام شود**. عملاً **باید بیرون از کلاس اعلام شود**.

```csharp
public delegate int MathOperation(int a, int b);

public class Calculator
{
    public int Run(MathOperation op, int a, int b) => op(a, b);
}

int result = new Calculator().Run((x, y) => x + y, 3, 4);    // 7
```

## Func و Action چیستند؟

> [!quote] تعریف
> در .NET، نوع‌های **`Func`** و **`Action`** **delegateهای generic داخلی** هستند که باید برای بیشتر delegateهای معمول **به‌جای ساختن delegateهای سفارشی جدید** استفاده شوند.

| Delegate | پارامترها | برمی‌گرداند |
| -------- | ---------- | ------- |
| **`Func<T, TResult>`** | پارامتر می‌گیرد | **یک مقدار برمی‌گرداند** |
| **`Action<T>`** | پارامتر می‌گیرد | **چیزی برنمی‌گرداند** (`void`) |
| **`Predicate<T>`** | یک **پارامتر واحد** می‌گیرد | **`bool` برمی‌گرداند** |

```csharp
Func<int, int, int>  add    = (a, b)  => a + b;
Action<string>       print  = message => Console.WriteLine(message);
Predicate<int>       isEven = number  => number % 2 == 0;

Console.WriteLine(add(2, 3));     // 5
print("hello");
Console.WriteLine(isEven(4));     // True
```

## خانواده‌های `Func` / `Action`

| اعلان | معنا |
| ----------- | ------- |
| `Action` | بدون پارامتر، بدون خروجی |
| `Action<T>` | یک پارامتر، بدون خروجی |
| `Action<T1,T2>` | دو پارامتر، بدون خروجی |
| `Func<TResult>` | بدون پارامتر، `TResult` برمی‌گرداند |
| `Func<T,TResult>` | یک پارامتر، یک مقدار برمی‌گرداند |
| `Func<T1,T2,TResult>` | دو پارامتر، یک مقدار برمی‌گرداند |

> [!tip] از داخلی‌ها استفاده کن
> delegate خودت را **فقط** وقتی تعریف کن که به یک **امضای نام‌دار و مستند** نیاز داری که در API عمومی ظاهر می‌شود، یا وقتی به پارامترهای `ref`/`out` نیاز داری (که `Func`/`Action` نمی‌توانند بیان کنند).

> [!info] delegateها multicast هستند
> `+=` و `-=` handlerها را ترکیب و حذف می‌کنند — همان مکانیزم پشت هر `event` در C#:
> ```csharp
> Action<string> log = Console.WriteLine;
> log += s => File.AppendAllText("log.txt", s + Environment.NewLine);
> log("one line, two destinations");
> ```

> [!info] مرتبط
> Lambdaها: [[30 - Query Syntax and Method Syntax#Lambda Expression]] · Eventها به‌عنوان اعضا: [[12 - Class Members and Properties]]

---

**قبلی:** [[36 - Types of Testing]] · **بعدی:** [[38 - Runtime vs Compile Time]]

#csharp/delegates
