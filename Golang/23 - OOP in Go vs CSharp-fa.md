---
title: OOP در Go در برابر CSharp
lang: fa
dir: rtl
chapter: 23
section: طراحی و Data Structureها
tags:
  - golang
  - go
  - oop
  - structs
  - interface
created: 2026-11-15
---

> [!abstract] فصل ۲۳ — طراحی و Data Structureها
> Go **object-oriented است بدون اینکه class-oriented باشد**. encapsulation، composition و polymorphism را به شما می‌دهد — و عمداً **inheritance را رد می‌کند**. این فصل چهار ستون را می‌پیماید، سپس نشان می‌دهد چطور یک سرویس REST کوچک را با **structها و Gin** مدل کنید.

# ۲۳ — OOP در Go در برابر CSharp

## چهار ستون، نسخهٔ Go

> [!quote] از منبع
> - **Encapsulation** — در Go در **سطح package** ممکن است
> - **Composition** — در Go از طریق **embedding** ممکن است
> - **Polymorphism** — در Go از طریق **interfaceها** ممکن است
> - **Inheritance** — Go **ارائه نمی‌دهد**

| ستون | سازوکار C# | سازوکار Go |
| ------ | ------------ | ------------ |
| Encapsulation | `private`، `internal`، `public` | **حروف بزرگ/کوچک** + مرزهای package |
| Composition | فیلدهایی از type دیگر | **Struct embedding** (method promotion) |
| Polymorphism | `virtual` / `abstract` / interfaceها | **interfaceهای ضمنی** |
| Inheritance | `class : Base` | ❌ **در دسترس نیست** — از composition استفاده کنید |

## چطور اپلیکیشن‌های OOP را توسعه دهیم؟

> [!quote] از منبع (ترجمه‌شده) — دو روش
> **روش ۱:** **اسم‌ها** را شناسایی می‌کنیم — مفاهیم دنیای واقعی که **domain** به ما می‌گوید — و آن‌ها را از آنچه domain expert می‌گوید یاد می‌گیریم.
>
> **روش ۲:** **طوفان فکری روی داستان پروژه.**

> [!quote] از منبع (ترجمه‌شده) — گام‌ها
> - فرض کنید می‌خواهیم برنامه‌ای برای یک **رستوران**، یک **مدرسه**، یک **داروخانه**، یا یک **سامانهٔ check-in / check-out** بنویسیم. هر **entity** را استخراج کنید.
> - بعد از اینکه entityها را داشتید، نوبت استخراج **propertyهای** هر entity است.
> - هر سامانهٔ عملیاتی propertyهای خودش را دارد.
> - میان entityها، دنبال چیزی بگردید که property شما را **یکتا** کند — مثلاً یک **کد ملی** برای افراد.
> - سپس **relationshipها** میان entityها.
> - گاهی **خودِ یک فرایند** به‌عنوان entity در نظر گرفته می‌شود (مثلاً یک entity به نام **term** در یک سامانهٔ آموزشی).

```text
   real world                       Go model
   ──────────                       ────────
   "a customer orders food"    →    type Customer struct
                                    type Order    struct
                                    type MenuItem struct
                                    Order.CustomerID  → relationship
                                    Order.ID          → unique identity
```

> [!tip] اول entity، بعد رفتار
> اول **structها** را بنویسید (داده)، بعد **methodها** را اضافه کنید (رفتار)، سپس **interfaceها** را در نقطه‌ای که واقعاً به polymorphism نیاز دارید تعریف کنید. Go این ترتیب را پاداش می‌دهد؛ C# اغلب برعکس را تشویق می‌کند.

## Objectها — مفهوم

> [!quote] از منبع
> یک شیء در دنیای واقعی یک **چیز** است، مثل یک ماشین یا یک شخص، در حالی که یک شیء در برنامه‌نویسی اغلب چیزی در دنیای واقعی را نمایندگی می‌کند، مثل یک **محصول** یا **حساب بانکی** — اما می‌تواند چیزی **انتزاعی‌تر** هم باشد.

