





Redis 

# Redis Refs 



<!-- Start of picture text -->
AF,<br>ana Ss<br>“ ox a FF 8Cain<br>. (=,<br><!-- End of picture text -->

- Designing Data-Intensive Applications [Book] 

- Caching at Scale with Redis [Book] 

- Redis in Action[Book] 

- Redis Stack for Application Modernization [Book] 

- <u>https://redis.io/docs/latest/ [Site]</u> 

- <u>https://visualgo.net/</u> 

- <u>CheatSheet</u> 

# Data Structures 

● strings (simple key-value, can store text/numbers/binary) 

● lists (ordered, good for queues/timelines) 

● sets (unordered, unique members, good for tags/relationships) 

● hashes (field-value maps, good for objects) 

● sorted sets (members with scores, good for leaderboards/rankings) 

Different With Relational Databases: 

- no fixed schema 

- everything lives in RAM 

- persistence is optional 

- operations are atomic by default 

# Some Patterns Around Caching 



<!-- Start of picture text -->
—~Ld<br>. eget DATA Cg<br>Zz ws<br><!-- End of picture text -->

- Cache Aside 

- Distributed Lock 

- Pub/Sub 

- Background Queue 

- Sliding Window Rate Limiter 

# Redis Caching Overview 



<!-- Start of picture text -->
—~Ld<br>. eget DATA Cg<br>Zz ws<br><!-- End of picture text -->

- Redis excels at caching data 

- Caching is a primary use case 

- Improves application performance 

- Reduces database load significantly 

Use case (Session Management) 



<!-- Start of picture text -->
“we<br>is User i<br>‘Authenticated? Deny Access<br>Greate Session<br>S| _ co<br>‘tore Session Data bataom1D,| Redskey)<br>inRedis zz (session<br><!-- End of picture text -->

- Enables stateless application servers 

- (any server can handle any request) 

- makes horizontal scaling easier 

- allows for shared sessions across 

multiple application instances. 

Use case ( **Real-time Analytics & Leaderboards** ) 



<!-- Start of picture text -->
Real-time Analytics and Leaderboard withRedis<br>= Go<br>pa — eH VS —<br>wyeRedis Stream<br>User Actions Reds:<br>Processing<br>: =<br>i<br>Redis<br>“68<br>Redis Stream | Sorted Sets, Pub/Sub<br>vA <> Nw ipersronaleedLeaderboard<br>===<br>oe<br>25<br>Vinsualization Layer Visualization Layer<br><!-- End of picture text -->

● **Gaming leaderboards:** Showing top players by score in real-time. 

● **Real-time trending topics:** Tracking the most popular hashtags or articles. 

- **Application performance monitoring:** Aggregating real-time metrics like active users or requests per second. 

# Use case (Rate Limit) 



<!-- Start of picture text -->
System Design<br>Client rT Rate<br>Request Limiter API/Application<br>Reject Pas<br><!-- End of picture text -->

- Protects APIs from overuse. 

- Prevents denial-of-service attacks 

- Ensures fair resource usage 

Use case (Real-time Search Autocompletion) 



<!-- Start of picture text -->
Real-Time Search Autocompletion<br>Q Search box<br>¥ Autocomplete<br>> service<br>: |<br>Inverted Index =<br>4S Search Database<br>structure —_<br>7<br>a4<br>NZ<br>R<br>Relevance<br>Ranks<br>Frequency |<br><!-- End of picture text -->

Enhances user experience by providing instant search suggestions. 

#### Data Persistence and Durability Guarantees (AOF vs. RDB) 



<!-- Start of picture text -->
Redis data Persistince Mechanisms<br>AOF RDB<br>Append-Only File (Redis Database)<br>Recorld every write RDB capturure snapshots of<br>operation in a log file Redis at secified interales<br>ohe log during restart<br>( Exmsuve durability ( Faster recovery<br>by oplay the log during: Vs | resource efficinty<br>restart, ‘Sastieecaie estes<br>AOF RDB’s faster<br>comperention specified interalss&<br>resource efficienty<br><!-- End of picture text -->

**The Challenge:** Redis is an **in-memory database** . By default, if the server crashes without persistence enabled, all your data is gone. While Redis offers persistence options (RDB and AOF), understanding their trade-offs and ensuring proper configuration for data durability is critical and often overlooked. 

RDB (Redis Database): 

Point-in-time snapshots of your dataset. It's **great** for backups and **disaster recovery** , as it's a compact file. However, if Redis crashes between snapshots, you lose data since the last snapshot. 

AOF (Append Only File): 

Logs **every** write operation received by the server. You can configure the fsync policy (e.g., always, everysec, no). everysec is a common compromise, but even then, a crash can lead to the loss of up to one second of data. 

**Note:** always is safest but significantly slower. 

Memory Management and Eviction Policies 

Redis is an in-memory database, so memory is its lifeblood. If you try to store more data than available RAM, Redis will start evicting keys (deleting data) or refuse writes, leading to unexpected application behavior, data loss, or server crashes. 



<!-- Start of picture text -->
Eviction Policy Description |<br>noeviction New values aren't saved when memory limit is reached<br>When a database uses replication, this applies to the primary database<br>allkeys-lru Keeps most recently used keys; removes least recently used (LRU) keys<br>allkeys-lfu Keeps frequently used keys; removes least frequently used (LFU) keys<br>allkeys- Randomly removes keys<br>random<br>volatile-tru Removes least recently used keys with expire field set to true<br>volatile-lfu Removes least frequently used keys with expire field set to true<br>volatile- Randomly removes keys with expire field set to true<br>random<br>volatile-ttl Removes least frequently used keys with expire field set to true and the shortest remaining<br>time-to-live (TTL) value<br><!-- End of picture text -->

**Reference** : htps://redis.io/docs/latest/operate/rs/databases/memoryt -performance/evictoni -policy/ 

## **Cluster vs. Sentinel** 

https://medium.com/@khandelwal.praful/understanding-redis-high-availability-cluster-vs-sentinel-420ecaac3236 

# Redis Sentinel 



<!-- Start of picture text -->
Redis Sentinel<br>Tl Recis instances fl Sentinel<br>Hi Fecis ;<br>my Sentinel 2 Sentinel<br>Be eis [ljCorCommunicationiicattic<br>Redis server s Redis<br>Z<br>ry<br>| -<br>Rk 2<br>Redis server s Redis server<br>Redis server<br><!-- End of picture text -->

Redis Sentinel is a high availability tool that monitors Redis instances and provides automatic failover for a primary-replica architecture. When the primary node becomes unavailable, Sentinel promotes one of the replicas to primary and updates the remaining replicas to sync with the new primary. 

Sentinel: **نظارت،‌تشخیص،‌محافظت،‌یا‌عالمت‌گذاری** 

### **Redis Cluster** 



<!-- Start of picture text -->
Redis Cluster<br>.<br>Sde<br>Master<br>Nodes Master<br>Nodes<br>Redis<br>ay Slave .<br>4) Redis Sentinel<br>7) Nodes<br>Data shards<br><!-- End of picture text -->

Redis Cluster provides **high availability and horizontal scaling** . It divides the data into shards, distributed across multiple nodes. **Each shard has a primary node and replicas for fault tolerance** . This allows Redis Cluster to handle larger datasets and higher write throughput. 

Note: **You use Redis Cluster OR Redis Sentinel. You do NOT use Redis Sentinel within a Redis Cluster, and a Redis Cluster does NOT require Sentinel.** 

# Scripting Redis with Lua 

##### Some Example around this! 

# Create redis container 

- Create Container 

   - docker run -d --name my-redis -p 6379:6379 redis 

- Dotnet Package for working with redis: 

   - dotnet add package StackExchange.Redis 

- Package for health check: 

   - AspNetCore.HealthChecks.Redis 

- For Visual 

   - https://redis.io/insight/ 

# Hashes 

Storing objects or structured data where each object has multiple fields. Think of it like a hash map or dictionary within a single Redis key. Excellent for user profiles, product details, or configuration settings. 

List 

Implementing queues (LIFO or FIFO), recent activity feeds, or event logs where order matters. 

# Sets 

Storing unique items, managing relationships (e.g., users in a group), or quickly checking for membership. 

