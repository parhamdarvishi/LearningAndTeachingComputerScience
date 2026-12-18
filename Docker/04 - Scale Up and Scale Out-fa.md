---
title: Scale Up و Scale Out
lang: fa
dir: rtl
chapter: 4
section: Scaling and Use Cases
tags:
  - docker
  - scaling
  - performance
created: 2026-12-18
---

> [!abstract] فصل ۰۴ — Scaling and Use Cases
> دو راه برای تحمل بار بیشتر: **Scale Up** — دادن CPU/RAM بیشتر به *یک* node — و **Scale Out** — اضافه‌کردن *nodeهای بیشتر*. کانتینرها **scale out** را ارزان می‌کنند، چون container فقط یک process است که می‌توان دوباره آن را در حد milliseconds راه انداخت.

# ۰۴ — Scale Up و Scale Out

> [!quote] عیناً — از منبع، دو اسلاید
> - **Scale Up** — یک ماشین با اندازه‌ی بزرگ‌تر (تصویر *یک* باکس بزرگ را نشان می‌دهد).
> - **Scale Out** — چند ماشین با اندازه‌ی یکسان (تصویر *چند* باکس کوچک را نشان می‌دهد).

> [!tip] در یک جمله
> **Scale up** = یک باکس *بزرگ‌تر*. **Scale out** = باکس‌های *بیشتر*. کانتینرها راه دوم را به یک دستور یک‌خطی تبدیل می‌کنند، چون یک replica فقط **یک کپی دیگر از همان image** است.

## 🟪 ۱. دو جهت

| | **Scale Up** (عمودی) | **Scale Out** (افقی) |
| --- | --- | --- |
| چه چیزی اضافه می‌کنید | CPU، RAM و دیسک روی **همان** ماشین | **ماشین‌ها / replicaهای** بیشتر |
| سقف | بزرگ‌ترین ماشینی که پول می‌تواند بخرد | عملاً بی‌کران |
| نمودار هزینه | در بالا سریع‌تر از خطی رشد می‌کند | خطی، با سخت‌افزار commodity |
| Single point of failure | **بله** — یک باکس | خیر — از دست دادن یک node فقط *یک replica* را از دست می‌دهد |
| توقف برای بزرگ‌شدن | معمولاً restart / migration | هیچ — یک replica اضافه کنید |
| نیاز اپلیکیشن | هیچ (با هر اپلیکیشنی کار می‌کند) | اپلیکیشن باید **stateless** باشد (یا state را بیرونی به اشتراک بگذارد) |
| چه کسی انجام می‌دهد | شما (یک VM بزرگ‌تر، یک plan بزرگ‌تر) | یک load balancer + یک orchestrator |
| برگرداندن آن | سخت — کوچک‌کردن دوباره یک migration است | آسان — تعداد replica را دوباره کم کنید |

```text
  Scale Up                            Scale Out
  ┌───────────────┐                   ┌────┐ ┌────┐ ┌────┐ ┌────┐
  │               │                   │ 2c │ │ 2c │ │ 2c │ │ 2c │
  │   32 vCPU     │                   │4 GB│ │4 GB│ │4 GB│ │4 GB│
  │    128 GB     │                   └────┘ └────┘ └────┘ └────┘
  └───────────────┘                      │      │      │      │
                                      ─────┴──────┴──────┴──────┴─────
                                        load balancer / orchestrator
```

> [!warning] هر دو جهت یک هزینه دارند
> **Scale up** به یک *سقف سخت* می‌خورد (همیشه یک بزرگ‌ترین instance وجود دارد) و برای تغییر اندازه به یک **restart** نیاز دارد. **Scale out** به یک *سقف نرم‌افزاری* می‌خورد: هر تکه از state که داخل process زندگی می‌کند — یک فایل محلی، یک session در حافظه، یک cache در حافظه — در لحظه‌ای که replica دوم وجود دارد می‌شکند.

## 🟪 ۲. چرا کانتینرها «scale out» را پیش‌فرض می‌کنند

