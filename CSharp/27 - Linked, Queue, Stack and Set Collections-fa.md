---
title: Collectionهای Linked، Queue، Stack و Set
lang: fa
dir: rtl
chapter: 27
section: Collectionها
tags:
  - csharp
  - collections
  - list
  - queue
  - stack
  - hashset
  - sortedset
created: 2026-11-14
---

> [!abstract] فصل ۲۷ — Collectionها
> collectionهای کاری: **`List<T>`**، **`LinkedList<T>`**، **`Queue<T>`**، **`Stack<T>`**، **`HashSet<T>`** و **`SortedSet<T>`** — با متدهای اصلی‌شان.

# ۲۷ — Collectionهای Linked، Queue، Stack و Set

## List&lt;T&gt;

> [!quote] تعریف
> یک **`List<T>`** یک **collection generic با اندازهٔ پویا** از objectهای یک **نوع خاص** است. وقتی مفید است که به collectionی نیاز دارید که می‌تواند **رشد یا کوچک شود**.

```csharp
var names = new List<string> { "Frodo" };
names.Add("Sam");
```

### متدهای اصلی `List<T>`

| متد | کار |
| ------ | ---- |
| **`Add()`** | یک object به **انتهای** لیست اضافه می‌کند. |
| **`Contains()`** | تعیین می‌کند آیا عنصری در لیست هست. |
| **`Count`** | تعداد عناصر **موجود** را می‌گیرد. |
| **`Insert()`** | عنصری را در **index مشخص** درج می‌کند. |
| **`Remove()`** | **نخستین ظهور** یک object مشخص را حذف می‌کند. |
| **`ToArray()`** | عناصر را به یک **آرایهٔ جدید** کپی می‌کند. |

> [!tip] Capacity در برابر Count
> `Count` = چند آیتم **وجود دارد**؛ `Capacity` = داخلی آرایه چقدر می‌تواند نگه دارد پیش از اینکه باید رشد کند (دو برابر). وقتی اندازه را می‌دانید، با `new List<T>(capacity)` از قبل اندازه بده.

## LinkedList&lt;T&gt;

> [!quote] تعریف
> یک **`LinkedList<T>`** یک collection generic از objectهای یک نوع خاص است که می‌توان آن‌ها را **به‌طور کارآمد در هر موقعیتی در لیست درج یا حذف کرد**.

### متدهای اصلی `LinkedList<T>`

| متد | کار |
| ------ | ---- |
| **`AddFirst(T value)`** | مقدار را به **ابتدا** اضافه می‌کند. |
| **`AddLast(T value)`** | مقدار را به **انتها** اضافه می‌کند. |
| **`AddBefore(LinkedListNode<T> node, T value)`** | مقدار را **پیش از** node مشخص اضافه می‌کند. |
| **`AddAfter(LinkedListNode<T> node, T value)`** | مقدار را **پس از** node مشخص اضافه می‌کند. |
| **`GetEnumerator()`** | یک `IEnumerator<T>` برای لیست برمی‌گرداند. |

> [!info] چه وقت استفاده کنیم
> فقط وقتی **خود node را از قبل دارید** که کنارش درج می‌کنید. اگر آیتم‌ها را با index پیدا می‌کنید، `List<T>` سریع‌تر است — linked list locality cache را از دست می‌دهد و دسترسی با index `O(n)` است.

## Queue&lt;T&gt;

> [!quote] تعریف
> کلاس **`Queue<T>`** collectionی از objectها به ترتیب **اول‌ورود، اول‌خروج (FIFO)** است. وقتی مفید است که می‌خواهید **عناصر را به ترتیب مشخص پردازش کنید**.

### متدهای اصلی `Queue<T>`

| متد | کار |
| ------ | ---- |
| **`Enqueue(T)`** | عنصری به **انتهای** صف اضافه می‌کند. |
| **`Dequeue()`** | عنصر در **ابتدا** را **حذف و برمی‌گرداند**. |
| **`Peek()`** | عنصر در ابتدا را **بدون حذف** برمی‌گرداند. |
| **`TrimExcess()`** | ظرفیت را با تعداد عناصر هم‌اندازه می‌کند. |

