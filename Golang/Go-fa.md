---
title: Go — متن اصلی
lang: fa
dir: rtl
tags:
  - golang
  - go
  - source
created: 2026-11-15
---

Go

> [!note] دربارهٔ این فایل
> این فایل ترجمهٔ فارسی مطالب منبع اصلی (`Go.md`) است. متن اصلی ترکیبی از انگلیسی و فارسی است (و بخش‌هایی از آن به‌هم‌ریخته/دوبار encode شده بود)؛ در این نسخه **هر جمله به فارسی روان ترجمه شده** و **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند**. بلوک‌های تصویر (picture text) و عبارت‌های انگلیسی اصلی همان‌طور که هستند آمده‌اند.

References ● <u>https://www.geeksforgeeks.org/go-language/go/</u> ● <u>https://go.dev/</u> ● <u>https://github.com/PacktPublishing/Go-for-DevOps</u> ● <u>https://refactoring.guru/</u>

## FlowChart

<!-- Start of picture text -->
Cm >)<br>FALSE<br>TRUE<br>[statements |<br>Cm)<br><!-- End of picture text -->

<!-- Start of picture text -->
Symbols Used for Drawing Flowcharts<br>/__\\<br>Document Start / End >) iret {|<br>¤_ ae) LAVData |<br>/..{stored 7 ¤_ J¤¤<br>\ Data \ MaI put n ual InternalStorage<br>Process ee |<br>Predefined / cem<br><!-- End of picture text -->

Reference: imperative-programming Chapter 1

## Learn Golang

- Backend Developer

- Cloud Developer

- DevOps Engineer

- Platform Engineer

- Distributed Systems

- Security Engineer

- System/Infrastructure Developer

- SRE

<!-- Start of picture text -->
SS: ras. ro ]<br>I\_Wersion Control) _}a| | Fuslomental OF Designign |  csiceeegunibsic| Fundlos | of | ||<br>iL = Clean Code | | | Framework& Libraries | | Parocign& Princisles |<br>| (In Front Stack
<!-- End of picture text -->

**Go History** — ساخته شد در **Google** در سال **2007** توسط Griesemer، Pike و Thompson. اعلام عمومی در 2009، نسخهٔ 1.0 در 2012. نقاط عطف کلیدی شامل **modules** (Go 1.11) و **generics** (Go 1.18) است.

**Go Article (1) Read: Why We Use Go** — <u>https://go.dev/solutions/</u> · <u>https://medium.com/@julienetienne/why-go-the-beneftsi</u>-of-golang-6c39ea6cff7e · <u>https://trio.dev/why-use-golang/</u>

**Go Timeline (History & Growth)** — 2009 ساخته‌شد توسط Google · 2012 انتشار عمومی · 2016 ظهور Kubernetes · 2014 پذیرش Docker · امروز استاندارد cloud-native

**WHY LEARN GO (CAREER FOCUS)** — BACKEND & SYSTEM ROLES · HIGH DEMAND IN CLOUD/DEVOPS · EASY TO LEARN · CROSS-PLATFORM

<!-- Start of picture text -->
┬ر Compiled & Fast }<br>> O Statically Typed )<br>/ |) Readable Syntax<br>&) Strong open-source ecosystem }<br><!-- End of picture text -->

#### Installing

Install By:

- <u>https://go.dev/</u>

- <u>https://go.dev/doc/install</u>

<!-- Start of picture text -->
6 4 0 8 cote *OS Peper renDILe<br>Build simple, secure, scalable systems with ,<br>Go @<br>Companies using Go<br>ep e ee ee 2=<br><!-- End of picture text -->

**Article For Installation and start project Installation**

- <u>https://medium.com/codex/how-to-set-up-a-go-development-environment-67b4b002182e</u>
  Get Start: <u>https://dev.to/markmunyaka/getting-started-with-go-and-the-web-hello-world-nal</u> · <u>https://www.learn-golang.org/en/Hello%2C_World%21</u>

## Code Editors

**Integrated development environment (IDE)**

- Sublime Text (Not Recommended)
- Goland
- VsCode (Code Editor + AI Code Editor)

## Good extension for go

- Error Lens

- GitLens

- REST Client

- Go

- Docker

- Go Doc

- Coderunner

- Go Asm

- CodeSnap

###### Some Package Introduction

###### **Building CLI**

- Cobra (CLI) ● urfave/cli (CLI) ● Bubbletea (TUI) **Web Development**

- net/http Standard

- ● Gin

- Echo

- Fiber

- ● beego

###### **ORM & Db Access**

- pgx

- ● GORM

**Logging**

- ZeroLog

- ● Zap

**Real Time Communication**

- Melody

- ● Centrifugo

#### Some advantage

Golang یک زبان کامپایلری است ● نحوهٔ اجرای کد Golang ● تفاوت زبان اینترپرتری و کامپایلی ● به باینری‌های همون سیستم اجرا می‌شود ●


## Programming Paradigms(الگوها)

این paradigmها رویکردهای متفاوتی به ساختاردهی و طراحی برنامه‌ها ارائه می‌دهند، هر کدام با نقاط قوت و ضعف خودشان بسته به دامنهٔ مسئله و نیازمندی‌ها.

