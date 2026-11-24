





Async/Thread/Parallel/MultiTasking 

### Concurrency 

Doing more than one thing at a time. Multithreading 

A form of concurrency that use multiple threads of execution. Multithreading lives on in the thread pool. 



### Process 

When you run an application, such as an IDE or editor, the operating system **starts a process** for the application. You can think of a process **like a container** that holds all the **resources** an application uses and maintains as it runs. 



## قدم به قدم برای درک موضوع 

. ایجاد می کند **Process** خودت را اجرا می کنی، سیستم عامل برای آن یک  یا برنامه یGoوقتی مثًالVS Code، Chrome<sup>�</sup> ● . در نظر بگیری که تمام منابع مورد نیاز برنامه داخل آن مدیریت می شود **/جعبهContainer** را مثل یک می توانیProcess ● برای مثالMemory، Handler، Threads ○ 

و یکی برایData  دو بخش داریم: یکی برایCode درMemory ● 



## قدم به قدم برای درک موضوع 

ندارد و باید بتواند با منابع سیستم عامل هم کار کند که این منابع شاملFile ،Network Socket ، Device ، OS  فقطmemoryProcess ● . هم هستresources 



. یک مسیر اجرای کد استThread ● . زمان بندی می کند  ها را برای اجرا رویCPU سیستم عاملThread ● . دارد  حداقل یکThreadProcess ● . میرسیم حال اینجا به نقشOS Scheduler ● 

)( قدم به قدم برای درک موضوعOS Scheduler 

. داردCPU Core فرض میکنیم کامپیوتر ما4 ● . های زیادی داریم و بر روی این کامپیوتر وProcess ● 





<!-- Start of picture text -->
Os<br>Application<br>|<br><!-- End of picture text -->



<!-- Start of picture text -->
Go<br><!-- End of picture text -->

**اضافه می کند  وOS  بینapplication  یکScheduler ,  نیستGo  برابرThreadgoroutine :نکته** 

### Go Scheduler 

- G = Goroutine 

- M = Machine / OS Thread 

- P = Processor 

. است **G-M-P model** این مدل معروف ● **Concurrency = مدیریت چند کار به صورت همزمان/درهم تنیده** ● **Parallelism = اجرای واقعی چند کار در یک لحظه روی چند پردازنده** ● 



بحث های مهم به عنوان تمرین 

- blocking syscall 

- ● network polling ● work stealing ● thread parking ● scheduler handoff :لت **ا** مق 

- <u>htps://www.geeksforgeeks.org/operatt ngi</u> -systems/process-schedulers-in-operatngi -system/ 

Parallel Processing(programming) 

Doing lots of work by dividing it up among multiple threads that run concurrency. Parallel Processing use multithreading. 



# IO bound vs CPU Bound 

IO: awaiting network calls, database queries, or file operations CPU: Data processing, encryption, or image processing 



### IO bound application 

An **I/O-bound application** spends most of its time **waiting** for input/output operations such as network requests, database queries, or file operations. 

- Web server waiting for API responses 

- Application querying a database 

- ● Reading/writing large files 

- Sending emails 

- Uploading/downloading files from cloud storage 

Concurrency/async programming is often useful for I/O-bound applications. 

# CPU-Bound Application 

A **CPU-bound application** spends most of its time performing calculations using the processor. 

- Mathematical calculations 

- Video encoding 

- Image processing 

- Machine-learning model training 

- Encryption/hashing 

- Large data computations 

Parallelism/multiple CPU cores is often useful for CPU-bound applications. 

# What is Thread? 

<mark>"thread" refers to the smallest unit of execution within a program.</mark> 



# Algorithms 

● FIFO schedule algorithms 

- SJF scheduling algorithms 

● Round Robin schedule algorithms 



این موضوع باید بدانیم که هر برنامه یک فایل قابل اجراست و اینجا برای فهم .به میان می آیند Processor و یک GC Thread اصلی داریم و در کنار آن نیز یک Thread در هر پراسس ما . داریم Finization thread Program under execution is known as process and thread is basic unit of execution. 

:شامل Thread هر 

Thread id ● 

Program counter ● Register unit ● stack ● 

Async/Await in C# 

introduced in C# 5.0. 

Asynchronous programming is a programming technique that allows code to be executed concurrently without blocking the execution of the calling thread. 



Example: Asynchronous Program 

LongProcess(); ShortProcess(); static void LongProcess() : Console.WriteLine("LongProcess Started"); //some code that takes long execution time System. Threading. Thread.Sleep(400@); // hold execution for 4 seconds onsole.WriteLine("LongProcess Completed”); } static void ShortProcess() { Console.WriteLine("ShortProcess Started"); //do something here Console.WriteLine("ShortProcess Completed"); } 

static async Task Main(string[] args) : LongProcess(); ShortProcess(); } static async void LongProcess() ; Console.WriteLine("LongProcess Started"); await Task.Delay(4@0@); // hold execution for 4 seconds Console.WriteLine("LongProcess Completed"); 

} static void ShortProcess() { Console.WriteLine("ShortProcess Started”); //do something here Console.WriteLine("ShortProcess Completed"); } 

<mark>مربوط thread بنابراین .می ماند تا زمانی که مقداری را برگرداند async منتظر متد</mark> **<mark>await کلمه کلیدی</mark>** <mark>. به برنامه اصلی در آنجا متوقف می شود تا زمانی که مقدار بازگشتی را دریافت کند</mark> 



<!-- Start of picture text -->
Task<int> result = LongProcess();<br>ShortProcess();<br>var val = await result; // wait untile get the return value<br>Console.WriteLine("Result: {@}", val);<br>} Console.ReadKey();<br>| static asyne Taskeint> LongProcess()<br>‘<br>Console.WriteLine("LongProcess Started");<br>await Task.Delay(4@@8); // hold execution for 4 seconds<br>Console.WriteLine("LongProcess Completed");<br>return 10;<br>}<br>static void ShortProcess()<br>§<br>Console.WriteLine("ShortProcess Started");<br>//do something here<br>Console.WriteLine("ShortProcess Completed”);<br>;<br><!-- End of picture text -->

Async Task<T> 

<mark>نوع TResult را برگرداند، که در آن Task<TResult<   یا void</mark> ، <mark>Task باید async یک متد .است async برگشتی متد</mark> 

<mark>. event handler void کلیدی کلمه شود می استفاده برای</mark><sup>7</sup> <mark>لمعمو</mark> ا <mark>بازگشتی نوع در متد استفاده کنیم تا await به ما این امکان را می دهد که از کلمه کلیدی async مقدار به که باشیم هایی متد سایر برای ناهمگام متد تکمیل منتظر بتوانیم . بازگشتی وابسته هستند</mark> 

<mark>_</mark> ValueTask<T> vs Task<T> 

What is the difference between ‘Thread.Sleep‘ and ‘Task.Delay‘ in C#? ‘Thread.Sleep‘ blocks the current thread for a specified duration, freezing the execution of the thread. ‘Task.Delay‘ asynchronously waits for a specified duration without blocking the current thread, allowing other tasks to run in the meantime. ‘Task.Delay‘ is preferable in asynchronous programming to avoid blocking resources. 



What is the difference between concurrency and parallelism in .NET? 

Concurrency refers to the ability of a program to deal with multiple tasks by managing them in overlapping periods of time, whereas parallelism involves executing multiple tasks simultaneously. In .NET, concurrency is managed through constructs like ‘async/await‘, and parallelism can be achieved using multithreading or the Task Parallel Library (TPL). 



How does multithreading work in .NET, and what are the key concepts behind it? 

Multithreading in .NET allows an application to execute multiple threads simultaneously. Each thread runs independently, and threads can be created using the ‘Thread‘ class or through the 

‘Task‘ class for higher-level concurrency management. 



What is the ‘Task‘ class, and how does it simplify multithreading in .NET? 

The ‘Task‘ class in .NET represents an asynchronous operation and simplifies multithreading by managing thread pools and providing higher-level abstractions for running tasks concurrently without directly managing threads. The ‘Task‘ class is used extensively with the ‘async/await‘ pattern. 



What are thread safety issues, and how can they be prevented in .NET applications? Thread safety issues occur when multiple threads access shared resources without proper synchronization, leading to race conditions or corrupted state. Thread safety can be ensured by using synchronization mechanisms like locks (‘lock‘ statement) or by using thread-safe collections. 



What is the difference between the ‘lock‘ statement and ‘Monitor‘ class in .NET? 

The ‘lock‘ statement in C# is a shorthand for the ‘Monitor‘ class. Both are used for thread synchronization, but ‘Monitor‘ provides more control, such as trying to enter a lock without blocking (‘Monitor.TryEnter‘) and signaling with ‘Pulse‘ or ‘PulseAll‘. 



What is a deadlock, and how can it be avoided in .NET multithreading? 

A deadlock occurs when two or more threads are waiting indefinitely for resources held by each other, causing the program to freeze. Deadlocks can be avoided by ensuring a consistent locking order, using timeouts (‘Monitor.TryEnter‘), or avoiding nested locks. 



What are the advantages and disadvantages of using ‘Task.Run‘ for asynchronous code in .NET? ‘Task.Run‘ is useful for offloading work to a background thread, especially CPU-bound tasks. It simplifies multithreading but is not ideal for I/O-bound tasks or when fine control over threads is required. Using ‘Task.Run‘ for I/O-bound operations can result in unnecessary thread pool usage. 



What are thread-local variables, and how are they used in .NET? 

Thread-local variables store data that is specific to each thread. In .NET, the ‘ThreadLocal<T>‘ class is used to create variables that are local to a thread, preventing access from other threads and avoiding synchronization issues. 



What are async locks, and how can you implement them using ‘SemaphoreSlim‘ in .NET? 

Async locks allow asynchronous methods to safely access shared resources. ‘SemaphoreSlim‘ is commonly used for async locking, allowing only a specified number of threads to access a resource at the same time. 



What is the purpose of ‘async void‘, and why should it generally be avoided in .NET? 

‘async void‘ is used for event handlers in .NET but should generally be avoided because it does not return a ‘Task‘, making it difficult to handle exceptions and manage control flow. Use ‘async Task‘ for methods that are expected to return asynchronously. 



What is the difference between a foreground and a background thread in .NET? 

Foreground threads keep the application alive until they finish execution, while background threads are terminated when all foreground threads finish. In .NET, the ‘IsBackground‘ property controls whether a thread is foreground or background. 



How do you start and stop threads in .NET? 

Threads in .NET are started using the ‘Thread.Start()‘ method. However, there is no direct method to stop a thread. Instead, you should implement a cooperative cancellation mechanism using flags or a ‘CancellationToken‘. 



What are thread priorities in .NET, and how are they used? 

Thread priorities in .NET are used to influence the order in which the operating system schedules threads for execution. The ‘ThreadPriority‘ enum has values such as ‘Lowest‘, ‘BelowNormal‘, ‘Normal‘, ‘AboveNormal‘, and ‘Highest‘. It is important to note that thread priorities do not guarantee exact execution order. 



What is the difference between the ‘lock‘ statement and ‘Mutex‘ in .NET? 

The ‘lock‘ statement is a shorthand for ‘Monitor.Enter/Exit‘ and works only within a single process. A ‘Mutex‘, on the other hand, can be used to synchronize access across multiple processes, not just threads within the same application. 



What is the difference between ‘Semaphore‘ and ‘SemaphoreSlim‘ in .NET? 

‘Semaphore‘ can be used for cross-process synchronization, while ‘SemaphoreSlim‘ is optimized for in-process use and provides better performance. ‘SemaphoreSlim‘ should be preferred when you 

do not need to synchronize across processes. 



What are ‘Task‘ and ‘Task<T>‘, and how are they used in asynchronous programming? 

‘Task‘ represents an asynchronous operation that does not return a result, while ‘Task<T>‘ represents an operation that returns a result of type ‘T‘. These classes are fundamental for async/await 



What is the purpose of ‘ValueTask‘ in asynchronous programming, and when should it be used instead of ‘Task‘? 

‘ValueTask‘ is a struct-based alternative to ‘Task‘ that can improve performance when the result is available synchronously. It should be used when the operation completes synchronously most of the time, as it avoids heap allocations associated with ‘Task‘. 



What is a ‘SpinLock‘, and when would you prefer it over traditional locking mechanisms? 



