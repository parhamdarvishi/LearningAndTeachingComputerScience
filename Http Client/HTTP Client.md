





HTTP Client & Resiliency 



<!-- Start of picture text -->
[HttpGet(Name = "DirectHttpClient")]]|<br>public evnc Task<IActionResult> DirectHttpClient()<br>:<br>using var client = new HttpClient();<br>client.BaseAddress = new Uri("https://api.restful-api.dev");<br>var products = await client.GetFromJsonAsync<List<Product>>($"objects");<br>return Ok(products);<br>}<br><!-- End of picture text -->

Simple Way 



<!-- Start of picture text -->
{<br>using var client = _factory.CreateClient("restful");<br>var products = await client.GetFromJsonAsync<List<Product>>($"objects");<br>return Ok(products);<br>3<br>builder.Services.AddHttpClient("restful", (serviceProvider, client) =><br>{<br>client .BaseAddress = new Uri("https://api.restful-api.dev");<br>Dr<br><!-- End of picture text -->

With HttpClient Name 



<!-- Start of picture text -->
client.BaseAddress = new Uri("https://api.restful-api.dev");<br>ra)8<br>builder. Services. AddHttpClient<ProductService>((serviceProvider, client) =><br>{<br>client.BaseAddress = new Uri("https://api.restful-api.dev");<br>DH<br><!-- End of picture text -->

With HttpClient Type 

## **long-lived** VS **short-lived** 

refer to the lifespan of the HttpClient instance and how it's managed in your application. This distinction is important because it affects performance, resource usage, and reliability of your HTTP calls. 



## Short-lived HttpClient 

**Definition:** Creating a new HttpClient instance for every request or operation, and disposing it immediately after. 

**Problem:** This can lead to **socket exhaustion** because each HttpClient instance creates new underlying HTTP connections that may not close immediately due to TCP TIME_WAIT states. 

**Result:** Can cause degraded performance or runtime errors under high load. 

## Long-lived HttpClient 

**Definition:** Reusing the same HttpClient instance for multiple requests throughout the lifetime of your application (or for a long period). 

**Benefits:** 

- Avoids socket exhaustion. 

- Reuses underlying TCP connections (connection pooling). 

- Improves performance for multiple requests. 

**Potential Issues:** 

- DNS changes are not picked up unless the client is recreated periodically. 

- Some settings on HttpClient (like headers or timeout) might need careful management. 

#### **What causes port exhaustion?** 

If your application **creates too many outbound TCP connections** in a short period (e.g., by creating many short-lived HttpClient instances), each connection consumes a local ephemeral port. 

Even after the connection is closed, the port may remain unavailable for a short while (in TIME_WAIT state) to ensure all delayed packets are handled. 

If the application exhausts all available ephemeral ports, it cannot open new TCP connections until some ports become free again. 

# When We Use Each one ● Use a <mark>static</mark> or instance with a singleton <mark>HttpClient PooledConnectionLifetime</mark> configured, since this solves both port exhaustion and tracking DNS changes ● Use <mark>IHttpClientFactory</mark> if you want to move the configuration to one place, but remember that clients are meant to be short-lived ● Use a typed client if you want the <mark>IHttpClientFactory</mark> configurability. ~~<mark>pS</mark>~~ 

## What is Correlation in HTTP Requests? 

**Correlation** means associating a unique identifier (called a **correlation ID** ) with an HTTP request and then passing that ID along through subsequent calls, services, or layers. This allows you to trace the entire workflow or chain of calls related to that single initial request. 

##### **Why is Correlation Important?** 

- **Distributed Tracing:** When a request passes through multiple microservices or layers, correlation IDs help track the full path of that request. 

- **Logging & Diagnostics:** You can find all logs related to one request by filtering on the correlation ID. 

- **Debugging:** Easier to debug failures and performance issues because you can see how requests are related. 

**What is Refit?** Refit is an automatic type-safe REST library for .NET. It is heavily inspired by Square’s Retrofit library, Refit turns your REST API into a live interface. Reference: <u>https://medium.com/net-core/using-refti</u> -in-net-0843bb19998 <u>7</u> ~~<mark>—</mark>~~ 

#### **Resiliency in .NET API calls** 

Building **resiliency in .NET API calls** generally means making your application more tolerant of transient failures (like network timeouts, dropped connections, throttling, or server hiccups) while avoiding unnecessary retries or cascading failures. 



### Retry Policy 

A **retry policy** automatically re-executes a failed operation (like an API call) when it encounters **transient errors** such as: 

- Network glitches (timeouts, DNS hiccups, dropped connections). 

- HTTP 5xx responses from a server. 

- HTTP 408 (Request Timeout). 

Instead of failing immediately, the call is retried according to the rules you define. 

## Some concepts around Retry 

- Simple Retry 

- Retry with Delay 

- Exponential Backoff 

- ● Retry with Jitter 

## Some Consideration on Calling 

- **Retry count** : Don’t set it too high could 

   - cause long delays or overload the server. 

- **Retry interval** : Exponential backoff with jitter is best. 

- **Idempotency** : Only retry **safe operations** (GET, some PUT) 

   - avoid retrying POST unless it’s idempotent. 

- **Observability** : Always log retries to know when issues happen. 

## Circuit Breaker Pattern 

The **Circuit Breaker Pattern** is a resiliency strategy that protects your system from repeatedly calling a **failing or unresponsive API** . 



## Benefits 

- **Fast failure** → no waiting on doomed requests. 

- **System stability** → prevents resource exhaustion. 

- **Self-healing** → retries after cooldown. 

- **Fallback integration** → serve cached/default data instead of error. 

