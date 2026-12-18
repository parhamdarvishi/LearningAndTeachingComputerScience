While the AI often writes correct code, it may not always write optimal code.
LLMs don’t inherently do performance analysis; they typically reproduce what is
common in their training data. Therefore, be vigilant about potential
performance issues, especially in critical paths or for large-scale use.
You can even chat with the AI for hints about performance optimization:
What is the complexity of this code? Can it be improved?
This function is slow—any ideas on how to make it faster?
It might not always be right, but it can sometimes give useful suggestions or at
least confirm your thinking.
That said, don’t overoptimize, and don’t optimize prematurely or where it’s not
needed. Sometimes the AI solution is perfectly fine, if the data sizes are small or
the operation infrequent. Use your profiling data to focus on real bottlenecks and
optimize the parts that really need it. The advantage of vibe coding is that you
haven’t spent a ton of time handcrafting code from scratch, so you can afford to
let some noncritical parts be simple and not superoptimized, as long as they
don’t impact user experience or cost. This approach aligns with agile practices:
make it work, then make it fast (if needed).
Here are some areas to cover as you ensure your AI-augmented project runs
efficiently:
Complexity analysis
When the AI generates an algorithm, take a moment to consider its
complexity. Sometimes it will use a brute-force solution where a more
efficient algorithm exists. For example, it might double-sort a list
because it didn’t recall a single-step method, resulting in O(n log n × 2)
where O(n log n) could do (the capital O stands for memory usage). Or it
might use nested loops that make an operation O(n2) when there’s a
known O(n) approach. If you spot something like that, ask for
improvements:
Can we optimize this to avoid nested loops? Perhaps use a set for
lookups.
The AI often will oblige and give a better solution if you hint at the
approach. If not, you might have to implement that part manually.
To identify slow functions, run a profiler or measure execution time of key
code paths with representative or worst-case data. If something is too
slow, you can attempt to optimize manually or with AI assistance:
Optimize this function, which is currently a bottleneck; try to reduce its
complexity.
The AI might restructure the code for performance. Use tests to make
sure it still works.
For critical algorithms, write a small benchmark harness. If AI gives you a
piece of code to, say, compute something, test it against another
approach, or at least measure how it scales with input size. You might
decide to rewrite in a more efficient way if needed.
Memory usage, leaks, and retention
AI-generated solutions might use more memory than necessary: reading
entire files into memory instead of streaming, for example, and thus
holding large data structures. If your use case involves big data, check
needed. For instance, if you need to process millions of records, you’d
want to refactor your AI-generated function loadAllRecords() to process
them in batches or stream from the database.
Also check that the AI-generated code is releasing resources. In
languages like Java or C#, maybe it opens a file or DB connection and
doesn’t close it. In a frontend single-page app, maybe event listeners
aren’t removed, leading to leaks. Tools can help (like Chrome dev tools’
Memory Inspector for frontends or Valgrind for C++ leaks), but often just
reading the code helps. Identify these and fix them. If you see an open
file handle not closed, add a close in a finally block.
Concurrency and parallelism
If you’re using languages that support threads or async, look for places
where the AI code might be single-threaded when it could be parallel. AI
might not automatically use async/await where appropriate, and may not
know to offload a heavy CPU task to a worker thread. Identify such
opportunities. For example, for I/O-bound tasks in Node or Python,
ensure asynchronous usage so that the system doesn’t block. For CPUbound
tasks, maybe the AI can’t help much in code, but you might
decide to implement in a more performant language or offload to a
background job.
Caching
A common performance optimization that AI doesn’t always
automatically add is to cache results of expensive operations. Look at
your code: is it recalculating something repeatedly? If so, implement
caching (either in-memory or using an external cache like Redis). You can
prompt AI:
Add caching to this function to avoid redundant calculations.
It may implement a simple memorization or suggest using a caching
library.
Database query optimization
If your application uses a database, examine the queries the AI creates.
Are they using indexes properly? Perhaps the AI wrote SELECT * where
only a few columns are needed. Or it’s fetching extensive data to filter in
code, creating performance bottlenecks like the N + 1 query problem.
These inefficiencies require optimization by pushing more work to the
database or leveraging proper indexing.
For instance, if the generated code calls findOne repeatedly within a loop,
resulting in multiple database round trips, you can refactor this into a
single batch query using WHERE id IN (...). Similarly, if the AI omitted
index creation in a migration for frequently queried fields, adding those
indexes becomes essential for maintaining acceptable performance. The AI often generates functionally correct but suboptimal database
interactions that require human expertise to identify and resolve.
To illustrate, let’s take an example. Suppose AI writes you a function that merges
two sorted arrays by simply concatenating and sorting the result: (O(n log n))—
even though there’s a known linear algorithm it could be using to merge two
sorted lists (like merge step or merge sort, O(n)). In code review, you realize this
could be a bottleneck for large arrays, so you prompt AI to implement the linear
merge:
Optimize the mergeSortedArrays function to perform the merge in linear
time without using built-in sort.
The AI recognizes this as the classic merge algorithm and writes it. The solution
passes your tests, so congratulations: you gained performance without
sacrificing correctness.
AI-assisted development doesn’t remove the need for performance tuning; it just
shifts when you do that tuning. You’ll often get a correct solution first (which is
extremely valuable), then turn your attention to measuring and optimizing
targeted parts. When you do need to optimize something, the AI can help, as
long as you guide it on what you need.