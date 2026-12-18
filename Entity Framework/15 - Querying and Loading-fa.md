---
title: Query کردن و بارگذاری
lang: fa
dir: rtl
chapter: 15
section: Querying
tags:
  - entity-framework
  - ef-core
  - querying
  - loading
created: 2026-11-14
---

> [!abstract] فصل ۱۵ — Querying
> چهار راه برای آوردن دادهٔ مرتبط به حافظه — بارگذاری **lazy**، **eager**، **explicit** و **select (projection)** — و مسئلهٔ query مربوط به `N+1` که پشت آسان‌ترین‌شان پنهان است.

# ۱۵ — Query کردن

## چهار استراتژی بارگذاری

> [!quote] از منبع
> - **Eager loading**
> - **Explicit loading** → *deferred loading*
> - **Select loading**
> - **Lazy loading** → *deferred loading*

| استراتژی | محرک | SQLی که می‌گیرید | بهترین برای |
| -------- | ------- | ----------- | -------- |
| **Lazy** | اولین دسترسی به navigation | ۱ query + ۱ به ازای هر دسترسی navigation | گراف‌های کوچک، داده‌ای که به‌ندرت استفاده می‌شود |
| **Eager** | `Include` / `ThenInclude` در query | یک query با `JOIN`ها (یا split queryها) | داده‌ای که می‌دانید لازم دارید |
| **Explicit** | `Entry(e).Collection(...).Load()` | یک query اضافه در صورت نیاز | بارگذاری شرطی |
| **Select** | projection به DTO | دقیقاً ستون‌های درخواستی | read model، APIها |

```text
   Blog ──1:n── Post ──1:1── Author
     │
     ├─ LAZY      : db.Blogs.First();      blog.Posts   → query #2, #3, … (N+1)
     ├─ EAGER     : db.Blogs.Include(b => b.Posts).ThenInclude(p => p.Author)
     ├─ EXPLICIT  : db.Entry(blog).Collection(b => b.Posts).Load();
     └─ SELECT    : db.Blogs.Select(b => new { b.Id, PostCount = b.Posts.Count() })
```

## Lazy loading

> [!quote] از منبع
> وقتی entity اولین‌بار خوانده می‌شود، **دادهٔ مرتبط بازیابی نمی‌شود**. اما **اولین‌بار که به یک navigation property دسترسی پیدا می‌کنید**، دادهٔ لازم برای آن navigation property **به‌طور خودکار بازیابی می‌شود**. این به **چندین query** فرستاده‌شده به دیتابیس منجر می‌شود — یکی برای خود entity و یکی هر بار که دادهٔ مرتبط آن entity باید بازیابی شود.

```csharp
// enable it once (needs the proxies package + virtual navigations)
optionsBuilder.UseLazyLoadingProxies();
```

```csharp
public class Blog
{
    public int Id { get; set; }
    public virtual List<Post> Posts { get; set; } = new();   // virtual is required
}
```

> [!danger] مسئلهٔ query مربوط به N+1
> ```csharp
> var blogs = db.Blogs.ToList();          // query #1
> foreach (var b in blogs)
>     Console.WriteLine(b.Posts.Count);   // query #2 … #N+1
> ```
> ۱۰۰ blog → **۱۰۱ round-trip**. روی یک شبکهٔ واقعی این تنها باگ کارایی رایج در EF است. با `Include` یا یک projection رفعش کنید.

## Eager loading

> [!quote] از منبع
> وقتی entity خوانده می‌شود، **دادهٔ مرتبط به‌همراه آن بازیابی می‌شود**. این معمولاً به **یک query از نوع join** منجر می‌شود که همهٔ دادهٔ لازم را بازیابی می‌کند. eager loading را با استفاده از متد **`Include`** مشخص می‌کنید.

```csharp
var blogs = db.Blogs
              .Include(b => b.Posts)                 // collection
                  .ThenInclude(p => p.Author)        // nested reference
              .Where(b => b.IsPublished)
              .ToList();                             // one query, all data
```

> [!info] `AsSplitQuery()` — وقتی یک JOIN خیلی زیاد است
> یک `Include` واحد از دو collection یک **انفجار cartesian** تولید می‌کند (سطرهای `Blogs × Posts × Tags`). `AsSplitQuery()` به‌جایش به ازای هر collection یک query اجرا می‌کند؛ تعداد کل سطرها به‌شدت کم می‌شود.

## Explicit loading

> [!quote] از منبع
> این شبیه lazy loading است، با این تفاوت که **شما دادهٔ مرتبط را صریحاً در کد بازیابی می‌کنید**؛ وقتی به یک navigation property دسترسی پیدا می‌کنید به‌طور خودکار رخ نمی‌دهد. دادهٔ مرتبط را دستی بار می‌کنید با گرفتن **entry مربوط به object state manager** برای یک entity و صدا زدن متد **`Collection.Load`** برای collectionها یا متد **`Reference.Load`** برای propertyهایی که یک entity واحد نگه می‌دارند. (در مثال، برای بار کردن navigation property `Administrator` باید `Collection(x => x.Courses)` را با `Reference(x => x.Administrator)` عوض کنید.)

> [!example] از منبع — بار کردن collectionها در یک حلقه
> ```csharp
> departments = context.Departments.ToList();          // Query: all Department rows
>
> foreach (Department d in departments)
> {
>     context.Entry(d).Collection(x => x.Courses).Load();   // Query: Course rows
>                                                          // related to Department d
>     foreach (Course c in d.Courses)
>         courseList.Add(d.Name + " - " + c.Title);
> }
> ```

```csharp
// reference (single entity)
context.Entry(blog).Reference(b => b.Owner).Load();

// collection
context.Entry(blog).Collection(b => b.Posts).Load();

// filtered explicit load (EF Core 5+)
context.Entry(blog).Collection(b => b.Posts)
       .Query().Where(p => p.IsPublished).Load();
```

## Select loading (projection)

```csharp
var dto = await db.Blogs
    .Select(b => new BlogSummaryDto
    {
        Id        = b.Id,
        Title     = b.Title,
        PostCount = b.Posts.Count,             // computed in SQL
        OwnerName = b.Owner.Name               // JOIN, no tracking
    })
    .ToListAsync();
```

> [!tip] projection برای read modelها از هر استراتژی بارگذاری بهتر است
> **دقیقاً ستون‌هایی که لازم دارید** را می‌گیرید، بدون change tracking (مگر اینکه DTO یک entity باشد)، بدون انفجار cartesian و بدون `N+1`. برای endpointهای `GET` در API این باید پیش‌فرض باشد.

## انتخاب

| پرسش | استفاده |
| -------- | --- |
| آن را به یک client برمی‌گردانم؟ | **Select** به یک DTO |
| یک گراف کامل برای business logic لازم دارم؟ | **Eager** با `Include` |
| دادهٔ مرتبط به‌ندرت لازم می‌شود؟ | بارگذاری **Explicit** در همان نقطه |
| گراف بزرگ است و به proxyها اعتماد دارید؟ | **Lazy** — با احتیاط |

> [!warning] Lazy + context dispose‌شده
> عبور از یک مرز serialization (`return Ok(blog)`) وقتی lazy loading روشن است، تلاش می‌کند از طریق یک context **dispose‌شده** query کند و `ObjectDisposedException` می‌اندازد. به همین دلیل projection به DTO پیش‌فرض امن‌تری است.

---

**قبلی:** [[14 - Migrations]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - IQueryable vs IEnumerable]]

#ef/querying/loading