- **Procedural Programming:** در این paradigm، برنامه‌ها حول functionها یا procedureهایی سازمان می‌یابند که روی داده عمل می‌کنند. بر مفهوم procedure callها بنا شده، که در آن functionها...
- **Functional Programming:** این paradigm روی محاسبه به‌شکل ارزیابی functionهای ریاضی تمرکز دارد و از تغییر state و دادهٔ قابل‌تغییر پرهیز می‌کند. functionها شهروندان درجه‌یک‌اند...
- ● **Imperative Programming:** در این paradigm، تمرکز بر مشخص کردن توالی دستورهایی است که state برنامه را تغییر می‌دهند. شامل هم procedural و هم object-oriented programming است.
- **Declarative Programming:** این paradigm بر بیان رفتار مطلوب بدون مشخص کردن صریح گام‌های رسیدن به آن تأکید می‌کند. مثلاً SQL یک زبان declarative است که برای query استفاده می‌شود...
- **Logic Programming:** logic programming شامل تعریف مجموعه‌ای از factها و ruleها و سپس پرسیدن query از یک سامانه برای استنتاج واقعیت‌ها یا رابطه‌های تازه است. Prolog یک زبان محبوب برای logic programming است.
- **Event-Driven Programming:** در این paradigm، برنامه‌ها برای واکنش به eventها طراحی می‌شوند، مثل ورودی کاربر یا eventهای سامانه. در graphical user interfaceها و سامانه‌های real-time رایج است.
- **Concurrent Programming:** این paradigm شامل مدیریت هم‌زمان چند task یا process است، که به برنامه‌ها اجازه می‌دهد از پردازنده‌های multi-core به‌خوبی استفاده کنند و taskها را موازی انجام دهند.
- **Parallel Programming:** مشابه concurrent programming، parallel programming بر تقسیم یک مسئله به taskهای کوچک‌تر که می‌توانند هم‌زمان روی چند پردازنده یا core اجرا شوند تمرکز دارد.
- **Aspect-Oriented Programming (AOP):** AOP مکمل OOP است با اجازه دادن به توسعه‌دهندگان برای ماژولار کردن cross-cutting concernها، مثل logging یا امنیت، به واحدهای جدا به نام «aspects». این به جداسازی بهتر دغدغه‌ها کمک می‌کند.
- **Dataflow Programming:** در این paradigm، محاسبه به‌شکل یک گراف جهت‌دار مدل می‌شود، که nodeها واحدهای پردازشی و یال‌ها وابستگی‌های داده هستند. جریان داده از میان گراف اجرا را تعیین می‌کند.
- **Reactive Programming:** reactive programming بر مدیریت و واکنش به جریان‌ها و eventهای دادهٔ ناهم‌گام تمرکز دارد. به‌ویژه در سناریوهایی که دادهٔ real-time دارند مفید است.

#### Software Design Principle:

**SOLID Principles:** SOLID مخفف Single Responsibility، Open-Closed، Liskov Substitution، Interface Segregation و Dependency Inversion است. این اصول هدفشان این است که طراحی نرم‌افزار را با تمرکز بر جداسازی دغدغه‌ها، modularity و اجزای loosely coupled مقاوم‌تر، مقیاس‌پذیرتر و قابل‌نگهداری‌تر کنند.

**KISS Principle:** KISS مخفف <mark>Keep It Simple, Stupid</mark> است. بر اهمیت <mark>سادگی در طراحی نرم‌افزار</mark> تأکید می‌کند، که به نگهداری، debugging و testing آسان‌تر منجر می‌شود.

**DRY Principle:** DRY مخفف <mark>Don't Repeat Yourself</mark> است. توسعه‌دهندگان نرم‌افزار را تشویق می‌کند از تکرار کد بپرهیزند، که می‌تواند به ناهماهنگی و مسائل نگهداری منجر شود.

**YAGNI Principle:** YAGNI مخفف <mark>You Ain't Gonna Need It.</mark> به توسعه‌دهندگان توصیه می‌کند از <mark>افزودن featureها یا قابلیت‌های غیرلازم</mark> به طراحی نرم‌افزار بپرهیزند، چرا که می‌توانند codebase را پیچیده کنند و هزینهٔ نگهداری را بالا ببرند.

| Go Paradigm | |
|---|---|
| Imperative | بله (اصلی) |
| Procedural | بله |
| Concurrent | بله (خیلی قوی) |
| Object-Oriented | پشتیبانی به سبک خودش |
| Functional | پشتیبانی محدود |

## Golang characters

###### **1. Go is a compiled language**

- کد منبع به یک باینری سریع و مستقل کامپایل می‌شود.

- بدون VM — مستقیماً روی OS اجرا می‌شود.

###### **2. Go is type-safe**

   - از عملیاتی که typeهای ناسازگار را قاطی می‌کنند جلوگیری می‌کند.

   - Strong static type system.

**3. Go is statically typed**

   - typeها در زمان compile بررسی می‌شوند، نه در runtime.

## Golang characters

###### **4. Go has garbage collection**

   - مدیریت خودکار حافظه با یک garbage collector کم‌تأخیر.

**5. Go is built for concurrency**

   - از goroutineها و channelها برای concurrency سبک و با عملکرد بالا استفاده می‌کند.

###### **6. Go is cross-platform**

- با استفاده از GOOS و GOARCH می‌تواند برنامه‌ها را برای Linux، Windows، macOS، ARM و غیره کامپایل کند.

###### **7. Go is simple and minimalistic**

- مشخصات کوچک زبان؛ خواندن و یادگیری‌اش آسان.

- بدون inheritance، بدون generics (تا Go 1.18)، بدون پیچیدگی غیرلازم.

## Golang characters

**8. Go has a rich standard library**

   - packageهای داخلی قوی برای networking، web serverها، رمزنگاری، I/O، testing و غیره.

###### **9. Go is fast**

- عملکردی نزدیک به C.

● دلیل: باینری‌های static کامپایل‌شده، مدیریت کارآمد حافظه، goroutineها.

**10. Go supports automatic dependency management**

   - با go mod، moduleها، versioning و buildهای بازتولیدپذیر را مدیریت می‌کند.

**11. minimized set of keywords, built-in functions, and syntax.**

## Golang characters

###### **11. Go has built-in tooling**

Tools include:

   - go build

   - go test

   - go fmt

   - go vet

   - go run

**12. Go provides good support for parallelism**

   - Goroutineها به‌طور کارآمد روی OS threadها multiplex می‌شوند.

## Golang characters

**13. Go encourages composition over inheritance**

   - بدون inheritance سنتی OOP؛ از interfaceها و struct embedding استفاده می‌کند.