> [!info] سازوکار
> Scale out با کانتینرها یعنی **راه‌انداختن کپی‌های بیشتری از همان image** در پشت یک load balancer. چون image تغییرناپذیر (immutable) است و زمان راه‌اندازی در حد milliseconds اندازه‌گیری می‌شود، پلتفرم می‌تواند replicaها را به‌طور خودکار اضافه یا کم کند (autoscaling).

```bash
docker run -d --name api-1 -p 8081:8080 my-api:1.4.2
docker run -d --name api-2 -p 8082:8080 my-api:1.4.2
docker run -d --name api-3 -p 8083:8080 my-api:1.4.2
```

با Compose این کار فقط یک flag است:

```bash
docker compose up -d --scale api=3
```

با یک orchestrator (Kubernetes، Swarm) این یک شمارش desired-replica است که کلاستر آن را برقرار نگه می‌دارد — به [[10 - Docker Terminology and Taxonomy]] نگاه کنید.

> [!example] همان image، سه بار — واقعاً چه چیزی فرق می‌کند
> سه خط `docker run` بالا کانتینرهای **یکسان** را از **یک** image (`my-api:1.4.2`) راه می‌اندازند. تنها تفاوت‌ها **نام container** و **پورت میزبان** هستند — هر چیز داخل کاملاً یکسان است:
>
> | | `api-1` | `api-2` | `api-3` |
> | --- | --- | --- | --- |
> | Image | `my-api:1.4.2` | `my-api:1.4.2` | `my-api:1.4.2` |
> | پورت میزبان | `8081` | `8082` | `8083` |
> | پورت container | `8080` | `8080` | `8080` |
> | فایل‌سیستم | لایه‌ی read-only image | لایه‌ی read-only image | لایه‌ی read-only image |
> | بخش‌های قابل‌نوشتن | **هر کدام جدا** — مشترک نیست | **هر کدام جدا** — مشترک نیست | **هر کدام جدا** — مشترک نیست |
>
> همین ردیف آخر تمام داستان است: به‌طور پیش‌فرض **این سه container یک دیسک مشترک ندارند**.

> [!danger] Scale out به stateless بودن نیاز دارد
> اگر container فایل‌ها را محلی بنویسد، replica شماره ۲ نمی‌تواند ببیند که replica شماره ۱ چه نوشته است. state را در یک **volume** ([[10 - Docker Terminology and Taxonomy]]) یا در یک سرویس بیرونی (دیتابیس، Redis، object storage) بگذارید — وگرنه scale out بی‌صدا داده را خراب می‌کند.

> [!example] Sticky session‌ها — چرا «روی replica 1 کار می‌کند» کافی نیست
> فرض کنید API کاربر واردشده را **در حافظه** نگه می‌دارد (مثلاً یک `static Dictionary`). Load balancer ورود را به `api-1` و درخواست بعدی را به `api-2` می‌فرستد:
>
> ```text
>   user logs in  ──►  api-1   (session stored in api-1's RAM)
>   next request  ──►  api-2   (api-2 has no session → 401 / logged out)
> ```
>
> راه‌حل این **نیست** که «load balancer را sticky کنیم». Sticky session فقط یک *node خراب* (sessionهایش با آن می‌میرند) و بار نامتوازن را به شما می‌فروشد. به‌جایش state را بیرون ببرید: یک session store مبتنی بر **Redis** / دیتابیس، یا یک **JWT** امضاشده که کلاینت حمل می‌کند. همین قاعده برای **uploadها**، **cache** و **background jobها** هم برقرار است: اگر دو replica می‌توانند با هم اختلاف داشته باشند، آن state به داخل container تعلق ندارد.

> [!warning] پورت‌ها باید روی میزبان یکتا باشند
> `-p 8080:8080` فقط **یک بار در هر میزبان** می‌تواند استفاده شود. یا روی پورت‌های میزبان متفاوت publish کنید (مثل بالا)، یا اجازه دهید یک orchestrator ترافیک را بدون publish کردن هیچ پورتی مسیریابی کند.
>
> ```bash
> # ❌ the second command fails: host port 8080 is already taken
> docker run -d --name api-1 -p 8080:8080 my-api:1.4.2
> docker run -d --name api-2 -p 8080:8080 my-api:1.4.2   # Bind for 0.0.0.0:8080 failed: port is already allocated
> ```
>
> در Kubernetes هیچ چیزی روی میزبان publish نمی‌شود: هر Pod آی‌دی خودش را دارد و یک **Service** بار را بین Podها load-balance می‌کند (`kubectl scale deployment/api --replicas=3`).

