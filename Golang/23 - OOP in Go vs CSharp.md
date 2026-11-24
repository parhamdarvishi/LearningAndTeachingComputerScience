---
title: OOP in Go vs CSharp
chapter: 23
section: Design and Data Structures
tags:
  - golang
  - go
  - oop
  - structs
  - interface
created: 2026-11-15
---

> [!abstract] Chapter 23 — Design and Data Structures
> Go is **object-oriented without being class-oriented**. It gives you encapsulation, composition and polymorphism — and deliberately **refuses inheritance**. This chapter walks the four pillars, then shows how to model a small REST service with **structs and Gin**.

# 23 — OOP in Go vs CSharp

## The four pillars, Go edition

> [!quote] From the source
> - **Encapsulation** — possible on the **package level** in Go
> - **Composition** — possible through **embedding** in Go
> - **Polymorphism** — possible through **interfaces** in Go
> - **Inheritance** — Go **does not provide** it

| Pillar | C# mechanism | Go mechanism |
| ------ | ------------ | ------------ |
| Encapsulation | `private`, `internal`, `public` | **Capitalisation** + package boundaries |
| Composition | fields of another type | **Struct embedding** (method promotion) |
| Polymorphism | `virtual` / `abstract` / interfaces | **Implicit interfaces** |
| Inheritance | `class : Base` | ❌ **not available** — use composition |

## How to develop OOP applications?

> [!quote] From the source (translated) — two methods
> **Method 1:** We identify the **nouns** — the real-world concepts the **domain** tells us about — and we learn them from what the domain expert says.
>
> **Method 2:** **Brainstorming the project story.**

> [!quote] From the source (translated) — steps
> - Suppose we want to write a program for a **restaurant**, a **school**, a **pharmacy**, or a **check-in / check-out system**. Extract every **entity**.
> - After you have the entities, it is time to extract the **properties** of each entity.
> - Every operational system has its own properties.
> - Among the entities, look for something that makes your property **unique** — for example a **national ID** for people.
> - Then the **relationships** between the entities.
> - Sometimes a **process itself** is treated as an entity (for example a **term** entity in an educational system).

```text
   real world                       Go model
   ──────────                       ────────
   "a customer orders food"    →    type Customer struct
                                    type Order    struct
                                    type MenuItem struct
                                    Order.CustomerID  → relationship
                                    Order.ID          → unique identity
```

> [!tip] Entity-first, then behaviour
> Write the **structs** first (data), then add **methods** (behaviour), then define the **interfaces** at the point where you actually need polymorphism. Go rewards this order; C# often encourages the reverse.

## Objects — the concept

> [!quote] From the source
> An object in the real world is a **thing**, such as a car or a person, whereas an object in programming often represents something in the real world, such as a **product** or **bank account** — but it can also be something more **abstract**.

> [!quote] From the source — concepts of OOP
> - **Encapsulation** — کپسوله سازی
> - **Composition**
> - **Aggregation**
> - **Inheritance** — وراثت
> - **Abstraction** — انتزاع
> - **Polymorphism** — چند ریختی

## Abstraction

> [!quote] From the source (translated)
> This is a technique we use in programming to **organise our thoughts and design the system**. It is one of the **main foundations** of object-oriented programming (OOP).

> [!example] Example: the abstract concept "animal"
> - **"Animal"** is an **abstract concept**.
> - **"Animal" on its own is not a concrete being.**
> - But **"cat"** and **"dog"** are **real instances (objects)** of it.

> [!quote] Part 01 — the "person" thought experiment (translated)
> If I say **"a person"** — you know what I mean. I did not specify **which** person. I did not even describe the person: man or woman, tall or short. You may have pictured a specific person, but **I do not need to know the person you pictured**, because you understand the concept of "person". You know enough real people and have interacted with enough of them to grasp the abstract concept "person".
>
> Using abstraction means that, instead of a **specific example**, we focus on the **essential features** of things. Your **mental model** of a person may have a name, gender and height, but probably does **not** include perfume, taste or decoration — those would make sense if I were describing a **cookie**, but they are not properties of a person. This is what we always do in conversation: we **automatically drop what is unimportant or irrelevant**.
>
> Abstraction means the idea or concept of "person", **separate from any particular instance**. And this is **at the heart of object-oriented programming**, because it is exactly what we do when we build a **class**: I do not create a separate class for every single person I need to define in the program.