**14. Go produces standalone binaries**

   - خروجی کامپایل‌شده هر چه برای اجرای برنامه لازم است را در بر دارد — بدون dependency بیرونی.

<!-- Start of picture text -->
The commands are:<br>bug start a bug report<br>build compile packages and dependencies<br>clean remove object files and cached files<br>doc show documentation for package or symbol<br>env print Go env<br><!-- End of picture text -->

Go commands


Interpreted vs Compiled

##### **نحوه اجرای کد**

**زبان کامپایلری** ● کد منبع از اجزای **کامپایلر** قبل از اجرا، کل کد منبع توسط **کامپایلر** به **Binary (کد ماشین)** تبدیل می‌شود ● سپس فایل نهایی بدون نیاز به کامپایلر اجرا می‌شود

**مثال:** C, C++, Rust, Go

**زبان اینترپرتری** ● کد خط به خط توسط **Interpreter (مفسر)** خوانده و اجرا می‌شود

● نیازی به تولید فایل اجرایی از قبل نیست

**مثال:** Python, JavaScript, PHP, Ruby

## سرعت اجرا

**کامپایلر: بسیار سریع** ● اجرا می‌شود چون برنامه یک بار تبدیل به کد ماشین شده و مستقیماً CPU توسط اجرا می‌شود **اینترپرتری: کندتر** ● چون در زمان اجرا، مفسر باید خط به خط را تحلیل و اجرا کند

**اینترپرتری: کندتر** ●

##### **زمان توسعه و رفع خطا**

**کامپایلری** ● رفع خطا کندتر است چون هر بار باید کل برنامه کامپایل شود

**اینترپرتری** ● اجرا می‌شود و سریع خطا را همان لحظه می‌بینید

**)( قابل حمل بودن Portability**

**کامپایلری** ● فایل باینری مخصوص یک نوع سیستم عامل/پردازنده کامپایل می‌شود

**مثال:** ● یک برنامه کامپایل شده در ویندوز، روی لینوکس اجرا نمی‌شود **اینترپرتری** ● قابل حمل‌تر: نسبت به بیشتر

● تا زمانی که مفسر زبان روی سیستم باشد، کد قابل اجراست

## امنیت و انتشار

**کامپایلر** ● امنیت بیشتر: سخت تر دی‌کامپایل می‌شود. کد منبع معمولاً فقط فایل اجرایی

**اینترپرتری** ● امنیت کمتر: کد منبع (مثلاً JS، Python) توزیع می‌شود و به راحتی می‌شود مهندسی معکوس کرد

● امنیت کمتر: میزان ریورس کردن تسان تر

<!-- Start of picture text -->
C, C++, Go, Fortran, Pascal<br>bees]<br>"Compiling"<br>Ready to Run!<br><!-- End of picture text -->

Python, PHP, Ruby, JavaScript

<!-- Start of picture text -->
=<br>Ready to Run!<br>«Interpreting»<br>| i =<br><!-- End of picture text -->

image source: quora.com

### Workspace & GoPath

Workspace همان پوشه است که برای هر پروژه سعی می‌شود هر در یک Workspace در واقع . دارید go env بعد از نصب می‌توان این مورد را مشاهده کرد که برای این کار شما نیاز به GoPath در

**محتوای Workspace:** برای مدیریت فایلها و کدهای پروژه: Src برای ذخیره فایلهای غیر اجرایی و کتابخانه های اشتراکی: Pkg (دستور go install)نوشته شده با گولنگ برای ذخیره کردن برنامه های اجرایی: Bin

### Setup Go Environment

Setup in Linux

Setup in windows

Install IDE

## Hello world

1- create Folder

2- command: go mod init helloworld

3- it will create file with .go extension -> main.go

- 4- create main function.

- 5- auto Format in go.

- 6- go build or go run .\main.go

### Fmt package

- Print

● fmt.Print() چاپ معمولی ● fmt.Println() چاپ با خط جدید

   - fmt.Printf() چاپ با فرمت

- **Sprint** :به جای این‌که چیزی را چاپ کند، **String برمی گرداند**

● fmt.Sprint () چاپ معمولی ● fmt.Sprintln() چاپ با خط جدید

● fmt.Sprintf()

● Fprint

- اگر بخواهید خروجی را به جای Console به یک Writer بدهید

- ● Scan

   - fmt.Scan()

   - fmt.Scanln()

   - fmt.Scanf()

#### String in go

A Go string cannot be null/nil. Its zero value is an empty string.

Exercise: List of strings methods.