```csharp
var queue = new Queue<string>();
queue.Enqueue("first");
queue.Enqueue("second");
string next = queue.Dequeue();     // "first"
```

## Stack&lt;T&gt;

> [!quote] تعریف
> کلاس **`Stack<T>`** collectionی از objectها به ترتیب **آخر‌ورود، اول‌خروج (LIFO)** است. وقتی مفید است که می‌خواهید عناصر را در **برعکس ترتیبی که اضافه شدند** پردازش کنید.

### متدهای اصلی `Stack<T>`

| متد | کار |
| ------ | ---- |
| **`Push`** | آیتمی به **بالای** پشته اضافه می‌کند. |
| **`Pop`** | آیتم بالای پشته را **حذف و برمی‌گرداند**. |
| **`Peek`** | آیتم بالای پشته را **بدون حذف** برمی‌گرداند. |
| **`CopyTo`** | عناصر پشته را به یک آرایه کپی می‌کند. |
| **`GetEnumerator`** | یک enumerator برای پیمایش پشته برمی‌گرداند. |

```csharp
var undo = new Stack<string>();
undo.Push("typed A");
undo.Push("typed B");
string last = undo.Pop();          // "typed B"
```

## HashSet&lt;T&gt;

> [!quote] تعریف
> کلاس **`HashSet<T>`** collectionی از **objectهای یکتا** است که **ترتیب مشخصی ندارند**. وقتی مفید است که می‌خواهید **مطمئن شوید عناصر یکتا هستند**.

### متدهای اصلی `HashSet<T>`

| متد | کار |
| ------ | ---- |
| **`Add(T item)`** | آیتمی را اضافه می‌کند **اگر از قبل وجود نداشته باشد**. |
| **`UnionWith(IEnumerable<T> other)`** | مجموعه را تغییر می‌دهد تا همهٔ عناصر موجود **در خودش، در مجموعهٔ دیگر، یا هر دو** را داشته باشد. |
| **`IntersectWith(IEnumerable<T> other)`** | مجموعه را تغییر می‌دهد تا فقط عناصر موجود **در هر دو** را داشته باشد. |
| **`ExceptWith(IEnumerable<T> other)`** | مجموعه را تغییر می‌دهد تا فقط عناصر موجود **در خودش و نه در دیگری** را داشته باشد. |

```csharp
var a = new HashSet<int> { 1, 2, 3 };
var b = new HashSet<int> { 3, 4 };

a.UnionWith(b);        // {1,2,3,4}
a.IntersectWith(b);    // {3}
a.ExceptWith(b);       // {1,2}
```

> [!tip] هزینهٔ `Add`
> `HashSet<T>.Add` یک `bool` برمی‌گرداند — `true` اگر آیتم جدید بود. این «اضافه کن فقط اگر یکتاست» را به **یک call واحد `O(1)`** تبدیل می‌کند به‌جای `Contains` + `Add`.

## SortedSet&lt;T&gt;

> [!quote] تعریف
> collectionی که **عناصر یکتا را به‌صورت مرتب‌شده** نگه می‌دارد. به‌شکل یک **ساختار دادهٔ درختی** پیاده‌سازی شده که **جستجو و بازیابی سریع** فراهم می‌کند.

### متدهای اصلی `SortedSet<T>`

| متد | کار |
| ------ | ---- |
| **`Add(T item)`** | آیتم مشخص را اضافه می‌کند. |
| **`Remove(T item)`** | آیتم مشخص را حذف می‌کند. |
| **`Max`** | آیتم **حداکثر** را می‌گیرد. |
| **`Min`** | آیتم **حداقل** را می‌گیرد. |
| **`UnionWith(IEnumerable<T> other)`** | مجموعه را تغییر می‌دهد تا همهٔ عناصر موجود در مجموعه و collection مشخص را داشته باشد. |

> [!info] انتخاب یک set
> **`HashSet<T>`** — سریع‌ترین عضویت، بدون ترتیب.
> **`SortedSet<T>`** — پیمایش مرتب و `Min`/`Max`، با `O(log n)` به ازای هر عمل.

---

**قبلی:** [[26 - Generics and Array Collections]] · **بعدی:** [[28 - LINQ]]

#csharp/collections