> [!quote] Part 02 — formal definition (English, from the source)
> Abstraction is about **capturing the core idea of an object and ignoring the details or specifics**.
>
> C# has the `abstract` keyword that formalises this concept. If a class is not explicitly abstract, it can be described as being **concrete**.
>
> Base or superclasses are often abstract; for example, the superclass `Stream` is abstract, and its subclasses, like `FileStream` and `MemoryStream`, are **concrete**.
>
> Only **concrete** classes can be used to create objects; **abstract** classes can only be used as the base for other classes, because they are **missing some implementation**.

> [!warning] Abstraction is a balance
> From the source: *if you make a class more abstract, more classes will be able to inherit from it, but at the same time there will be **less functionality to share**.*

> [!info] Abstraction in Go
> Go has **no `abstract` keyword**. Abstraction is expressed with **interfaces** (pure behaviour, no implementation) plus **unexported types** (hidden implementation, exported small interface):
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

> [!quote] From the source
> **Encapsulation means hiding or covering!** In C#, encapsulation is achieved by **access modifiers**.

> [!quote] From the source (translated)
> The idea of encapsulation is about the **contents of an object** — not only keeping the data inside, but **protecting** it. We **bundle** an object's **attributes (data)** together with the **methods** that work on that data, in the same unit (class).
>
> The example of a container of **shapes** applies here: what would happen if everyone had access to everything?

> [!quote] Part 02 — by reference
> Encapsulation is the **combination of the data and the actions** related to an object. For example, a `BankAccount` type might have data such as `Balance` and `AccountName`, as well as actions such as `Deposit` and `Withdraw`. When encapsulating, you often want to **control what can access those actions and the data** — for example, restricting how the internal state of an object can be accessed or modified from the outside.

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

> [!info] Go's encapsulation unit is the **package**, not the class
> There is no `private` keyword: a lowercase identifier is visible to every file **in the same package**. That means your access boundary is the package you design — which is why Go code favours small, focused packages.

## Composition and Aggregation

> [!quote] Composition — by reference
> Composition is about **what an object is made of**. For example, a `Car` is composed of different parts, such as four `Wheel` objects, several `Seat` objects and an `Engine`.

> [!quote] Aggregation — by reference
> Aggregation is also about **what an object is made of**. For example, a `Car` is composed of different parts, such as four `Wheel` objects, several `Seat` objects and an `Engine`.

> [!info] Composition vs aggregation
> | | Composition | Aggregation |
> | -- | ----------- | ----------- |
> | Lifetime | parts **die with** the whole | parts **outlive** the whole |
> | Ownership | strong ("owns a") | weak ("uses a") |
> | In Go | value field: `Engine Engine` | pointer field: `Owner *Customer` |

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

> [!quote] From the source
> Inheritance is about **reusing code** by having a subclass derive from a base or superclass. All functionality in the base class is **inherited by**, and becomes available in, the derived class.
>
> For example, the base `Exception` class has members with the same implementation across all exceptions, and the derived `SqlException` class inherits those members and adds extra members relevant only to SQL database exceptions — like a property for the database connection.

> [!quote] From the source — inheritance (good or bad?)
> - Talk about **DRY**!
> - Go still does **object-oriented development, but without the traditional headaches**.
> - Go developers simply **embed types** to reuse functionality, in a design pattern called **composition**.
> - Other languages use composition, but it is often **deeply tied to inheritance**, which can make it complicated and difficult to use. In Go, **types are composed of smaller types**, in contrast to traditional inheritance-based models.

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

> [!tip] The trade-off
> Inheritance gives you **reuse** but couples base and derived ("fragile base class"). Embedding gives you reuse with **explicit** structure: you can read the whole type in one screen, and there is no hidden behaviour from a grandparent.