> [!quote] از منبع — مفاهیم OOP
> - **Encapsulation** — کپسوله سازی
> - **Composition**
> - **Aggregation**
> - **Inheritance** — وراثت
> - **Abstraction** — انتزاع
> - **Polymorphism** — چند ریختی

## Abstraction

> [!quote] از منبع (ترجمه‌شده)
> این تکنیکی است که در برنامه‌نویسی برای **سازمان‌دهی افکارمان و طراحی سامانه** استفاده می‌کنیم. یکی از **بنیان‌های اصلی** برنامه‌نویسی شیءگرا (OOP) است.

> [!example] مثال: مفهوم انتزاعی «حیوان»
> - **«Animal»** یک **مفهوم انتزاعی** است.
> - **«Animal» به‌تنهایی یک موجود عینی نیست.**
> - اما **«cat»** و **«dog»** **نمونه‌های واقعی (object)** از آن هستند.


> [!quote] بخش ۰۱ — آزمایش فکری «person» (ترجمه‌شده)
> اگر بگویم **«یک شخص»** — می‌دانید چه می‌گویم. مشخص نکردم **کدام** شخص. حتی شخص را توصیف نکردم: مرد یا زن، بلند یا کوتاه. شاید شخص مشخصی را تصور کرده باشید، اما **لازم نیست بدانم چه کسی را تصور کردید**، چون مفهوم «person» را می‌فهمید. افراد واقعی کافی می‌شناسید و با آن‌ها به‌قدر کافی تعامل داشته‌اید تا مفهوم انتزاعی «person» را بگیرید.
>
> استفاده از abstraction یعنی به‌جای یک **مثال مشخص**، بر **ویژگی‌های اساسی** چیزها تمرکز می‌کنیم. **مدل ذهنی** شما از یک شخص ممکن است یک نام، جنسیت و قد داشته باشد، اما احتمالاً شامل عطر، طعم یا تزئین **نیست** — این‌ها اگر در حال توصیف یک **کوکی** بودم معنا داشتند، اما ویژگی یک شخص نیستند. این همان کاری است که همیشه در گفتگو می‌کنیم: **به‌طور خودکار آنچه بی‌اهمیت یا نامرتبط است را حذف می‌کنیم**.
>
> abstraction یعنی ایده یا مفهوم «person»، **جدای از هر نمونهٔ مشخص**. و این **در قلب برنامه‌نویسی شیءگراست**، چون دقیقاً همان کاری است که وقتی یک **کلاس** می‌سازیم انجام می‌دهیم: برای هر شخص تک‌تک که در برنامه لازم دارم تعریف کنم کلاس جداگانه نمی‌سازم.

> [!quote] بخش ۰۲ — تعریف رسمی (انگلیسی، از منبع)
> Abstraction دربارهٔ **گرفتن ایدهٔ هسته‌ای یک شیء و نادیده گرفتن جزئیات یا مشخصات** است.
>
> C# keyword مربوط به `abstract` را دارد که این مفهوم را رسمی می‌کند. اگر یک کلاس صریحاً abstract نباشد، می‌توان آن را **concrete** توصیف کرد.
>
> کلاس‌های پایه یا superclass اغلب abstract هستند؛ مثلاً superclass یعنی `Stream` abstract است، و subclassهایش مانند `FileStream` و `MemoryStream` **concrete** هستند.
>
> فقط کلاس‌های **concrete** می‌توانند برای ساختن object استفاده شوند؛ کلاس‌های **abstract** فقط می‌توانند به‌عنوان پایهٔ کلاس‌های دیگر استفاده شوند، چون **بخشی از پیاده‌سازی را ندارند**.

> [!warning] abstraction یک توازن است
> از منبع: *اگر یک کلاس را انتزاعی‌تر کنید، کلاس‌های بیشتری می‌توانند از آن ارث ببرند، اما در همان حال **قابلیت کمتری برای به اشتراک گذاشتن** خواهد بود.*

