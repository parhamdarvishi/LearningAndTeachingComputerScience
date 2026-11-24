





RabbitMQ 

### Senario 

**. فرض بر این است که ما کارهای مختلف رو برای کاربر الگ میگیریم** 

###### **1. Decoupling** 

Your module and the auth server don’t know about each other anymore. They only know about message formats. That’s why you can add a new app (like your boss’s request) without touching existing code. 

###### **2. Extensibility (the “Easy button”)** 

Because messages are broadcast through a broker, _any number of consumers_ can subscribe: 

- Logging service 

- Monitoring tool 

- Fraud detection 

- Analytics pipeline 

All without modifying the producer. 

###### **3. Non-blocking behavior** 

Your auth module doesn’t sit around waiting. It sends a message and moves on. This is critical for high-throughput systems. 

###### **4. Language and platform independence** 

Anything that can speak the messaging protocol can participate—C#, Python, PHP, Scala, etc. 

## History Around RabbitMq 

**”“ :🔹 ایده اولیهSoftware Bus** 

: یه ایده مهم مطرح کرد **Vivek Ranadivé** ، سال1983 

- “ چرا مثل مادربورد کامپیوتر که یهbus” داره، نرم افزارها هم یه مسیر مشترک برای ارتباط نداشته باشن؟ 

.یعنی به جای اینکه هر برنامه مستقیم به برنامه دیگه وصل بشه، همه به یه “اتوبوس مرکزی” وصل بشن 

**message bus / messaging system** این شد شروع مفهوم👉 



# History Around RabbitMq 

**🔹 اولین استفاده واقعی: بازار مالی** 

. استفاده شد **Goldman Sachs** ، این ایده در شرکت های مالی مثل در سال1985 مشکل چی بود؟ 

- هر تریدر چندین سیستم و مانیتور جدا داشت ● داده ها جدا جدا و سیلویی بودن ● 

:راه حل 

همه داده ها وارد یک سیستم مرکزی بشن ● ( برنامه ها فقط “مشترکsubscribe)” داده هایی که می خوان بشن ● 

- به دنیا اومد **Publish/Subscribe (Pub/Sub)** اینجا بود که مفهوم👉 

# History Around RabbitMq 

**🔹 تولد اولینMQ مدرن** : سیستمی ساخت به نام شرکتTeknekron **TIB (The Information Bus)** ● :ویژگی مهمش 

❌ برنامه ها همدیگه رو نمی شناسن ● ❌  می کنن  می کنن یاsubscribe فقط پیامpublish ● :❌ نتیجه 

**( )جدا شدن وابستگی هاdecoupling** ● لانعطاف ب **ا** ● 

- اضافه کردن سیستم جدید بدون تغییر سیستم های قبلی ● 

# History Around RabbitMq 

**🔹 رشد و رقابت** : شرکت های بزرگ وارد این حوزه شدن<sup>m</sup> بعدا IBM → **IBM MQ** ● Microsoft → **Microsoft Message Queue** ● **TIBCO** تبدیل شد به→ Teknekron ● :این ابزارها بیشتر در بانک ها ● مخابرات ● خبرگزاری ها ● . داشتن **real-time data** استفاده می شدن چون نیاز به 

# History Around RabbitMq 

**:🔹 مشکل بزرگVendor Lock-in** 

: خیلی قدرتمند بود، ولی یه مشکل اساسی داشت با اینکهMQ 

: هر شرکت سیستم خودش رو داشت❗ 

API متفاوت ● پروتکل متفاوت ● 

- ناسازگار با بقیه ● 

:یعنی 

استفاده می کردی، نمی تونستی راحت بهIBM MQ وصل بشی اگر ازTIBCO 

:❌ این یعنی 

- وابستگی شدید به یکvendor ● لهزینه ب **ا** ● 

- انعطاف پایین ● 

# History Around RabbitMq 

