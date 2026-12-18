---
title: Composition و Aggregation
lang: fa
dir: rtl
chapter: 10
section: چهار ستون OOP
tags:
  - csharp
  - oop
  - composition
  - aggregation
created: 2026-11-14
---

> [!abstract] فصل ۱۰ — چهار ستون OOP
> دو رابطهٔ **has-a** که شبیه هم به نظر می‌رسند و متفاوت رفتار می‌کنند: **composition** (part-of) و **aggregation** (uses).

# ۱۰ — Composition و Aggregation

## Composition

> [!quote] به نقل از مرجع
> Composition دربارهٔ **این است که یک object از چه ساخته شده**. برای مثال، یک **Car** از قطعات مختلف ساخته شده: چهار object از نوع **Wheel**، چند object از نوع **Seat**، و یک **Engine**.

- رابطه‌ای **part-of** با **مالکیت قوی** است.
- قطعات **نمی‌توانند بدون کل معنادار وجود داشته باشند**: ماشین را نابود کن، چرخ‌ها و موتور *خودش* هم با آن می‌روند.
- قطعات توسط کل ساخته و نابود می‌شوند.

```csharp
public class Car : IDisposable
{
    private readonly Wheel[] _wheels =                 // created by the car
    {
        new Wheel(), new Wheel(), new Wheel(), new Wheel()
    };
    private readonly Engine _engine = new();           // created by the car

    public void Start() => _engine.Ignite();
    public void Dispose() { /* dispose engine & wheels here */ }
}
```

## Aggregation

> [!warning] مراقب باش — منبع همان جملهٔ composition را تکرار می‌کند
> متن اصلی برای **Aggregation** از همان مثال (یک ماشین ساخته از چرخ‌ها، صندلی‌ها و موتور) استفاده می‌کند. در اصطلاح UML، aggregation شکل **ضعیف** است: object **has a** ارجاعی به قطعاتی که **مستقل وجود دارند** و می‌توانند به اشتراک گذاشته شوند.

- رابطه‌ای **has-a** با **مالکیت ضعیف** است.
- قطعات **بیرون از** کل زندگی می‌کنند و می‌توانند از آن جان سالم به در ببرند.
- کل قطعات را دریافت می‌کند؛ آن‌ها را **نمی‌سازد**.

```csharp
public class Hangar
{
    private readonly List<Airplane> _planes = new();

    // the airplane is passed in — the hangar does not own its lifetime
    public void Park(Airplane airplane) => _planes.Add(airplane);
    public void Release(Airplane airplane) => _planes.Remove(airplane);
}
```

## Composition در برابر Aggregation

| سؤال | **Composition** | **Aggregation** |
| -------- | --------------- | --------------- |
| رابطه | part-of (*is part of*) | has-a (*uses*) |
| مالکیت | **قوی** | **ضعیف** |
| چه کسی فرزند را می‌سازد؟ | والد | یک نفر دیگر |
| طول عمر فرزند | گره‌خورده به والد | مستقل |
| آیا فرزند می‌تواند به اشتراک گذاشته شود؟ | نه | بله |
| خط UML | الماس پُر ◆ | الماس تُهی ◇ |
| مثال | `Order` → `OrderItem` | `OrderItem` → `Product` |

> [!tip] Composition را بر inheritance ترجیح بده
> ترجیح بده رفتار را با **ترکیب objectها** بسازی، نه با درخت‌های ارث‌بری عمیق. composition آسان‌تر تغییر می‌کند، تست می‌شود و استدلال درباره‌اش راحت‌تر است — یک راهنمای رایج صنعت (و تو را از دردسر [[39 - SOLID Principles]] دور نگه می‌دارد).

> [!info] خواندن مرتبط
> برای UML multiplicity کنار این رابطه‌ها ببینید [[06 - Object Relationships]].

---

**قبلی:** [[09 - Encapsulation]] · **بعدی:** [[11 - Inheritance and Polymorphism]]

#csharp/oop/composition