<!-- Start of picture text -->
%T type of the value smpows<br>i TT main()<br>%d integers fmt .Println<br>%c character name str<br>| fmt.scanf("%s", &name<br>%q quoted characters/string fmt Println<br>R AF<br>%s<br><!-- End of picture text -->

Golang format verb

**Some note around First Project** ● Every code file in Go belongs to a package ● packages define a unit of compiled code. ● Imports are just that: they import code and give you access

#### GOROOT & GOPATH

- **GOROOT and GOPATH are two different environment variables**، و با Go modules مدرن معمولاً لازم نیست GOPATH را دستی مدیریت کنید.

- GOROOT به Go می‌گوید **خود Go SDK کجا نصب است**. مثلاً: C:\Users\Asus\go

- Go می‌داند که fmt بخشی از standard library درون GOROOT است.

- GOPATH مکانی است که Go برای **packageها و ابزارهای دانلود/نصب‌شدهٔ شما** استفاده می‌کند.

#### What is DVCS

###### **DVCS = Distributed Version Control System**

نوعی از **version control system** است که در آن هر توسعه‌دهنده یک **کپی کامل از repository، شامل تاریخچه‌اش، روی کامپیوتر خودش دارد**. **نکته:** Git محبوب‌ترین...

Create Project with go mod vs direct

## What is Package in Go?

در Go (Golang)، یک **package** راهی برای سازمان‌دهی و استفادهٔ مجدد از کد است. یکی از بلوک‌های سازندهٔ اصلی زبان است.

یک **package** یک پوشه است که یک یا چند فایل `.go` در آن است و یک namespace برای قابلیت‌های مرتبط فراهم می‌کند. هر فایل Go دقیقاً به یک package تعلق دارد (بالای فایل با `package <name>` اعلام می‌شود).

**نکته:** هر پوشه یک package دارد و همهٔ فایل‌های `.go` درون همان پوشه باید نام package یکسانی اعلام کنند.


Points:

- **Code organization** — grouping related functionality.

- **Encapsulation** — controlling what is exported (public) vs. unexported (private).

- **Reusability** — allowing other packages to import and use your code.

- **Dependency management** — enabling modular development.

**What is package - part 2**

ایده این است که **واحدهای معنایی قابلیت** را به packageهای مختلف جدا کنیم. **(by Go In Action)**

## Package Naming Convention

- قرارداد نام‌گذاری package شما استفاده از نام پوشه‌ای است که آن را در بر دارد.

- باید نام‌های کوتاه، فشرده و با حروف کوچک استفاده کنید، چون هنگام توسعه زیاد تایپ می‌شوند.

- به یاد داشته باشید که نام یکتا لازم نیست.

### Types of Package

###### **1. main package**

   - باید یک تابع `main()` داشته باشد.

   - به یک باینری اجرایی کامپایل می‌شود.

**2. Library (non-`main`) packages** — کد قابل‌استفادهٔ مجدد فراهم می‌کنند. به‌تنهایی به فایل اجرایی کامپایل نمی‌شوند.

### Package Main

نام package `main` در Go معنای خاصی دارد. به command مربوط به Go می‌گوید که این package **قصد دارد به یک باینری اجرایی کامپایل شود**. همهٔ برنامه‌های اجرایی که در Go می‌سازید باید یک package به نام `main` داشته باشند.

وقتی compiler به package `main` برمی‌خورد باید یک **تابع به نام `main()`** هم پیدا کند؛ وگرنه هیچ باینری ساخته نمی‌شود. تابع `main()` همان نقطهٔ ورود است تا برنامه نقطهٔ شروع نداشته باشد.

## What is Module in Go

در Go، کل پروژه یک module است، که dependencyهایش و هویت آن با `go.mod` مشخص می‌شود.

## Exported vs Unexported

در Go، visibility با **حروف بزرگ/کوچک بودن** تعیین می‌شود:

- functionها، typeها و variableهایی که با **حرف بزرگ** شروع می‌شوند *exported* (public) هستند.

- آن‌هایی که با **حرف کوچک** شروع می‌شوند *unexported* (private) هستند.

```go
func PublicFunc() {}   // exported

func privateFunc() {}  // unexported
```

**نکته:** مثلاً یک تابع می‌تواند مقداری از یک type غیر-exported برگرداند و این مقدار برای هر تابع فراخواننده قابل‌دسترس است، حتی اگر تابع فراخواننده در package متفاوت اعلام شده باشد.

**Import**

شما packageها را با مسیر module آن‌ها import می‌کنید: `import "fmt"` · `import "myapp/utils"`

Or `import ( "myapp/utils", "fmt" )`

#### Remote imports

روند بزرگی برای اشتراک کد از طریق **distributed version control systemها (DVCS)** مثل سایت‌های اشتراکی GitHub، Launchpad و Bitbucket وجود دارد. tooling مربوط به Go پشتیبانی داخلی برای fetch کردن کد منبع از این سایت‌ها دارد.

وقتی برنامه‌ای با این مسیر import build می‌کنید، دستور `go build` در **GOPATH** دنبال این package روی دیسک می‌گردد. این واقعیت که یک URL را نمایندگی می‌کند...

#### init

همهٔ تابع‌های `init` که compiler کشف می‌کند، برنامه‌ریزی می‌شوند تا **پیش از** اجرای تابع `main` اجرا شوند.

تابع‌های `init` برای راه‌اندازی packageها، initialize کردن variableها، یا انجام هر bootstrapping دیگری که پیش از اجرای برنامه لازم دارید عالی‌اند.

## Create a func in go

اگر حرف اول یک متد با حرف کوچک باشد، از `Package` استفاده می‌شود و برعکس اگر حرف اول یک متد بزرگ باشد یعنی می‌تواند در بیرون از package استفاده شود.

پیشنهاد می‌شود که حتماً متدها کامنت داشته باشند.

**Package Go get -u xxxx Go Principles** ● Encourage good software engineering practices ● DRY:Don't Repeat Yourself ● Functions ● Packages ● Package declaration at top of every...

**Comment** — مثل زبان برنامه‌نویسی C#

#### Debug

Run => Start Debugging — F5 — Run the Project in terminal — Run and Debug

<!-- Start of picture text -->
J File Edit Selection View Go Run c<br>an Sart Debusging =<br>wUN<br>un and Debug<br>py<br>stall Aditional Debugger<br><!-- End of picture text -->

**What is Variable?** — متغیر در برنامه‌نویسی یک **قطعهٔ نام‌گذاری نشده در حافظهٔ کامپیوتر است که داده در آن قابل ذخیره‌سازی هستند**. متغیرها در برنامه‌نویسی را می‌توان مثل یک جعبه با نام تصور کرد...


## Variables, Values and Types

● Golang is static type. (یعنی باید دیتا تایپ‌های آن را مشخص نمایید.)

- داخل یک تابع، دستور short assignment یعنی `:=` می‌تواند به‌جای اعلام `var` با type ضمنی به کار رود. (short declaration)

- بیرون از یک تابع، هر دستور با یک keyword شروع می‌شود (`var`، `func` و غیره)، پس ساختار `:=` در دسترس نیست.

   - var x int = 15

   - X := value

- یک واحد ذخیره‌سازی از یک data type خاص

<!-- Start of picture text -->
fmt .Scanf , &name)|<br>bname- ~~~ _<br>T<br>\<br>fiSnname. « q<br>Sconf --- 5 SeamH 414<br>┬د ae<br>tno ee eee<br>name J] «wot is the value?"<br>dbname // «Were is the va<br><!-- End of picture text -->

