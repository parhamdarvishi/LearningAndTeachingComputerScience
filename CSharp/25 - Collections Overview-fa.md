---
title: مرور Collectionها
lang: fa
dir: rtl
chapter: 25
section: Collectionها
tags:
  - csharp
  - collections
  - generics
created: 2026-11-14
---

> [!abstract] فصل ۲۵ — Collectionها
> کل **باغ‌وحش collectionها** در C#، و چطور بر اساس **نحوهٔ جستجوی آیتم‌ها** انتخاب کنید.

# ۲۵ — مرور Collectionها

| # | Collection | خانواده |
| :-: | ---------- | ------ |
| ۱ | **`Array`** | ثابت‌اندازه، generic |
| ۲ | **`ArrayList`** | غیر-generic |
| ۳ | **`List<T>`** | generic |
| ۴ | **`LinkedList<T>`** | generic |
| ۵ | **`Queue<T>`** | generic |
| ۶ | **`Stack<T>`** | generic |
| ۷ | **`SortedSet<T>`** | generic |
| ۸ | **`SortedDictionary<TKey,TValue>`** | generic |
| ۹ | **`SortedList<TKey,TValue>`** | generic |
| ۱۰ | **`Dictionary<TKey,TValue>`** | generic |
| ۱۱ | **`NameValueCollection`** | غیر-generic، کلید رشته‌ای |
| ۱۲ | **`ConcurrentBag<T>`** | thread-safe |
| ۱۳ | **`ConcurrentQueue<T>`** | thread-safe |
| ۱۴ | **`ConcurrentStack<T>`** | thread-safe |
| ۱۵ | **`ConcurrentDictionary<TKey,TValue>`** | thread-safe |

## Generic در برابر غیر-generic

> [!info] دو دنیا
> **Generic:** `List<T>`، `Dictionary<TKey,TValue>`، `SortedList<,>`، `Stack<T>`، `Queue<T>`، `HashSet<T>`.
> **غیر-generic:** `ArrayList`، `Hashtable`، `SortedList`، `Stack`، `Queue` — همه‌چیز را به‌شکل `object` نگه می‌دارند، پس هر خواندن به cast و یک مقدار value type boxed نیاز دارد.

| | Generic | غیر-generic |
| --- | ------- | ----------- |
| Type safety | ✅ زمان compile | ❌ cast در زمان اجرا |
| Boxing | ندارد | دارد (value typeها) |
| Performance | بهتر | بدتر |
| مثال | `List<int>` | `ArrayList` |

> [!danger] در کد جدید از collectionهای غیر-generic استفاده نکنید
> `ArrayList`، `Hashtable` و امثالشان برای سازگاری با .NET 1.x هستند. معادل‌های generic را استفاده کنید.

## Collection بر اساس عمل — چطور آیتم‌ها را پیدا می‌کنید

این مفیدترین راه انتخاب است:

| آیتم‌ها را پیدا می‌کنید با… | استفاده کنید |
| --------------------- | --- |
| **index** — یک موقعیت در دنباله | `List<T>`، `Array` |
| **key** — یک شناسهٔ یکتا | `Dictionary<TKey,TValue>`، `SortedDictionary<,>` |
| **عضویت در مجموعه** — «آیا در collection هست؟» | `HashSet<T>`، `SortedSet<T>` |
| **ترتیب صف** — اول وارد، اول خارج | `Queue<T>`، `ConcurrentQueue<T>` |
| **ترتیب پشته** — آخر وارد، اول خارج | `Stack<T>`، `ConcurrentStack<T>` |

```csharp
var byIndex = new List<string> { "a", "b" };
string first = byIndex[0];                          // index

var byKey = new Dictionary<int, string> { [1] = "Frodo" };
string name = byKey[1];                             // key

var members = new HashSet<int> { 1, 2, 3 };
bool has2 = members.Contains(2);                    // membership

var fifo = new Queue<string>(); fifo.Enqueue("first");   // queue
var lifo = new Stack<string>(); lifo.Push("last");       // stack
```

## برگهٔ تقلب پیچیدگی

| Collection | دسترسی با index | دسترسی با key | درج / حذف | جستجو |
| ---------- | --------------- | ------------- | --------------- | ------ |
| `Array` | **O(1)** | — | ❌ ثابت‌اندازه | O(n) / O(log n) مرتب |
| `List<T>` | **O(1)** | — | O(n) وسط، amortised O(1) در انتها | O(n) |
| `LinkedList<T>` | O(n) | — | **O(1)** در node معلوم | O(n) |
| `Dictionary<,>` | — | **O(1)** میانگین | O(1) میانگین | O(1) میانگین |
| `SortedDictionary<,>` | — | O(log n) | O(log n) | O(log n) |
| `HashSet<T>` | — | O(1) میانگین | O(1) میانگین | **O(1)** میانگین |
| `SortedSet<T>` | — | O(log n) | O(log n) | O(log n) |
| `Queue<T>` / `Stack<T>` | O(n) | — | **O(1)** در انتها | O(n) |

> [!tip] انتخاب پیش‌فرض
> با **`List<T>`** برای دنباله‌ها، **`Dictionary<TKey,TValue>`** برای lookupها، و **`HashSet<T>`** برای یکتایی شروع کن. فقط وقتی profiler گفت به ساختار تخصصی‌تر برو.

صفحه‌های با جزئیات: [[26 - Generics and Array Collections]] · [[27 - Linked, Queue, Stack and Set Collections]].

---

**قبلی:** [[24 - Extension Methods]] · **بعدی:** [[26 - Generics and Array Collections]]

#csharp/collections
