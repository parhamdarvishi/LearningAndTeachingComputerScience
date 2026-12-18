---
title: Async/Thread/Parallel/MultiTasking — متن اصلی
lang: fa
dir: rtl
tags:
  - async
  - source
created: 2026-11-15
---

Async/Thread/Parallel/MultiTasking

### Concurrency

انجام بیش از یک کار در یک زمان. Multithreading

شکلی از concurrency که از چند thread اجرا استفاده می‌کند. Multithreading در thread pool ادامه پیدا می‌کند.

### Process

وقتی یک application را اجرا می‌کنید، مثل یک IDE یا editor، سیستم‌عامل برای آن application **یک process راه می‌اندازد**. می‌توانید یک process را **مثل یک container** در نظر بگیرید که همهٔ **resource**هایی را که یک application در حین اجرا استفاده و نگه می‌دارد در خود دارد.

## قدم به‌به‌قدم برای درک موضوع

● وقتی یک برنامه اجرا می‌کنی — مثلاً VS Code، Chrome، یا یک برنامهٔ Go — سیستم‌عامل برای آن یک **Process** ایجاد می‌کند.
● می‌توانی Process را مثل یک **Container / جعبه** در نظر بگیری که تمام منابع مورد نیاز برنامه داخل آن مدیریت می‌شود.
  - برای مثال: Memory، Handler، Threads
● در Memory دو بخش داریم: یکی برای Code و یکی برای Data.

## قدم به‌به‌قدم برای درک موضوع

● Process فقط memory ندارد و باید بتواند با منابع سیستم‌عامل هم کار کند؛ این منابع شامل Network Socket، File، Device، OS هستند و resource هم به حساب می‌آیند.
● Thread یک مسیر اجرای کد است.
● سیستم‌عامل Threadها را برای اجرا روی CPU زمان‌بندی می‌کند.
● هر Process حداقل یک Thread دارد.
● حال اینجا به نقش OS Scheduler می‌رسیم.

(OS Scheduler) قدم به‌به‌قدم برای درک موضوع

● فرض می‌کنیم کامپیوتر ما ۴ CPU Core دارد.
● Processهای زیادی داریم و بر روی این کامپیوتر process و threadهای زیادی وجود دارد.

<!-- Start of picture text -->
OS — Application
<!-- End of picture text -->

<!-- Start of picture text -->
Go
<!-- End of picture text -->

**نکته:** goroutine در Go برابر thread نیست. یک Scheduler بین application و OS اضافه می‌کند.

### Go Scheduler

- G = Goroutine
- M = Machine / OS Thread
- P = Processor

● این مدل معروف **G-M-P model** است.
● **Concurrency = مدیریت چند کار به صورت هم‌زمان / درهم‌تنیده**
● **Parallelism = اجرای واقعی چند کار در یک لحظه روی چند پردازنده**

مباحث مهم به عنوان تمرین

- blocking syscall
- ● network polling
- ● work stealing
- ● thread parking
- ● scheduler handoff

منبع: <u>https://www.geeksforgeeks.org/operating-systems/process-schedulers-in-operating-system/</u>

Parallel Processing (programming)

انجام کار زیاد با تقسیم آن بین چند thread که هم‌زمان اجرا می‌شوند. Parallel Processing از multithreading استفاده می‌کند.

# IO bound در برابر CPU Bound

IO: انتظار برای network callها، queryهای پایگاه داده، یا عملیات فایل — CPU: پردازش داده، رمزنگاری، یا پردازش تصویر

### application I/O-bound

یک **application I/O-bound** بیشتر وقتش را صرف **انتظار** برای عملیات ورودی/خروجی می‌کند، مثل درخواست‌های شبکه، queryهای پایگاه داده، یا عملیات فایل.

- web server در انتظار پاسخ‌های API
- application در حال query به پایگاه داده
- ● خواندن/نوشتن فایل‌های بزرگ
- ارسال ایمیل
- آپلود/دانلود فایل از ذخیره‌سازی ابری

برنامه‌نویسی هم‌زمان/async اغلب برای applicationهای I/O-bound مفید است.