**:🔹 تالش برای حل مشکلJMS** . ایجاد شد **Java Message Service** ، استانداردی به نام در سال2001 :هدف مشترک برای همهMQها یهAPI ● :ایده App → JMS API → MQ )IBM / TIBCO / ...( :ولی مشکل فقط رویJava بود ● abstraction کامل نبود ● تفاوت ها زیرش باقی می موند ● 😄 مثل این بود که پارچه های مختلف رو با چسب به هم بچسبونی👉 

# History Around RabbitMq 

**:🔹 خالصه تاریخچه** 

)(  از یه ایده ساده شروع شدsoftware busMQ .1 ) در صنعت مالی رشد کرد (به خاطر نیازreal-time .2 .3توسط شرکت های بزرگ تبدیل به ابزارهای پیچیده و گرون شد vendor lock-in جلوی رشد عمومی رو گرفت .4 .5 تالش هایی مثلJMS کامل موفق نشدن به وجود اومد **استاندارد باز و ساده تر** نیاز به یک ) اومدن  وAMQP (که بعدها چیزهایی مثلRabbitMQ  وAMQP (که بعدها چیزهایی مثلRabbitMQ (که بعدها چیزهایی مثلRabbitMQ 



<!-- Start of picture text -->
) اومدن  وAMQP (که بعدها چیزهایی مثلRabbitMQ  وAMQP (که بعدها چیزهایی مثلRabbitMQ (که بعدها چیزهایی مثلRabbitMQ<br><!-- End of picture text -->

What is it? **RabbitMQ** is an **AMQP** messaging broker and it is the most popular open source and cross-platform message broker. RabbitMQ is also a way to exchange the data between different platform applications such as a message sent from **.Net** application can be read by a **Node.js** application or **Java** <mark>_</mark> application. 



<!-- Start of picture text -->
Protocol) Became popular choice: Event driven<br>Microservice architecture<br>Performance: 30-40K/Sec Performance: 2 Million/Sec<br>Payload Size: No constraint Payload size: Default limit 1 MB (configurable)<br>Question to ask if changing config?<br>Why payload size not small and continuous<br>stream or chucked<br>Message Retention: Acknowledgement based Message Retention: Policy based (E.g. retain 2<br>days etc)<br>Exchange Type: Direct, Fan out, Topic, header = Publish Subscribe based<br>based<br>Where -> Enterprise Where - > 7K customers<br>Enterprise systems, Finance Monitoring, logs, operational data, stock<br><!-- End of picture text -->

Kafka vs RabbitMq 

# By Example 

RabbitMQ is a message broker: it **accepts and forwards messages** . You can think about it as a post office: when you put the mail that you want posting in a post box, you can be sure that the letter carrier will eventually deliver the mail to your recipient. In this analogy, RabbitMQ is a post box, a post office, and a letter carrier. 

The major difference between RabbitMQ and the post office is that it doesn't deal with paper, instead it accepts, stores, and forwards **binary blobs of data** ‒ _messages_ . 

# What is AMQP? 

The Advanced Message Queuing Protocol ( **AMQP** ) is an open standard application layer protocol for message-oriented and the features of **AMQP are message orientation** , queuing, routing (including point-to-point and publish-and-subscribe), reliability and security. 

AMQP was designed with the following main characteristics as goals: 

● Security 

● Reliability 

- Interoperability (قابلیت همکاری) 

- ● Standard 

● Open 

# How Does RabbitMq Work? 

- **Producers/Publishers** – these are applications that send data to RabbitMQ 

- **Queues** – this is where we send messages to in RabbitMQ. Think of it as a large message buffer 

- **Consumers/Subscribers** – these are applications that receive messages 

stored in queues 

Producers 

Get Images Image: rabbitMq Image: freezippo/rabbitmq-3-management:latest You must Set Docker Engine to Linux: docker run --rm -it -p 15672:15672 -p 5672:5672 -d rabbitmq:3-management To build a panel: rabbitmqctl add_user test test rabbitmqctl set_user_tags test administrator <mark>_</mark> rabbitmqctl set_permissions -p / test ".*" ".*" ".*" 

How to add plugin to Rabbit 

1. Create docker container base on image 

2. Go into container 

a. docker exec -t -i container_name /bin/bash 

3. Run this command 

a. rabbitmq-plugins enable rabbitmq_management 



How to send message to rabbit? ● Queues ● Exchanges When a producer sends directly to a queue, this message will be received by all consumers of that queue. But what if we want to selectively **send messages to different queues based on metadata** found in the message? This is where **exchanges** <mark>_</mark> come into play. 

Exchange (مبادله) In RabbitMQ, **a producer never sends a message directly to a queue** . Instead, it uses an exchange as a routing mediator. Therefore, the exchange decides if the message goes to ● One queue ● To multiple queues ● <mark>_</mark> Or simply discarded. 

Exchange Types For instance, depending on the routing strategy, we have **four exchange types to choose from** : ● **Direct** – the exchange forwards the message to a queue based on a routing key ● **Fanout** – the exchange ignores the routing key and forwards the message to all bounded queues ● **Topic** – the exchange routes the message to bounded queues using the match between a pattern defined on the exchange and the routing keys attached to the queues ● **Headers** – in this case, the message header attributes are used, instead of the <mark>_</mark> routing key, to bind an exchange to one or more queues 



<!-- Start of picture text -->
Routing Key, Mumbai_key <<br>“sk os<br>ea—_§$§_(oF ie {) s<br>ase s<br>s<br>—— : i (awe () | consumer |<br>Routing Key . ==<br>Bangalorekey <<br><!-- End of picture text -->

Direct Exchange 



<!-- Start of picture text -->
’<br>vn<br>,<br>ft Hyderabad<br>ind 7 ‘Type: Fanout iy of Fl<br>—————_> “ge<br>| senaer | i Milaes ee oo AeAGT ha Bangalore<br>“Ns<br>* Chennai<br>S<br><!-- End of picture text -->

Fanout Exchange 



<!-- Start of picture text -->
Sending Routing key *.Bombay.” <<br>Text<br>ea—_—_-("e“. - 1} s <<br>2<br>-<---<br>Sending Routing key.<br>Delhi =<<br><!-- End of picture text -->

Topic Exchange 



<!-- Start of picture text -->
fw —<br>on-* ah .<br>Sending Headers C=)<br>format=excel <<br><!-- End of picture text -->

Header Exchange 



<!-- Start of picture text -->
Name The name will be an exchange name which you will set and it must be unique.<br>Type You can select required exchange type either topic or fanout, etc. based on your requirements.<br>Durability By using durability (Durable, Transient) properties, we can make the message to survive even after server restarts. If we select Durable, then the message<br>will survive even after server restart. In case, if we select Tansient, then message will not service after server restart.<br>Auto Delete By using auto delete property, we can set whether an exchange can delete if we unbind assigned queue.<br>Internal If we set this property yes, then the exchange may not be used directly by publishers, but only when bound to other exchanges.<br>Alternate- If there is an issue in publishing message to exchange, then by using this property, we can specify an alternate exchange to send a message to queue.<br>exchange<br><!-- End of picture text -->

Exchange config 

### Queue 

Similar to other messaging brokers, the RabbitMQ queues **deliver** . **messages to consumers based on a FIFO model** 

Queue config ● Name: the name of the queue. If not defined, the broker will generate one ● Durability: if enabled, the broker will not remove the queue in case of a restart ● Exclusive: if enabled, the queue will only be used by one connection and will be removed when the connection is closed ● Auto-delete: if enabled, the broker deletes the queue when the last consumer unsubscribes ● <mark>_</mark> Optional arguments 

# Binding 

Exchanges use bindings to route messages to specific queues. 



# Rabbit Client Package 

For Checking Developer Tools Please go to: <u>https://www.rabbitmq.com/client-libraries/dotnet-api-guide</u> 



# Rabbit Client Package Version 



Url to check: https://www.rabbitmq.com/client-libraries/dotnet 

#### Connection and Channel Lifespan 

Connections are meant to be long-lived. The underlying protocol is designed and optimized for long running connections. That means that opening a new connection per operation, e.g. a message published, is unnecessary and strongly discouraged as it will introduce a lot of network roundtrips and overhead 

Channels are also meant to be long-lived but since many recoverable protocol errors will result in channel closure, channel lifespan could be shorter than that of its connection. Closing and opening new channels per operation is usually unnecessary but can be appropriate. \W/hen in doubt, consider reusing channels first. 

Channel-level exceptions such as attempts to consume from a queue that does not exist will result in channel closure. A closed channel can no longer be used and will not receive any more events from the server (such as message deliveries). Channel-level exceptions will be logged by RabbitMQ and will initiate a shutdown sequence for the channel (see below) 

RabbitMQ V6 vs V7 (Key Differences) ● **Quorum Queue Support:** Version 7 provides full support for quorum queues, which are replicated, distributed queues, ensuring data durability and high availability. ● **New Delay Infrastructure:** V7 introduces a v2 delay infrastructure that utilizes quorum queues, offering improved reliability and performance. ● **Queue Type Mismatch Handling:** Installers in v7 no longer ignore queue type mismatches, ensuring a stricter adherence to configuration. ● **Async API:** v7 primarily uses asynchronous methods, which can require adjustments to existing code. ● **Resource Usage:** Upgrading to v7 may affect resource usage, so it's crucial to <mark>_</mark> monitor performance and ensure sufficient capacity. 

RabbitMQ V6 vs V7 (Migration Considerations) **Compatibility:** When upgrading, ensure that the .NET Aspire 9 or similar frameworks have been updated to use the v7 RabbitMQ Client. ● **Code Changes:** You might need to adjust code that uses synchronous methods to work with the asynchronous APIs in v7. ● **Quorum Queue Implementation:** If you're using or planning to use quorum queues, ensure your application is configured to leverage them in v7. ● **Resource Monitoring:** After upgrading, monitor resource usage to ensure the new <mark>_</mark> version doesn't impact performance. 

What is Masstransit? **<u>MassTransit</u>** is a free, open-source, distributed application framework for .NET applications. **It abstracts away the underlying logic required to work with message brokers, such as RabbitMQ, making it easier** . **to create message-based, loosely coupled applications** ~~<mark>p</mark>~~ Use Fanout Exchange by default. <mark>S</mark> 

Fundamental Concepts and words **Service Bus,** usually shortened to **Bus** , is the term given to the type of application that handles the movement of messages. **Transports** are the different types of message brokers MassTransit works with, including RabbitMQ, InMemory, Azure Service Bus, and more. **Message** is a contract, defined _code first_ by creating a .NET class or interface. **Command** is a type of message, specifically used to tell a service to do something. These message types are **sent** to an endpoint (queue) and will be expressed using a verb-noun sequence. **Events** are another message type, signifying that something has happened. Events are **published** to one or multiple consumers and will be expressed using noun-verb (past <mark>_</mark> tense) sequence. 

- Why use Masstransit? 1. **by abstracting the underlying message broker logic, we can work with multiple message brokers** , a. In Memory transport when working locally, b. Another transport such as Azure Service Bus on Production 

- 2. when we work with a message-based architecture, **there are a lot of specific patterns we need to be aware of and implement, such as** **_retry_ ,** **_circuit breaker_ ,** **_outbox_ to name a few. MassTransit handles all of this for us** 3. along with many other features such as _exception handling_ , _distributed transactions_ , and _monitoring_ 

- <mark>_</mark> . 

# Masstransit Packages 

● MassTransit 

● MassTransit.AspNetCore: Only when we need DI. 

● MassTransit.RabbitMQ 





Filter & Middleware in Masstransit 

- Throttling throttling in software is essentially **the intentional limiting of a resource or operation rate** so the system remains stable, responsive, and fair under varying workloads. It’s used in everything from APIs to databases, message queues, and even UI rendering. **Throttling** is when software deliberately controls the frequency or speed at which certain actions happen. This can mean: ● Limiting **requests per second** to a web service ● Slowing down **data reads/writes** ● Restricting **parallel task execution** ● 

- <mark>_</mark> Preventing **CPU/network overload** 

# Why we need Throttling 

Throttling is used to: 

- **Prevent overload** — Avoids crashing the service due to too many requests. 

- **Ensure fairness** — Stops a single user from hogging all resources. 

- **Optimize performance** — Keeps latency low under heavy load. 

- **Protect external dependencies** — APIs, DBs, or third-party services often have their own limits. 



<!-- Start of picture text -->
2. Consumer pulls<br>Producer aeenemeeiak < Broker Consumer<br>1. Producer sends RARER<br>3. Consumer receives<br>message ERAS RRR<br>Push Model<br>Producer FERRITES AO Broker 2. Consumer receives > Consumer<br>1. Producer sends<br>message<br>Tpits<br><!-- End of picture text -->

Push Model vs Pull Model 

### Use Cases 

- **APIs** 

○ Limit to 100 requests/min per client 

- **Databases** 

- Slow batch inserts to avoid locking and timeouts 

- ● **Messaging systems** 

- Kafka consumers pull messages at a controlled rate 

- ● **UI rendering** 

   - Throttle scroll/resize events in JS to avoid lag 

- **Background jobs** 

   - Process only N jobs/sec to avoid CPU spikes 

# Debouncing Concepts 

To ensure an action is only triggered **after a pause in activity** , rather than on every event. 

**Key Points:** 

- Common in **UI programming** (e.g., search boxes, resize/scroll events) 

- Useful when you don’t want to process **rapidly repeating inputs** 

- ● Waits for _inactivity_ before firing the function 

- Helps **reduce unnecessary calls** (especially to APIs) 

# Load Shedding Concepts 

To **protect a system under heavy load** by dropping or rejecting excess requests/work instead of trying to process everything. 

**Key Points:** 

- Used when resources are maxed out 

- Prefers **graceful degradation** over total system failure 

- ● Can be **priority-based** (e.g., serve premium customers first) 

- Works like an electrical fuse — cuts off excess load to avoid a meltdown 

- A streaming service might drop low-priority background processing tasks when CPU usage is at 90%. 

# Backpressure Concepts 

##### **Purpose:** 

To **signal upstream components** to slow down production of data when the downstream system is overloaded. 

**Key Points:** 

- Common in **streaming systems** , **message queues** , and **reactive programming** 

- ● Prevents queues from growing uncontrollably 

- Often implemented with **flow control protocols** (e.g., TCP window size, Kafka consumer lag) 

##### **Example:** 

In a video processing pipeline, if the encoder can only handle 5 frames/sec but the camera sends 30 frames/sec, the encoder sends a signal upstream to reduce the frame rate or buffer size. 

# Dead Letter Queue (DLQ) 

A **DLQ** is not a special RabbitMQ feature by itself — it’s just a _regular queue_ that receives messages that cannot be processed successfully. 

messages get moved into a DLQ when certain conditions happen, like: 

● The message is **rejected** (basic.reject or basic.nack) _with_ requeue=false 

● The message **expires** (TTL exceeded) 

- The queue itself **overflows** (max length/size reached) 

In Rabbit we have (DLX) Concepts! 