scanf

#### Zero Value

در Go، همهٔ variableها به **مقدار zero** خود initialize می‌شوند. برای typeهای عددی آن مقدار `0` است؛ برای stringها یک **string خالی**؛ برای booleanها `false`؛ برای pointerها، مقدار zero همان `nil` است.

<!-- Start of picture text -->
for pointers, the zero value is nil.<br><!-- End of picture text -->

### Const

- Constantها مثل variableها اعلام می‌شوند، اما با keyword **`const`**.

- ● Constantها می‌توانند مقدارهای **کاراکتر، string، boolean یا عددی** باشند. ● Constantها **نمی‌توانند** با syntax `:=` اعلام شوند.

## Go Basic Types

● bool

- string

- int  int8  int16  int32  int64

- uint uint8 uint16 uint32 uint64 uintptr

- ● byte // alias for uint8

- rune // alias for int32

- // represents a Unicode code point

- float32 float64

- complex64 complex128

## Go Basic Types - Part 2

مثال variableهایی از چند type را نشان می‌دهد، و همچنین اینکه اعلام variableها می‌تواند در بلوک‌هایی «factored» شود، مثل دستورهای import.

typeهای `int`، `uint` و `uintptr` معمولاً **روی سامانه‌های ۳۲بیتی ۳۲ بیت پهن** و **روی سامانه‌های ۶۴بیتی ۶۴ بیت پهن** هستند. وقتی به یک مقدار صحیح نیاز دارید باید از `int` استفاده کنید **مگر دلیل خاصی** برای استفاده از type عددی با اندازهٔ مشخص یا بدون علامت داشته باشید.

**Very Important:**

Go int = platform-dependent (32 or 64 bits). For fixed size use int32 or int64.

|pe|eee|
|---|---|
|e<br>|ee<br><br>|
|f<br><br>|ae<br><br><br>|
|f<br>|ae<br><br><br>|
||t<br>Both int and uint contain same size, either 32 or 64 bit.|
|fa||Bothintanduintcontainsamesize,either32or64bit.<br><sup>erecta</sup>|

C# integer type VS go integer Types

C# floating type VS go floating Types

### Type conversions in Go

- smaller to bigger

- ● bigger to smaller

- string to int

- int to string

- struct to json

- json to struct

**Note:**

Atoi = ASCII to integer

Itoa = integer to ASCII


## Type conversion

Var1 := 10    //  int

Var2 := 10.5  // int

// illegal

// Var3 := Var1 + Var2

//legal

Var3 := Var1 + int(Var2)  //  Var3 => 20

# Type alias type  aliasName  aliasTo <mark>_</mark> type   float  float64

## Exceptions

- Go **exception handling ندارد**!

- ● به‌جای exceptionها، **errorها** را دارد.

#### Function vs Method

   - یک **function** **مستقل** است

      - به هیچ struct یا type سفارشی‌ای وابسته نیست.

   - یک **method** یک function با یک **receiver** است.

      - receiver این method را به یک type مشخص (struct، alias و غیره) وصل می‌کند.

      - ● methodها راهی برای افزودن رفتار به typeهای تعریف‌شده توسط کاربر فراهم می‌کنند.

- از **method** استفاده کنید وقتی:

   - رفتار متعلق به یک struct/type است

   - **کپسوله‌سازی** می‌خواهید

   - **API یا کتابخانه** طراحی می‌کنید

   - به **interfaceها** نیاز دارید (بسیار مهم در Go)

- از **function** استفاده کنید وقتی:

   - منطق **generic** است

   - به یک type مشخص **گره نخورده**

**وقتی یک function یک receiver دارد، به آن function می‌گویند method.**

## two types of receivers in Go (Methods)

● value receivers

- pointer receivers

**نکته:** پس از اعلام یک type تازه، پیش از اعلام methodها سعی کنید به این پرسش پاسخ دهید: **افزودن یا حذف چیزی از مقدار این type باید مقدار تازه‌ای بسازد یا مقدار موجود را تغییر دهد؟**

## Interface

Polymorphism توانایی نوشتن کدی است که می‌تواند **رفتار متفاوتی** از طریق **پیاده‌سازی typeها** به خود بگیرد. وقتی یک type یک interface را پیاده‌سازی می‌کند، یک دنیای کامل از قابلیت به مقدارهای آن type باز می‌شود.

interfaceها typeهایی هستند که **فقط رفتار را اعلام می‌کنند**. این رفتار هرگز مستقیماً توسط خود type مربوط به interface پیاده‌سازی نمی‌شود، بلکه توسط typeهای تعریف‌شده توسط کاربر...

**interface توضیحی پیرامون**

بیایید این موضوع را با یک مثال پیش بریم. مثلاً فرض می‌کنیم می‌گوییم هر چیزی که قابلیت speak داشته باشد یک speaker است. حالا این چیز می‌تواند انسان یا طوطی باشد. نیازی نیست به صورت ایستا به این موضوع اشاره شود که تایپ انسان دراری در زبان برنامه نویسی go است بلکه همین موضوع...

#### rune

###### References in order:

- <u>htps://go.dev/blog/slicest</u> t

- t

- ● <u>htps://go.dev/blog/stringst</u>

- ● <u>htps://yuminlee2.medium.com/got</u> -string-rune-and-byte-efd2aa6034f6

#### Program initialization

- در Go، `init()` یک **تابع ویژه برای initialize کردن** است. به‌طور خودکار پیش از `main()` اجرا می‌شود.

- چیزهایی را آنجا بگذارید که باید **پیش از شروع کار اصلی برنامه** آماده شوند

###### Type embedding