# application CPU-Bound

یک **application CPU-bound** بیشتر وقتش را صرف محاسبات با processor می‌کند.

- محاسبات ریاضی
- encode ویدیو
- پردازش تصویر
- آموزش مدل machine learning
- رمزنگاری / hashing
- محاسبات دادهٔ بزرگ

Parallelism / چند core پردازنده اغلب برای applicationهای CPU-bound مفید است.

# Thread چیست؟

<mark>«thread» به کوچک‌ترین واحد اجرا درون یک برنامه اشاره دارد.</mark>

# الگوریتم‌ها

● الگوریتم‌های schedule از نوع FIFO
- الگوریتم‌های scheduling SJF
● الگوریتم‌های schedule از نوع Round Robin

برای فهم این موضوع باید بدانیم هر برنامه یک فایل قابل اجراست. در هر process یک thread اصلی داریم و در کنار آن نیز یک GC Thread و یک Finalization Thread به همراه Processor به میان می‌آیند. Program under execution is known as process and thread is basic unit of execution.

هر Thread شامل:

● Thread id
● Program counter
● Register unit
● stack

Async/Await در C#

معرفی‌شده در C# 5.0.

برنامه‌نویسی ناهمگام یک تکنیک برنامه‌نویسی است که به کد اجازه می‌دهد بدون block کردن اجرای thread صداکننده به‌صورت هم‌زمان اجرا شود.

مثال: برنامهٔ ناهمگام

    LongProcess();
    ShortProcess();

    static void LongProcess()
    {
        Console.WriteLine("LongProcess Started");
        //some code that takes long execution time
        System.Threading.Thread.Sleep(4000);   // hold execution for 4 seconds
        Console.WriteLine("LongProcess Completed");
    }

    static void ShortProcess()
    {
        Console.WriteLine("ShortProcess Started");
        //do something here
        Console.WriteLine("ShortProcess Completed");
    }

    static async Task Main(string[] args)
    {
        LongProcess();
        ShortProcess();
    }

    static async void LongProcess()
    {
        Console.WriteLine("LongProcess Started");
        await Task.Delay(4000);   // hold execution for 4 seconds
        Console.WriteLine("LongProcess Completed");
    }

    static void ShortProcess()
    {
        Console.WriteLine("ShortProcess Started");
        //do something here
        Console.WriteLine("ShortProcess Completed");
    }

<mark>کلمه کلیدی await</mark> منتظر متد async می‌ماند تا زمانی که مقداری را برگرداند، بنابراین thread مربوط به برنامه اصلی در آنجا متوقف می‌شود تا زمانی که مقدار بازگشتی را دریافت کند.

<!-- Start of picture text -->
Task<int> result = LongProcess();
ShortProcess();
var val = await result; // wait until get the return value
Console.WriteLine("Result: {0}", val);
Console.ReadKey();

static async Task<int> LongProcess()
{
    Console.WriteLine("LongProcess Started");
    await Task.Delay(4000); // hold execution for 4 seconds
    Console.WriteLine("LongProcess Completed");
    return 10;
}

static void ShortProcess()
{
    Console.WriteLine("ShortProcess Started");
    //do something here
    Console.WriteLine("ShortProcess Completed");
}
<!-- End of picture text -->

Async Task<T>

نوع برگشتی یک متد async باید Task، یا Task<TResult> باشد که در آن TResult را برگرداند، یا void. کلمه کلیدی void معمولاً برای event handler استفاده می‌شود.

async به ما این امکان را می‌دهد که از کلمه کلیدی await در متد استفاده کنیم تا بتوانیم منتظر تکمیل متدهای ناهمگام دیگری باشیم که مقدار بازگشتی متد ما به آن‌ها وابسته است.

ValueTask<T> در برابر Task<T>

## سؤال‌های مصاحبه (منبع)