## Polymorphism

> [!quote] From the source
> **The word polymorph means many forms.**
>
> Polymorphism allows a derived class to **override** an inherited action to provide **custom behaviour**.
>
> In C#, there are two kinds of polymorphism:
> - **Static polymorphism** — determined at **compilation** time: method overloading, operator overloading.
> - **Dynamic polymorphism** — determined at **run** time: use of the **abstract class**.

| C# | Go |
| -- | -- |
| `virtual` / `override` | re-declare the method on the outer type (embedding) |
| method overloading | ❌ **no overloading** — use variadic params or distinct names |
| operator overloading | ❌ **not supported** |
| `abstract class` + `override` | interface + implicit satisfaction |
| `IEquatable<T>`, `IComparable<T>` | `Equal`, `Less` methods (or `slices.SortFunc`) |

```go
// Dynamic polymorphism in Go: the behaviour is chosen at run time.
type Notifier interface{ Notify(msg string) error }

type EmailNotifier struct{}
func (EmailNotifier) Notify(m string) error { fmt.Println("email:", m); return nil }

type SlackNotifier struct{}
func (SlackNotifier) Notify(m string) error { fmt.Println("slack:", m); return nil }

func Alert(n Notifier, m string) { _ = n.Notify(m) }   // works for any implementation
```

## Structs

> [!quote] From the source
> One thing to understand immediately about Go is that it is **more than just an object-oriented programming language**. So there is **no way of defining a "class"** the same way you would in C#, Java or even Python. Instead, you create **structs** and call that struct in a **method**.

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

| C# class | Go struct |
| -------- | --------- |
| `class User { … }` | `type User struct { … }` |
| constructor | `func NewUser(...) *User` (convention) |
| properties | fields + accessor methods |
| methods inside the class | methods with a receiver, usually in the same file |
| `null` reference | zero value / `*User == nil` |

### Zero value and export rules on structs

> [!quote] From the source
> - `struct` allows you to create a **composite type**.
> - The **zero value** applies to **all the different fields** in the struct.

> [!quote] From the source (translated)
> Inside a `struct`, if a field starts with a **lowercase** letter, the **export** rules still apply to it.

```go
type User struct {
    ID    string   // exported   → visible/JSON-visible outside the package
    email string   // unexported → invisible outside the package, ignored by encoding/json
}

var u User            // {ID:"" email:""} — every field at its zero value
fmt.Println(u == User{})   // true — structs are comparable if all fields are comparable
```

> [!warning] Comparing structs
> A struct is comparable with `==` **only if every field is comparable**. A struct with a `[]byte`, `map` or `func` field cannot be compared — use `reflect.DeepEqual` or a custom `Equal`.

## Create a REST API

> [!example] The three steps from the source
> 1. **Create a folder**
> 2. Run the command **`go mod init folder-name`**
> 3. Use **Gin** as the framework → [github.com/gin-gonic/gin](https://github.com/gin-gonic/gin)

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

> [!note] Model binding to JSON (from the source, translated)
> Our field in Go is named **`ID`** and its data type is **`string`**, and the data type in JSON is also `string`. It is written as **`id`** in JSON. So if the struct tag says `id`, the field is mapped to `id`, and if it has no value — i.e. it is empty — it is **omitted** when converting to JSON. This topic is also called **struct tags**.

```go
type Product struct {
    ID    string  `json:"id"`
    Name  string  `json:"name"`
    Price float64 `json:"price,omitempty"`   // omitted when zero
    Note  string  `json:"-"`                 // never serialised
}
```

> [!tip] Struct tags you will actually use
> `json:"name"`, `json:",omitempty"`, `json:"-"`, `db:"column"`, `validate:"required,email"`, `xml:"name"`. They are just **string metadata** read by reflection — the compiler ignores them, so a typo fails silently at run time.

---

**Prev:** [[22 - Value vs Reference Types and Pointers]] · **Index:** [[00 - Index]] · **Next:** [[24 - Data Structures - Arrays, Slices and Maps]]

#go/design/oop