> [!info] abstraction در Go
> Go keyword مربوط به `abstract` **ندارد**. abstraction با **interfaceها** (رفتار خالص، بدون پیاده‌سازی) به‌همراه **typeهای غیر-exported** (پیاده‌سازی پنهان، interface کوچک exported) بیان می‌شود:
>
> ```go
> type Shape interface { Area() float64 }     // the abstraction
>
> type circle struct{ r float64 }             // hidden implementation
> func (c circle) Area() float64 { return math.Pi * c.r * c.r }
>
> func NewCircle(r float64) Shape { return circle{r: r} }   // factory returns the abstraction
> ```

## Encapsulation

> [!quote] از منبع
> **Encapsulation یعنی پنهان کردن یا پوشاندن!** در C#، encapsulation با **access modifierها** به دست می‌آید.

> [!quote] از منبع (ترجمه‌شده)
> ایدهٔ encapsulation دربارهٔ **محتوای یک شیء** است — نه فقط نگه داشتن داده درون آن، بلکه **محافظت** از آن. ما **صفات (داده)** یک شیء را همراه با **methodهایی** که روی آن داده کار می‌کنند، در یک واحد (class) **بسته‌بندی** می‌کنیم.
>
> مثال یک ظرف **شکل‌ها** این‌جا صادق است: اگر همه به همه چیز دسترسی داشتند چه می‌شد؟

> [!quote] بخش ۰۲ — از مرجع
> Encapsulation **ترکیب داده و کنش‌های** مرتبط با یک شیء است. مثلاً type `BankAccount` ممکن است داده‌ای مثل `Balance` و `AccountName` داشته باشد، به‌همراه کنش‌هایی مثل `Deposit` و `Withdraw`. هنگام encapsulation، اغلب می‌خواهید **کنترل کنید چه چیزی می‌تواند به آن کنش‌ها و داده دسترسی داشته باشد** — مثلاً محدود کردن اینکه state داخلی یک شیء از بیرون چطور قابل‌دسترسی یا تغییر است.

```go
package account

type Account struct {
    ID      string   // exported  — anyone may read
    balance int64    // unexported — only this package may touch it
}

func (a *Account) Deposit(n int64) error {
    if n <= 0 { return errors.New("amount must be positive") }
    a.balance += n                       // invariant enforced in one place
    return nil
}

func (a *Account) Balance() int64 { return a.balance }   // read-only accessor
```

> [!info] واحد encapsulation در Go **package** است، نه class
> keyword مربوط به `private` وجود ندارد: یک identifier با حرف کوچک برای هر فایلی **در همان package** قابل‌مشاهده است. یعنی مرز دسترسی شما همان packageی است که طراحی می‌کنید — به همین دلیل کد Go packageهای کوچک و متمرکز را ترجیح می‌دهد.


## Composition و Aggregation

> [!quote] Composition — از مرجع
> Composition دربارهٔ **اینکه یک شیء از چه ساخته شده** است. مثلاً یک `Car` از بخش‌های مختلف ساخته شده، مثل چهار شیء `Wheel`، چند شیء `Seat` و یک `Engine`.

> [!quote] Aggregation — از مرجع
> Aggregation هم دربارهٔ **اینکه یک شیء از چه ساخته شده** است. مثلاً یک `Car` از بخش‌های مختلف ساخته شده، مثل چهار شیء `Wheel`، چند شیء `Seat` و یک `Engine`.

> [!info] Composition در برابر aggregation
> | | Composition | Aggregation |
> | -- | ----------- | ----------- |
> | عمر | اجزا **با** کل می‌میرند | اجزا از کل **بیشتر عمر می‌کنند** |
> | مالکیت | قوی («owns a») | ضعیف («uses a») |
> | در Go | فیلد value: `Engine Engine` | فیلد pointer: `Owner *Customer` |

```go
// Composition — the car owns its engine (value field)
type Engine struct{ Horsepower int }

type Car struct {
    Engine                       // embedded: composition
    Wheels [4]Wheel              // owned parts
    Owner  *Customer             // aggregation: the customer exists independently
}
```

## Inheritance

