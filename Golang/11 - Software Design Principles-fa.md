---
title: اصول طراحی نرم‌افزار
lang: fa
dir: rtl
chapter: 11
section: مبانی زبان
tags:
  - golang
  - go
  - solid
  - design
created: 2026-11-15
---

> [!abstract] فصل ۱۱ — مبانی زبان
> چهار سرنام که کد Go را قابل‌نگهداری نگه می‌دارند: **SOLID**، **KISS**، **DRY** و **YAGNI**. standard library مربوط به Go و فرهنگ آن (interfaceهای کوچک، کد صریح) عملاً همین اصول در عمل هستند.

# ۱۱ — اصول طراحی نرم‌افزار

## SOLID

> [!quote] از منبع
> **SOLID** مخفف **S**ingle Responsibility، **O**pen-Closed، **L**iskov Substitution، **I**nterface Segregation و **D**ependency Inversion است. این اصول هدفشان این است که طراحی نرم‌افزار را با تمرکز بر **جداسازی دغدغه‌ها**، **modularity** و اجزای **loosely coupled** مقاوم‌تر، مقیاس‌پذیرتر و قابل‌نگهداری‌تر کنند.

| حرف | اصل | در Go چه شکلی است |
| :-: | --------- | ------------------ |
| **S** | Single Responsibility | یک package / یک type / یک کار — `http.Request` دربارهٔ دیتابیس شما چیزی نمی‌داند |
| **O** | Open-Closed | رفتار را با **interfaceها و embedding** گسترش دهید، نه با ویرایش type اصلی |
| **L** | Liskov Substitution | دو پیاده‌سازی از یک interface باید **قابل‌تعویض** باشند؛ caller نباید اهمیت دهد کدام را دارد |
| **I** | Interface Segregation | interfaceهای کوچک زیاد (`io.Reader`، `io.Writer`، `fmt.Stringer`) به‌جای یک interface چاق |
| **D** | Dependency Inversion | به یک **interface که خودتان صاحبش هستید** وابسته باشید، نه به یک package concrete |

```go
// Dependency inversion, Go style: the consumer defines the interface.
type UserStore interface {
    ByID(ctx context.Context, id string) (User, error)
}

type Service struct { store UserStore }   // depends on the abstraction
func NewService(s UserStore) *Service { return &Service{store: s} }
```

## KISS

> [!quote] از منبع
> **KISS** مخفف **Keep It Simple, Stupid** است. بر اهمیت **سادگی در طراحی نرم‌افزار** تأکید می‌کند، که به **نگهداری، debugging و testing** آسان‌تر منجر می‌شود.

> [!example] KISS در Go
> - یک حلقهٔ `for` را به یک pipeline generic هوشمندانه ترجیح دهید.
> - یک زنجیرهٔ صریح `if err != nil { return err }` را به یک framework خطای سفارشی ترجیح دهید.
> - وقتی تفاوت کوچک است، standard library را به یک dependency ترجیح دهید.

## DRY

> [!quote] از منبع
> **DRY** مخفف **Don't Repeat Yourself** است. توسعه‌دهندگان نرم‌افزار را تشویق می‌کند از **تکرار کد** بپرهیزند، که می‌تواند به **ناهماهنگی و مسائل نگهداری** منجر شود.

> [!warning] DRY یک تبصرهٔ Go-شکل دارد
> standard library مربوط به Go اضافه می‌کند:
> - **کمی کپی‌کردن بهتر از کمی dependency است.**
> - **تکرار بسیار ارزان‌تر از abstraction اشتباه است.**
>
> تکرار سه خط در دو package ایرادی ندارد. گره‌زدن دو package به هم با یک helper مشترک «محض احتیاط» دارد.

## YAGNI

> [!quote] از منبع
> **YAGNI** مخفف **You Ain't Gonna Need It** است. به توسعه‌دهندگان توصیه می‌کند از **افزودن featureها یا قابلیت‌های غیرلازم** به طراحی نرم‌افزار بپرهیزند، چرا که می‌توانند **codebase را پیچیده کنند** و **هزینهٔ نگهداری را بالا ببرند**.

> [!tip] YAGNI اندازهٔ interface را تعیین می‌کند
> لایه‌های `Repository`، `Factory` و `Strategy` را «برای آینده» از پیش نسازید. type concrete را بنویسید؛ interface را **وقتی پیاده‌سازی دومی واقعاً ظاهر شد** (معمولاً وقتی test double را می‌نویسید) استخراج کنید.

## اعمال هر چهار با هم

```text
        ┌── KISS ──────────────► smallest thing that works
        │
Design ─┼── YAGNI ─────────────► do not build the future today
        │
        ├── DRY ───────────────► no duplicated logic (but copy > wrong abstraction)
        │
        └── SOLID ─────────────► small interfaces, one reason to change
```

> [!success] standard library مربوط به Go به‌عنوان case study
> `io.Reader` / `io.Writer` **تک‌کاربردی**اند (S، I)، پیاده‌سازی‌ها **قابل‌تعویض**اند (L)، رفتار جدید از **wrapping** می‌آید (O)، و مصرف‌کننده‌ها دقیقاً interfaceی را که لازم دارند اعلام می‌کنند (D). این SOLID است بدون تشریفات.

---

**قبلی:** [[10 - Programming Paradigms]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Hello World]]

#go/foundations/design