Go به شما اجازه می‌دهد typeهای موجود را بردارید و هم **گسترش** دهید و هم **تغییر** دهید. این قابلیت برای بازاستفادهٔ کد و برای تغییر رفتار یک type موجود متناسب با یک نیاز تازه مهم است.

### defer

در Go، `defer` زمان‌بندی می‌کند که یک فراخوانی تابع **هنگام بازگشت تابع احاطه‌کننده** اجرا شود.

## Concurrency

Concurrency در Go یعنی توانایی تابع‌ها برای اجرا مستقل از یکدیگر. وقتی یک تابع **به‌شکل goroutine ساخته می‌شود**، به‌عنوان یک **واحد مستقل کار** در نظر گرفته می‌شود که زمان‌بندی می‌شود و سپس روی یک logical processor در دسترس اجرا می‌شود.


###### Standard Library

- برای هر minor release زبان **همیشه وجود دارند**.

- **وعدهٔ backward-compatibility** را رعایت می‌کنند.

- بخشی از فرایند dev، build و release در Go هستند.

- توسط contributorsهای Go **نگهداری و مرور** می‌شوند.

- با هر نسخهٔ تازهٔ زبان **تست و benchmark** می‌شوند.

**نکته:** standard library را روی ماشین توسعه‌تان در پوشهٔ `$GOROOT/src/pkg` می‌توانید پیدا کنید! **نکته:** standard library به‌عنوان بخشی از بستهٔ توزیع Go شما **پیش‌کامپایل** شده است.

**نکته:** فایل‌هایی با پسوند `.a`، که همان archive fileها هستند.

### Logger

برنامه‌های شما باگ دارند، حتی اگر هنوز خودشان را نشان نداده باشند. این ماهیت توسعهٔ نرم‌افزار است. Logging راهی برای **یافتن آن باگ‌ها و دانستن بیشتر** دربارهٔ نحوهٔ کار برنامهٔ شماست.

## HTTP

**HyperText Transfer Protocol (HTTP)** یک پروتکل شبکه برای تبادل داده میان *clientها* و *serverها* است.

**: HTTP کاربرد اصلی**

- HTTP

- هر بار که شما وارد یک وب‌سایت می‌شوید (مثلاً google.com)، مرورگر شما از طریق HTTP به سرور درخواست می‌فرستد

- ، تصاویر، و فایل‌های HTML ارسال می‌کند و سرور نیز پاسخ‌هایی مانند صفحات HTML ارسال می‌کند. دیگر را بازمی‌گرداند

- **Characteristics of HTTP** ● **It is stateless:** یعنی پس از فرستادن یک request به سرور و دریافت پاسخ، نه client و نه server اطلاعاتی دربارهٔ درخواست مبادله‌شده نگه نمی‌دارند.

- ● **It is connectionless:** اتصال HTTP بین client و server باز است. به‌محض دریافت پاسخ توسط client، اتصال بسته می‌شود.

- ● **It is independent** از **media**، یعنی سرور می‌تواند هر mediaای را منتقل کند تا وقتی client و server دربارهٔ تبادل محتوا «توافق» کنند.

- <mark>_</mark> ● Json, Image, xml

**An overview of HTTP:** HTTP یک _<u><mark>protocol</mark></u>_ برای واکشی resourceهایی مثل اسناد HTML است. بنیاد هر تبادل داده در وب است...

<!-- Start of picture text -->
1<br>J<br>Verb + URI + Parameters + Headers<br>Client Server<br>Status Code + payload (optional) + Headers<br>Browser or another 2<br>application<br><
<!-- End of picture text -->

<!-- Start of picture text -->
Scheme W ] Authority / Path ? Query # Fragment<br>f 4 \f VY \f )<br>User info | @ Host | : Port |<br>L NN JX \ A\ J<br><!-- End of picture text -->

URI, URL, and More

### Sample Model Binding to JSON

نوشتهٔ سمت Go یک فیلد ما در Go نامش `ID` است و در JSON هم data type آن `string` هست و در نوع زبان هم data type آن string است. حالاً مقدار نداشته باشد، هنگام تبدیل به JSON می‌شود و اگر خالی باشد...

**fmt.Errorf() VS errors.New()** بیشتر استفاده می‌کنیم زمانی که می‌خواهیم داخل خطا متنی را به صورت فرمت شده نمایش دهیم از fmt.Errorf

برای این موضوع به تمرین WorkWithErrors-008 در سورس آموزشی مراجعه نمایید.

**Switch , break و fallthrough**

بعد از اجرا خارج می‌شود و در go نیز به صورت دیفالت از case نیازی به نوشتن دستور break در زبان go را بنویسید. های بعدی هستید باید fall through صورتی که نمی‌خواهید اجرا شود.

#### iota

ها داشته باشیم که یکی یکی به تن را زمانی استفاده می‌کنیم که می‌خواهیم لیستی از Constant Iota .اضافه شود