> [!quote] از منبع
> Inheritance دربارهٔ **بازاستفادهٔ کد** است با داشتن یک subclass که از یک کلاس پایه یا superclass مشتق می‌شود. همهٔ قابلیت‌های کلاس پایه **به ارث می‌رسد توسط** و در دسترس کلاس مشتق قرار می‌گیرد.
>
> مثلاً کلاس پایهٔ `Exception` عضوهایی با همان پیاده‌سازی در همهٔ exceptionها دارد، و کلاس مشتق `SqlException` آن عضوها را به ارث می‌برد و عضوهای اضافه‌ای می‌افزاید که فقط برای exceptionهای مربوط به دیتابیس SQL مرتبط‌اند — مثل یک property برای اتصال دیتابیس.

> [!quote] از منبع — inheritance (خوب یا بد؟)
> - دربارهٔ **DRY** صحبت کنید!
> - Go همچنان **توسعهٔ شیءگرا را انجام می‌دهد، اما بدون سردردهای سنتی**.
> - توسعه‌دهندگان Go صرفاً **typeها را embed می‌کنند** تا قابلیت را بازاستفاده کنند، در یک الگوی طراحی به نام **composition**.
> - زبان‌های دیگر هم از composition استفاده می‌کنند، اما اغلب **عمیقاً به inheritance گره خورده**، که می‌تواند پیچیده و سخت‌استفاده‌اش کند. در Go، **typeها از typeهای کوچک‌تر ترکیب می‌شوند**، برخلاف مدل‌های سنتی مبتنی بر inheritance.

```csharp
// C# — inheritance
class Exception            { public virtual string Message { get; } }
class SqlException : Exception { public string ConnectionString { get; set; } }
```

```go
// Go — composition + interfaces instead
type TimeoutError struct{ Op string; D time.Duration }
func (e TimeoutError) Error() string { return e.Op + " timed out" }

var err error = TimeoutError{Op: "query", D: time.Second}   // satisfies `error` implicitly
```

> [!tip] معامله
> Inheritance **بازاستفاده** به شما می‌دهد اما پایه و مشتق را گره می‌زند («fragile base class»). Embedding بازاستفاده با ساختار **صریح** می‌دهد: می‌توانید کل type را در یک صفحه بخوانید، و هیچ رفتار پنهانی از یک grandparent نیست.

## Polymorphism

> [!quote] از منبع
> **کلمهٔ polymorph یعنی چند شکل.**
>
> Polymorphism به یک کلاس مشتق اجازه می‌دهد یک کنش ارث‌برده‌شده را **override** کند تا **رفتار سفارشی** ارائه دهد.
>
> در C#، دو نوع polymorphism وجود دارد:
> - **Static polymorphism** — تعیین‌شده در زمان **کامپایل**: method overloading، operator overloading.
> - **Dynamic polymorphism** — تعیین‌شده در زمان **اجرا**: استفاده از **abstract class**.

| C# | Go |
| -- | -- |
| `virtual` / `override` | اعلام دوبارهٔ method روی type بیرونی (embedding) |
| method overloading | ❌ **بدون overloading** — از پارامتر variadic یا نام‌های متفاوت استفاده کنید |
| operator overloading | ❌ **پشتیبانی نمی‌شود** |
| `abstract class` + `override` | interface + ارضای ضمنی |
| `IEquatable<T>`، `IComparable<T>` | متدهای `Equal`، `Less` (یا `slices.SortFunc`) |

```go
// Dynamic polymorphism in Go: the behaviour is chosen at run time.
type Notifier interface{ Notify(msg string) error }

type EmailNotifier struct{}
func (EmailNotifier) Notify(m string) error { fmt.Println("email:", m); return nil }

type SlackNotifier struct{}
func (SlackNotifier) Notify(m string) error { fmt.Println("slack:", m); return nil }

func Alert(n Notifier, m string) { _ = n.Notify(m) }   // works for any implementation
```


## Structها

> [!quote] از منبع
> یک چیز که باید بی‌درنگ دربارهٔ Go بفهمید این است که **بیشتر از فقط یک زبان برنامه‌نویسی شیءگراست**. پس **هیچ راهی برای تعریف «class»** به همان شکلی که در C#، Java یا حتی Python می‌کنید وجود ندارد. به‌جایش، **struct** می‌سازید و آن struct را در یک **method** صدا می‌زنید.