## 🟪 ۳. حلقه‌ی scaling — چگونه replicaها اضافه می‌شوند

```text
        ┌─────────────────────────────────────────────────────┐
        │                                                     │
        ▼                                                     │
   metric  ──►  compare with  ──►  desired =  ──►  start / stop  ──┘
 (cpu, rps)     target            ceil(...)        replicas
        ▲
        └── every single container is only "on" once it reports
            ready (readiness probe) and gets traffic
```

> [!info] سه سیگنالی که orchestrator نگاه می‌کند
> | سیگنال | چه معنایی دارد | کاربرد معمول |
> | ------ | ------------- | ----------- |
> | **CPU / memory** | آیا replica مشغول تخصیص است؟ | scale بر اساس CPU بالای ۷۰٪ |
> | **Requests per second** | هر replica چه حجم ترافیکی می‌بیند | queue depth، نرخ HTTP |
> | **Latency / p99** | کاربران در انتظارند | SLO کاربرمحور |
>
> اضافه‌کردن replica فقط وقتی کمک می‌کند که گلوگاه **per-replica** باشد. اگر *دیتابیس* گلوگاه باشد، replicaهای بیشتر API فقط بار را روی همان دیتابیس بیشتر می‌کنند — در [[05 - Docker Use Cases]] همین درس از دریچه‌ی server consolidation گفته شده است.

> [!tip] Readiness با liveness فرق دارد
> **Liveness** می‌پرسد «آیا process زنده است؟» — یک container مرده restart می‌شود. **Readiness** می‌پرسد «آیا آماده‌ی گرفتن ترافیک است؟» — containerی که هنوز cache خود را بارگذاری می‌کند *زنده* است اما نباید هیچ درخواستی بگیرد. در زمان یک scale-out، load balancer منتظر **readiness** می‌ماند تا اولین درخواست یک ۵۰۳ نشود.

## 🟪 ۴. Scale out چه چیزی را *حل می‌کند* و چه چیزی را *نمی‌کند*

| مشکل | Scale up | Scale out | چرا |
| ------- | :------: | :-------: | --- |
| یک درخواست سنگین به RAM بیشتری نیاز دارد | ✅ | ⚠️ | یک process فقط از باکس خودش می‌تواند استفاده کند؛ درخواست همچنان روی **یک** replica فرود می‌آید |
| کاربران هم‌زمان بیشتر | ✅ | ✅ | هر دو throughput را زیاد می‌کنند؛ scale out بدون توقف این کار را می‌کند |
| یک node می‌میرد | ❌ | ✅ | یک replica دیگر پشت load balancer وجود دارد |
| query کند دیتابیس | ❌ | ❌ | replicaهای بیشتر یعنی queryهای *بیشتر* روی همان دیتابیس |
| فایل محلی که یک container نوشته | ❌ | ❌ | replica شماره ۲ دیسک replica شماره ۱ را نمی‌بیند (مگر با یک **volume** یا store بیرونی) |

> [!success] قاعده‌ی تجربی
> **برای scale out طراحی کنید**، و scale up را فقط وقتی انجام دهید که یک process واقعاً به RAM یا CPU بیشتری نیاز دارد (یک دیتابیس، یک build job). کانتینرها scale out را تقریباً مجانی به شما می‌دهند؛ نمی‌توانند یک monolith را برایتان stateless کنند.

> [!note] Scaling فقط `docker run` نیست
> همین الگو در هر لایه تکرار می‌شود: **Compose** (`--scale`) روی یک میزبان، **Kubernetes** (`replicas:` در یک Deployment) در سراسر یک کلاستر، و یک **پلتفرم مدیریت‌شده** (App Service، Cloud Run، ECS) که فقط یک عدد تنظیم می‌کنید. در هر سه، واحد یکسان است — **یک image تغییرناپذیر + یک شمارش replica** ([[10 - Docker Terminology and Taxonomy]]).

---

**قبلی:** [[03 - Brief History of Container Technology]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Docker Use Cases]]

#docker/scaling
