---
title: Querying and Loading
chapter: 15
section: Querying
tags:
  - entity-framework
  - ef-core
  - querying
  - loading
created: 2026-11-14
---

> [!abstract] Chapter 15 — Querying
> Four ways to get related data into memory — **lazy**, **eager**, **explicit** and **select (projection)** loading — and the `N+1` query problem hiding behind the easiest one.

# 15 — Querying

## The four loading strategies

> [!quote] From the source
> - **Eager loading**
> - **Explicit loading** → *deferred loading*
> - **Select loading**
> - **Lazy loading** → *deferred loading*

| Strategy | Trigger | SQL you get | Best for |
| -------- | ------- | ----------- | -------- |
| **Lazy** | first access to the navigation | 1 query + 1 per navigation access | small graphs, rarely used data |
| **Eager** | `Include` / `ThenInclude` in the query | one query with `JOIN`s (or split queries) | data you know you need |
| **Explicit** | `Entry(e).Collection(...).Load()` | an extra query on demand | conditional loading |
| **Select** | projection to a DTO | exactly the columns asked for | read models, APIs |

```text
   Blog ──1:n── Post ──1:1── Author
     │
     ├─ LAZY      : db.Blogs.First();      blog.Posts   → query #2, #3, … (N+1)
     ├─ EAGER     : db.Blogs.Include(b => b.Posts).ThenInclude(p => p.Author)
     ├─ EXPLICIT  : db.Entry(blog).Collection(b => b.Posts).Load();
     └─ SELECT    : db.Blogs.Select(b => new { b.Id, PostCount = b.Posts.Count() })
```

## Lazy loading

> [!quote] From the source
> When the entity is first read, **related data is not retrieved**. However, the **first time you access a navigation property**, the data required for that navigation property is **automatically retrieved**. This results in **multiple queries** sent to the database — one for the entity itself and one each time related data for the entity must be retrieved.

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

> [!danger] The N+1 query problem
> ```csharp
> var blogs = db.Blogs.ToList();          // query #1
> foreach (var b in blogs)
>     Console.WriteLine(b.Posts.Count);   // query #2 … #N+1
> ```
> 100 blogs → **101 round-trips**. On a real network this is the single most common EF performance bug. Fix it with `Include` or a projection.

## Eager loading

> [!quote] From the source
> When the entity is read, **related data is retrieved along with it**. This typically results in a **single join query** that retrieves all of the data needed. You specify eager loading by using the **`Include`** method.

```csharp
var blogs = db.Blogs
              .Include(b => b.Posts)                 // collection
                  .ThenInclude(p => p.Author)        // nested reference
              .Where(b => b.IsPublished)
              .ToList();                             // one query, all data
```

> [!info] `AsSplitQuery()` — when one JOIN is too much
> A single `Include` of two collections produces a **cartesian explosion** (`Blogs × Posts × Tags` rows). `AsSplitQuery()` runs one query per collection instead; the total row count drops drastically.

## Explicit loading

> [!quote] From the source
> This is similar to lazy loading, except that you **explicitly retrieve the related data in code**; it does not happen automatically when you access a navigation property. You load related data manually by getting the **object state manager entry** for an entity and calling the **`Collection.Load`** method for collections or the **`Reference.Load`** method for properties that hold a single entity. (In the example, to load the `Administrator` navigation property you would replace `Collection(x => x.Courses)` with `Reference(x => x.Administrator)`.)

> [!example] From the source — loading collections in a loop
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

> [!tip] Projection beats every loading strategy for read models
> You get **exactly the columns you need**, no change tracking (unless the DTO is an entity), no cartesian explosion and no `N+1`. For API `GET` endpoints this should be the default.

## Choosing

| Question | Use |
| -------- | --- |
| Do I return it to a client? | **Select** into a DTO |
| Do I need a whole graph for business logic? | **Eager** `Include` |
| Is the related data rarely needed? | **Explicit** load at that point |
| Is the graph huge and you trust the proxies? | **Lazy** — sparingly |

> [!warning] Lazy + disposed context
> Crossing a serialization boundary (`return Ok(blog)`) while lazy loading is on will try to query through a **disposed** context and throw `ObjectDisposedException`. That is why DTO projection is the safer default.

---

**Prev:** [[14 - Migrations]] · **Index:** [[00 - Index]] · **Next:** [[16 - IQueryable vs IEnumerable]]

#ef/querying/loading