```go
type User struct {
    ID    string
    Name  string
    Email string
}

// The "class body" is spread over methods with a receiver.
func (u User) DisplayName() string {
    if u.Name == "" { return u.Email }
    return u.Name
}
```

| کلاس C# | struct در Go |
| -------- | --------- |
| `class User { … }` | `type User struct { … }` |
| constructor | `func NewUser(...) *User` (قرارداد) |
| propertyها | فیلدها + methodهای accessor |
| methodها درون کلاس | methodها با یک receiver، معمولاً در همان فایل |
| reference `null` | مقدار zero / `*User == nil` |

### Zero value و قواعد export روی structها

> [!quote] از منبع
> - `struct` به شما اجازه می‌دهد یک **type ترکیبی** بسازید.
> - **مقدار zero** به **همهٔ فیلدهای مختلف** struct اعمال می‌شود.

> [!quote] از منبع (ترجمه‌شده)
> درون یک `struct`، اگر فیلدی با حرف **کوچک** شروع شود، قواعد **export** همچنان بر آن اعمال می‌شوند.

```go
type User struct {
    ID    string   // exported   → visible/JSON-visible outside the package
    email string   // unexported → invisible outside the package, ignored by encoding/json
}

var u User            // {ID:"" email:""} — every field at its zero value
fmt.Println(u == User{})   // true — structs are comparable if all fields are comparable
```

> [!warning] مقایسهٔ structها
> یک struct با `==` قابل مقایسه است **فقط اگر هر فیلد قابل مقایسه باشد**. structی که فیلد `[]byte`، `map` یا `func` دارد قابل مقایسه نیست — از `reflect.DeepEqual` یا یک `Equal` سفارشی استفاده کنید.

## ساخت یک REST API

> [!example] سه گام منبع
> 1. **یک پوشه بسازید**
> 2. دستور **`go mod init folder-name`** را اجرا کنید
> 3. از **Gin** به‌عنوان framework استفاده کنید → [github.com/gin-gonic/gin](https://github.com/gin-gonic/gin)

```go
// main.go — a complete Gin REST service
package main

import (
    "net/http"
    "github.com/gin-gonic/gin"
)

type Todo struct {
    ID    string `json:"id"`
    Title string `json:"title"`
}

func main() {
    r := gin.Default()

    todos := map[string]Todo{}

    r.GET("/todos", func(c *gin.Context) {
        list := make([]Todo, 0, len(todos))
        for _, t := range todos { list = append(list, t) }
        c.JSON(http.StatusOK, list)
    })

    r.POST("/todos", func(c *gin.Context) {
        var t Todo
        if err := c.ShouldBindJSON(&t); err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
            return
        }
        todos[t.ID] = t
        c.JSON(http.StatusCreated, t)
    })

    r.Run(":8080")
}
```

> [!note] model binding به JSON (از منبع، ترجمه‌شده)
> فیلد ما در Go نامش **`ID`** است و data type آن **`string`** است، و data type در JSON هم `string` است. در JSON به‌شکل **`id`** نوشته می‌شود. پس اگر struct tag بگوید `id`، فیلد به `id` نگاشت می‌شود، و اگر مقداری نداشته باشد — یعنی خالی باشد — هنگام تبدیل به JSON **omitted** می‌شود. این موضوع **struct tag** هم نامیده می‌شود.

```go
type Product struct {
    ID    string  `json:"id"`
    Name  string  `json:"name"`
    Price float64 `json:"price,omitempty"`   // omitted when zero
    Note  string  `json:"-"`                 // never serialised
}
```

> [!tip] struct tagهایی که واقعاً استفاده خواهید کرد
> `json:"name"`، `json:",omitempty"`، `json:"-"`، `db:"column"`، `validate:"required,email"`، `xml:"name"`. آن‌ها فقط **metadata رشته‌ای** هستند که با reflection خوانده می‌شوند — compiler نادیده‌شان می‌گیرد، پس یک غلط تایپی در زمان اجرا بی‌صدا شکست می‌خورد.

---

**قبلی:** [[22 - Value vs Reference Types and Pointers]] · **فهرست:** [[00 - Index]] · **بعدی:** [[24 - Data Structures - Arrays, Slices and Maps]]

#go/design/oop
