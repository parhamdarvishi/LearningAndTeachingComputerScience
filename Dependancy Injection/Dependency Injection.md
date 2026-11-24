





Dependency Injection 

**Design Principle:** Provided some high-level guidelines. 

**Design Pattern:** Reusable solutions to the problems. 



<!-- Start of picture text -->
Inversion of Control Dependency Inversion Principle is<br>(loc) (DIP) <i Principles<br>Deed Injecti Design Pattern<br>(Dl)<br>loC Containers <I Framework<br><!-- End of picture text -->



<!-- Start of picture text -->
Service<br><!-- End of picture text -->



<!-- Start of picture text -->
[o_|<br><!-- End of picture text -->



<!-- Start of picture text -->
Constructor<br>Injection<br>Property Injection<br>Method<br>ection<br><!-- End of picture text -->



<!-- Start of picture text -->
Inversion of Control (IoC)<br>MyClass vet DependencyA<br>[ea | :<br>1)<br>MyClass t DependencyA 1<br>AVERTED<br>: pow<br><!-- End of picture text -->

Tight Coupling Dependency Injection Design Pattern is used to reduce the Tight Coupling between the Software Components. Dependency Injection (DI) is a design pattern used to implement **<u>IoC (Inversion of Contr ol)</u>** ~~<mark>|</mark>~~ . ~~<mark>|</mark>~~ 

- Different Types DI ● **Constructor:** When the Injector Injects the Dependency Object (i.e. Service Object) into the Client Class through the Client Class Constructor, then it is called Constructor Dependency Injection. 

- ● **Method:** When the Injector Injects the Dependency Object (i.e. Service Object) into the Client Class through the public Property of the Client Class, then it is called Property Dependency Injection. This is also called the Setter Injection. 

- ● **Property:** When the Injector Injects the Dependency Object (i.e. Service Object) into the Client Class through a public Method of the Client Class, then it is called Method Dependency Injection. 

- <mark>|</mark> ~~<mark>-</mark>~~ <mark>|</mark> 

### DI in ASP.Net Core 

ASP.NET Core is designed from scratch to support DI. 

If you want more features such as auto-registration, scanning, interceptors, or decorators then you may replace built-in IoC container with a third party container. 

The built-in container is represented by <mark>IServiceProvider</mark> implementation that supports constructor injection by default. 

The types (classes) managed by built-in IoC container are called services. 

- Service Type in ASP.Net Core There are basically two types of services in ASP.NET Core: **1. Framework Services:** Services which are a part of ASP.NET Core framework such as IApplicationBuilder, IHostingEnvironment, ILoggerFactory etc. 

- **2. Application Services:** The services (custom types or classes) which 

- <mark>_</mark> you as a programmer create for your application. 

#### Dependency injection 

technique for achieving Inversion of Control (IoC) between classes and their dependencies. 



<!-- Start of picture text -->
. U: Implements<br>pe | ~<br><!-- End of picture text -->

### DI in ASP.Net Core 

ASP.NET Core is designed from scratch to support DI. 

If you want more features such as auto-registration, scanning, interceptors, or decorators then you may replace built-in IoC container with a third party container. 

The built-in container is represented by <mark>IServiceProvider</mark> implementation that supports constructor injection by default. 

The types (classes) managed by built-in IoC container are called services. 

- Service Type in ASP.Net Core There are basically two types of services in ASP.NET Core: **1. Framework Services:** Services which are a part of ASP.NET Core framework such as IApplicationBuilder, IHostingEnvironment, ILoggerFactory etc. 

- **2. Application Services:** The services (custom types or classes) which 

- <mark>_</mark> you as a programmer create for your application. 

## Important Interface & class 

**Interfaces:** 

1. IServiceProvider: 

   - a. IServiceProvider, defines a mechanism for resolving a service at runtime. 

2. IServiceCollection: 

   - a. The IServiceCollection interface defines a contract for registering and configuring a collection of service descriptors. From the IServiceCollection we build an IServiceProvider. 

###### **Classes:** 

1. ServiceProvider 

2. ServiceCollection 

3. ServiceDescription 

4. ServiceCollectionServiceExtensions 

5. ServiceCollectionContainerBuilderExtensions 



<!-- Start of picture text -->
IServiceProvider IList<ServiceDescriptor><br>| Vv _- Parameter in Configure()<br>ServiceProvider IServiceCollection ServiceDescriptor<br>+ Internal ServiceProvider{) i.7 %.ss.<br>a“ Me<br>a be<br>isff ServiceCollection ieiene<br>ServiceCollectionContainerBuilderExtensions ServiceCollectionServiceExtensions<br>+ IServiceProvider BuildServiceProvider() + AddSingleton()<br>Extension.  method to get IServiceProvider, ++ AddTransient{)AddScopped{<br>instance From ServiceCollection Extension methods to add services<br>with lifetime<br><!-- End of picture text -->



<!-- Start of picture text -->
built-in IoC Container<br><!-- End of picture text -->

ServiceDescriptor IServiceCollection instance instance 

instance ieee neste a ‘nce 



<!-- Start of picture text -->
ervice Type In the scope of a given HTTP request Across different HTTP requests<br>Transient New Instance New Instance<br>Scoped Same Instance New Instance<br>Singleton Same Instance Same Instance<br>Application Lifetime<br>| Singleton Instance |<br>HTTP Request 1 HTTP Request 2<br>Scoped Instance Scoped Instance<br>Controller Service Controller Service<br>Injection Injection Injection Injection<br>| TransientInstance TransientInstance TransientInstance TransientInstance<br><!-- End of picture text -->

# Service LifeCycle **AddTransient** Transient lifetime services are created each time they are requested. This lifetime works best for lightweight, stateless services. **AddScoped** lifetime services are created once Scoped per request. **AddSingleton** Singleton lifetime services are created the first time they are requested (or when ConfigureServices is run if you specify an instance there) and then <mark>_</mark> every subsequent request will use the same instance. 

Injecting service with different life time into another **Never inject Scoped & Transient services into Singleton service.** ( This effectively converts the transient or scoped service into the singleton.) 

**Never inject Transient services into scoped service** ( This converts the transient service into the scoped.) 



##### **Keyed services** 

The term _keyed services_ refers to a mechanism for registering and retrieving Dependency Injection (DI) services using keys. 

Access a registered service by specifying the key with the [FromKeyedServices] attribute. 



<!-- Start of picture text -->
Microsoft .AspNetCore .Mvc;<br>Microsoft .AspNetCore.SignalR;<br>builder = WebApplication.CreateBuilder(args);<br>builder .Services.AddKeyedSingleton<ICache, BigCache>( );<br>builder.Services .AddKeyedSingleton<ICache, SmallCache>( )s<br>builder .Services.AddControllers();<br>app = builder.Build();<br>app .MapGet ( eg”, ([FromKeyedServices( g")] ICache bigCache) => bigCache.Get( aH<br>app.MapGet ( , ([FromkeyedServices( )] Icache smallcache) =><br>smallCache.Get(“date”));<br><!-- End of picture text -->

### Singleton class over static class 

Logger is static and has global state (LogFilePath). If multiple parts of the application change LogFilePath, they can interfere with each other. It’s hard to test, and not thread-safe without extra care. 



Recommended patterns for multi-tenancy in DI <u>Orchard Core is an application framework for building modular, multitenant</u> applications on ASP.NET Core. For more information, see the Orchard Core Docu <u>mentation</u> ~~<mark>_</mark>~~ . 



Framework registered service 



<!-- Start of picture text -->
V app = builder.Build();<br>(var serviceScope = app.Services.CreateScope())<br>{<br>var services = serviceScope.ServiceProvider;<br>myDependency = services.GetRequiredService<I0perationSingleton>();<br>Console.WriteLine($"singlton in create scope service: {myDependency.OperationId}");<br>}<br><!-- End of picture text -->

Resolve a service at app startup 

Resolve a service at app startup - use cases 

- Seeding the database 

   - E.g check enums, migrations, .. 

- Warm-up tasks or background jobs 

   - e.g., initializing caches, pinging external services. 

- Run a hosted service manually 

   - If you're not using IHostedService, but want similar behavior. 

- Perform one-time registration/logic 

   - e.g., sending an event to a monitoring system, checking licenses, etc. 