Predefined limited values! const( a  =  iota  // a ==  0 b =  iota  // b==  1 c =  iota // c==  2 d // d==  3   (implicitly d = iota) )

<mark>_</mark> Drive Type

### Pointer

● Go has pointers. A pointer holds the memory address of a value. ● The type `*T` is a pointer to a `T` value. Its zero value is nil. Var  p *int

● The `&` operator generates a pointer to its operand. i := 42

P = &i

## Buildin Function in Go (Basic)


###### Basic Functions

- **len()** : طول یک array، slice، string یا map را برمی‌گرداند.

- **cap()** : ظرفیت یک array، slice یا channel را برمی‌گرداند.

- **new()** : حافظه تخصیص می‌دهد و یک pointer به مقدار zero-initialized از type مشخص برمی‌گرداند.

- **make()** : یک slice، map یا channel را initialize و برمی‌گرداند

References: <u>htps://medium.com/@siddharthnarayan/ant</u> -overview-of-gos-built-in-functonsi -84ce2ce9812c

**Buildin Function in Go (Type Conversion)** ● Type Conversion Functions ● **int()** ● **float64()** ● <mark>_</mark> **string()**

**Buildin Function in Go (Error Handling)** — Error Handling Functions: Go مکانیزم‌هایی برای مقابلهٔ مؤثر با خطاهای زمان اجرا ارائه می‌دهد. ● **panic()** :

**Buildin Function in Go (Memory)** — Memory and Pointer Functions ● **new()** : حافظه تخصیص می‌دهد و یک pointer به یک variable با مقدار zero برمی‌گرداند

**Buildin Function in Go (Complex)** — Complex Number Functions: Go تابع‌های built-in برای کار با اعداد مختلط ارائه می‌دهد. ● **complex(real**

#### nil in Go

`nil` در Go مثل `null` است. وقتی مقدار یک متغیر `nil` است یعنی متغیر خالی است و وقتی مقدار متغیری همان nil باشد، پوینتر هم بدون مقدار است و به هیچ چیزی از حافظه اشاره ندارد.

```
range Strings := [ ] string {«hello»,«world»} for  i , s :=  range strings { fmt.Println( i , s) <mark>_</mark> }
```

## Reference Types vs Value Types in GO

**Reference types** در Go مجموعهٔ **slice، map، channel، interface و function** هستند. وقتی variableای از یکی از این typeها اعلام می‌کنید، مقداری که ساخته می‌شود **header value** نامیده می‌شود.

#### Create Value instance vs Create reference instance

Use pointer (&Person{}) when:

   - Struct is large

   - You want to modify it in functions

   - Methods use pointer receivers

   - Performance matters (avoid copying)

- Use value (Person{}) when:

   - Struct is small

   - Immutable-style usage

   - Simpler logic

Create Value instance vs Create reference instance

**&Person{} VS *Person**

- var p *Person → pointer exists, object does NOT

- ● p := &Person{} → pointer exists, object exists ● p := Person{} → object exists, pointer does NOT

#### Script Scenarios

- **Health-check multiple services:** APIها را صدا بزن و سرویس‌های ناسالم را گزارش کن

- ● **Docker container monitor:** containerهای در حال اجرا را بررسی کن ● **Log analyzer:** logها را بخوان و خطاها را پیدا کن

- **Disk-space monitor:** استفاده از دیسک را بررسی و هشدار بده

- **Kubernetes pod checker:** Kubernetes API را query کن

- **Server inventory:** اطلاعات CPU/RAM/OS را جمع کن

- **CI/CD CLI tool:** یک command سفارشی deployment بساز

- **Infrastructure/API agent:** یک agent مانیتورینگ پس‌زمینه اجرا کن

## Object Oriented vs Golang approach

- Encapsulation (در Go در سطح package ممکن است)

- Composition (در Go از طریق embedding ممکن است)

- Polymorphism (در Go از طریق embedding ممکن است)

- Inheritance (Go ارائه نمی‌دهد)

#### How to develop OOP applications?

**روش اول:** ● اسامی مفاهیم دنیای واقعی که معمولاً از متن می‌گویید از ما می‌شنویم (که دامین به ما می‌گوید) **(داستان پروژه brainstorming: روش دوم**

● می‌خواهیم برنامه‌ای برای رستوران بنویسیم، یا برای آموزشگاه یا برای داروخانه یا برای سیستم ورود و خروج. هر موجودیت را در بیارم (Property) ل م...

## OOP

An object in the real world is a **thing**، مثل یک ماشین یا یک شخص، در حالی که یک object در برنامه‌نویسی اغلب چیزی در دنیای واقعی را نمایندگی می‌کند...

Concepts of OOP:


- Encapsulation (کپسوله سازی)

- ● Composition

- ● Aggregation

- Inheritance (وراثت)

- ● Abstraction (انتزاع)

- ● Polymorphism (چند ریختی)

## Abstraction

- .

- این در برنامه‌نویسی، ما از این روش برای مرتب کردن و سازمان‌دهی فکرها و طراحی سیستم استفاده می‌کنیم. یکی از مفاهیم (OOP) اساست.

**مثال:**

«حیوان» یک مفهوم انتزاعی است ● .به‌تنهایی یک موجود مشخص نیست «حیوان» چون خود .هستند (object) نمونه‌های واقعی «گربه»

## Abstraction-Part01

. . " من من مشخص نکردم که چه کسی قرار می کردم شما می دانید منظور من چیست "شخص اگر من بگویم . حیث شخص را توصیف نکردم

## Abstraction-Part02

is about capturing the core idea of an object and ignoring the details or specifics.

C# has the abstract keyword that formalizes this concept. If a class is not explicitly abstract, then it can be described as concrete.

Base or superclasses are often abstract; for example, the superclass Stream is abstract, and its subclasses, like FileStream and MemoryStream, are concrete.

Only concrete classes can be used to create objects; abstract classes can only be used as the base for other classes because they are missing some implementation.

Abstraction is a tricky balance. If you make a class more abstract, more classes will be able to inherit from it, but at the same time there will be fewer implementation details to share.

## Encapsulation-Part01

**Encapsulation means hiding or covering! In C#, encapsulation is achieved by access modifiers!**

ایده کپسوله سازی . در مورد محتوی شی (Encapsulation) شی (Object) است برلی محافظت از تن . نه تنها نگه داشتن آنها، بلکه از آن در اینجا مثال ظرفی از شکل‌ها صدف می‌کند خواهد افتاد

Encapsulation-Part02 By Reference: Encapsulation is the combination of the data and actions that are related to an object. For example, a BankAccount type might have data such as Balance and AccountName as well as actions such as Deposit and Withdraw. When encapsulating, you often want to control what can access those actions and the data, for example, restricting how the internal state of an object can be accessed or modified from the outside.

## Composition

By Refrence : is about what an object is made of. For example, a Car is composed of different parts, such as four Wheel objects, several Seat objects, and an Engine.

## Aggregation

By Reference: is about what an object is made of. For example, a Car is composed of different parts, such as four Wheel objects, several Seat objects, and an Engine.

## Inheritance

By Reference: Inheritance is about reusing code by having a subclass derive from a base or superclass. All functionality in the base class is inherited by and becomes available in the derived class. For example, the base Exception class has members with the same implementation across all exceptions, and the derived SqlException class inherits those members and adds extra members relevant only to SQL database exceptions, like a property for the database connection.

## Polymorphism

###### **The word polymorph means many forms.**

By Reference: is about allowing a derived class to override an inherited action to provide custom behavior.

In C#, there are two kind of polymorphism:

- static polymorphism: determined at compilation time

   - Method overloading

   - Operator overloading

- dynamic polymorphism: determined at runtime

   - Use of the abstract class

## Inheritance (Good or Bad?)

- Talk About DRY !

- Go همچنان object-oriented development دارد، اما بدون سردردهای سنتی.

- ● توسعه‌دهندگان Go صرفاً typeها را **embed** می‌کنند تا قابلیت را بازاستفاده کنند، در یک الگوی طراحی به نام **composition**.

- زبان‌های دیگر هم از composition استفاده می‌کنند، اما اغلب عمیقاً به inheritance گره خورده، که می‌تواند پیچیده و سخت‌استفاده‌اش کند.

## Structs

One thing to understand immediately about Go is that it is more than just an object-oriented programming language. So, there is no way of defining a "class" the same way you would in C#, Java or even Python. Instead, you create structs and call that struct in a method.

## Struct

- struct، که به شما اجازه می‌دهد یک **type ترکیبی** بسازید.

- ● مقدار zero به **همهٔ فیلدهای مختلف** struct اعمال می‌شود.

پیرامون تایپ صادق است اگر ویژگی با حرف کوچک شروع شود همچنان قوانین export در struct

#### Create RestApi

1. Create a folder

2. Run Command « `go mod init folder-name` » 3. User «gin» as Framework -> «htps://github.com/gint -gonic/gin»


## Go Data Structures

- 4 basic type of Data Structures in go:

   - Arrays

   - Slices

   - Maps

   - structs

## Array

- Array : Ordered sequence of elements.

- ● Array : Store fixed number of elements

   - Var myArray [size]type

- Array size is limited. (Array size are static)

- Each element contains the same type, in this case an integer, and can be accessed through a unique index position.

- array is consistent and fast.

- Array are values. (**is not** pointer to first item). So if pass it to func it will send values.

- ● Unlike an array، نیازی به مشخص کردن طول slice هنگام تعریف آن نیست. S := [ ]int or  var array [5]int

## Pointer & Arrays Example

**VS**

two-dimensional arrays

Performance point on array

#### Slice

- Slice : Ordered sequence of elements.

- Manage collections of data

- Built around the concept of dynamic arrays

- Slice : are build on top of arrays and are used much more often than array.

- Slice is a struct that consists of a pointer to an array.

- ● چون slice یک pointer type است، باید اول آن را **make** کنید:

S := make ( [ ]int,n )

#### Debug in GO

1. Set goPath in your OS -> https://go.dev/wiki/SettingGOPATH

2. Install "https://github.com/golang/vscode-go/blob/master/docs/debugging.md# <u>getting-started</u>"

Create Slide (different options) — **1. Using make() Function 8. Composite Literal with new() 2. Using Slice Literal 9. Co…**

#### map , Make

- Map is pointer to runtime.hmap.

- One of the most useful data structures in computer science is the hash table. map[KeyType]ValueType

–  KeyType : Comparable Type (No Slice, Map, Functions)

– ValueType : Any Type

● Define a Map

Var m map [string] int

- Map types are **reference type** like pointers or slices.

M = make(map[string]int)

- The make function allocates and initializes a hash-map data structure and return a map value that point to it.

- A map is a reference type that you're required to make in Go.

- we use the built-in function make to create an unbuffered channel.

## Map

- A map is a data structure that provides you with an unordered collection of key/value pairs.

- ● You store values into the map based on a key. Figure 4.23 shows an example of a key/value pair you may store in your...

- ● Even if you store your key/value pairs in the same order, every iteration over a map could return a different order.

<!-- Start of picture text -->
Map hash table<br>LOB Hash LOB Hash LOB Hash LOB Hash<br>[0] (1] [2] [3] [4] [5] [6] [7]<br>HOB | HOB | HOB | HOB | HOB<br><!-- End of picture text -->

K = Key V = Value E =Empty

Figure 4.24 Simple representation of the internal structure of a map

## Hash Function work

Reference: Go IN Action page 102 to 105

<!-- Start of picture text -->
function —<br>hash functions work<br><!-- End of picture text -->

<mark>_</mark> Create Maps (different options)

#### NIL AND EMPTY SLICES

Sometimes in your programs you may need to declare a nil slice. A nil slice is created by declaring a slice without any initialization.

A nil slice is the most common way you create slices in Go. They can be used with many of the standard library and built-in functions that work with slices.

<!-- Start of picture text -->
Pointer Length Capacity<br>[0] (1] [2] [3] [4]<br>[0] (1] [2] [3]<br>addr 2 4<br>Pointer Length Capacity<br>newSlice :=
<!-- End of picture text -->

Slice Sharing

### Atoi VS ParseInt

در Go برای تبدیل **string به integer** هر دو استفاده می‌شوند و ParseInt فقط به شما کنترل بیشتری روی **سایزها** می‌دهد. پیش بروید

### Goroutine in Go

goroutine یک تابع است که برای اجرای مستقل از توابع دیگر در برنامه راه‌اندازی می‌شود. از keyword مربوط به `go` برای راه‌اندازی و زمان‌بندی goroutineها برای اجرای هم‌زمان استفاده کنید.

### Panic

`panic` یعنی برنامه وارد یک وضعیت **غیرعادی و جدی** شده و نمی‌تواند به شکل عادی ادامه دهد. برای مثال وقتی **configuration خراب است**، برنامه اصلاً نباید بالا بیاید.