**تفاوت `Thread.Sleep` و `Task.Delay` در C# چیست؟** `Thread.Sleep` thread جاری را برای مدت مشخصی block می‌کند و اجرای thread را منجمد می‌کند. `Task.Delay` به‌صورت ناهمگام برای مدت مشخصی بدون block کردن thread جاری منتظر می‌ماند و به taskهای دیگر اجازه می‌دهد در این فاصله اجرا شوند. `Task.Delay` در برنامه‌نویسی ناهمگام ترجیح داده می‌شود تا از block کردن resourceها پرهیز شود.

**تفاوت concurrency و parallelism در .NET چیست؟** Concurrency به توانایی یک برنامه برای سروکار داشتن با چند task با مدیریت آن‌ها در بازه‌های زمانی هم‌پوشان اشاره دارد، در حالی که parallelism شامل اجرای هم‌زمان چند task است. در .NET، concurrency با ساختارهایی مثل `async/await` مدیریت می‌شود، و parallelism با multithreading یا Task Parallel Library (TPL) به دست می‌آید.

**multithreading در .NET چطور کار می‌کند و مفاهیم کلیدی پشت آن چیست؟** multithreading در .NET به یک application اجازه می‌دهد چند thread را هم‌زمان اجرا کند. هر thread مستقل اجرا می‌شود، و threadها را می‌توان با کلاس `Thread` یا با کلاس `Task` برای مدیریت سطح‌بالاتر concurrency ساخت.

**کلاس `Task` چیست و چطور multithreading را در .NET ساده می‌کند؟** کلاس `Task` در .NET نمایندهٔ یک عملیات ناهمگام است و multithreading را با مدیریت thread poolها و ارائهٔ abstractionهای سطح‌بالاتر برای اجرای taskها به‌صورت هم‌زمان بدون مدیریت مستقیم threadها ساده می‌کند. کلاس `Task` به‌طور گسترده با الگوی `async/await` استفاده می‌شود.

**مسائل thread safety چیست و چطور در applicationهای .NET می‌توان از آن‌ها پیشگیری کرد؟** مسائل thread safety وقتی رخ می‌دهند که چند thread به resourceهای مشترک بدون همگام‌سازی مناسب دست می‌زنند و به race conditionها یا وضعیت خراب منجر می‌شوند. thread safety با استفاده از مکانیزم‌های همگام‌سازی مثل قفل‌ها (دستور `lock`) یا collectionهای thread-safe تضمین می‌شود.

**تفاوت دستور `lock` و کلاس `Monitor` در .NET چیست؟** دستور `lock` در C# کوتاه‌نویسی کلاس `Monitor` است. هر دو برای همگام‌سازی thread استفاده می‌شوند، اما `Monitor` کنترل بیشتری می‌دهد، مثل تلاش برای ورود به قفل بدون block کردن (`Monitor.TryEnter`) و signaling با `Pulse` یا `PulseAll`.

**deadlock چیست و چطور در multithreading .NET می‌توان از آن پرهیز کرد؟** deadlock وقتی رخ می‌دهد که دو یا چند thread به‌طور نامحدود منتظر resourceهایی هستند که در اختیار یکدیگر است و باعث انجماد برنامه می‌شوند. می‌توان با تضمین ترتیب قفل‌گذاری یکسان، استفاده از timeoutها (`Monitor.TryEnter`)، یا پرهیز از قفل‌های تودرتو از deadlock پرهیز کرد.

**مزایا و معایب استفاده از `Task.Run` برای کد ناهمگام در .NET چیست؟** `Task.Run` برای سپردن کار به thread background مفید است، به‌ویژه taskهای CPU-bound. multithreading را ساده می‌کند اما برای taskهای I/O-bound یا وقتی کنترل دقیق روی threadها لازم است ایده‌آل نیست. استفاده از `Task.Run` برای عملیات I/O-bound می‌تواند به استفادهٔ بی‌مورد از thread pool منجر شود.

**متغیرهای thread-local چیست و چطور در .NET استفاده می‌شوند؟** متغیرهای thread-local داده‌ای را ذخیره می‌کنند که مخصوص هر thread است. در .NET، کلاس `ThreadLocal<T>` برای ساختن متغیرهایی استفاده می‌شود که محلی یک thread هستند و از دسترسی threadهای دیگر جلوگیری می‌کنند.

**async lockها چیست و چطور با `SemaphoreSlim` در .NET پیاده‌سازی می‌شوند؟** async lockها به متدهای ناهمگام اجازه می‌دهند به resourceهای مشترک به‌صورت امن دسترسی پیدا کنند. `SemaphoreSlim` معمولاً برای async locking استفاده می‌شود و اجازه می‌دهد فقط تعداد مشخصی thread در هر لحظه به یک resource دسترسی داشته باشند.

**هدف `async void` چیست و چرا عموماً باید در .NET از آن پرهیز کرد؟** `async void` برای event handlerها در .NET استفاده می‌شود اما عموماً باید از آن پرهیز کرد چون `Task` برنمی‌گرداند، که مدیریت exceptionها و کنترل جریان را دشوار می‌کند. برای متدهایی که انتظار می‌رود ناهمگام برگردند از `async Task` استفاده کنید.

**تفاوت thread foreground و background در .NET چیست؟** threadهای foreground application را تا پایان اجرا زنده نگه می‌دارند، در حالی که threadهای background وقتی همهٔ threadهای foreground تمام شوند خاتمه می‌یابند. در .NET، property `IsBackground` کنترل می‌کند که یک thread foreground باشد یا background.

**چطور threadها را در .NET شروع و متوقف می‌کنید؟** threadها در .NET با متد `Thread.Start()` شروع می‌شوند. اما متد مستقیمی برای توقف thread وجود ندارد. به‌جایش باید مکانیزم لغو cooperative با flagها یا یک `CancellationToken` پیاده‌سازی کنید.

**اولویت threadها در .NET چیست و چطور استفاده می‌شوند؟** اولویت threadها در .NET برای تأثیرگذاری بر ترتیبی که سیستم‌عامل threadها را برای اجرا زمان‌بندی می‌کند استفاده می‌شوند. enum `ThreadPriority` مقادیر `Lowest`، `BelowNormal`، `Normal`، `AboveNormal` و `Highest` را دارد. مهم است بدانید اولویت threadها ترتیب اجرای دقیق را تضمین نمی‌کنند.

**تفاوت دستور `lock` و `Mutex` در .NET چیست؟** دستور `lock` کوتاه‌نویسی `Monitor.Enter/Exit` است و فقط درون یک process کار می‌کند. اما `Mutex` می‌تواند برای همگام‌سازی دسترسی در سراسر چند process استفاده شود، نه فقط threadهای درون یک application.

**تفاوت `Semaphore` و `SemaphoreSlim` در .NET چیست؟** `Semaphore` می‌تواند برای همگام‌سازی در سراسر process استفاده شود، در حالی که `SemaphoreSlim` برای استفادهٔ درون‌process بهینه شده و performance بهتری ارائه می‌دهد. وقتی نیازی به همگام‌سازی در سراسر process ندارید، `SemaphoreSlim` را ترجیح دهید.

**`Task` و `Task<T>` چیست و چطور در برنامه‌نویسی ناهمگام استفاده می‌شوند؟** `Task` نمایندهٔ یک عملیات ناهمگام است که نتیجه برنمی‌گرداند، در حالی که `Task<T>` نمایندهٔ عملیاتی است که نتیجه‌ای از نوع `T` برمی‌گرداند. این کلاس‌ها برای async/await پایه‌ای هستند.

**هدف `ValueTask` در برنامه‌نویسی ناهمگام چیست و کِی باید به‌جای `Task` استفاده شود؟** `ValueTask` جایگزینی struct-محور برای `Task` است که وقتی نتیجه به‌صورت sync موجود است می‌تواند performance را بهبود دهد. باید وقتی استفاده شود که عملیات اکثر اوقات به‌صورت sync کامل می‌شود، چون از تخصیص‌های heap مرتبط با `Task` پرهیز می‌کند.

**`SpinLock` چیست و کِی آن را به مکانیزم‌های قفل‌گذاری سنتی ترجیح می‌دهید؟**
