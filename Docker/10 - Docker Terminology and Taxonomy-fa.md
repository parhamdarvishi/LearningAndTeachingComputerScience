---
title: اصطلاحات و Taxonomy مربوط به Docker
lang: fa
dir: rtl
chapter: 10
section: اصطلاحات و Taxonomy
tags:
  - docker
  - terminology
  - registry
  - orchestrator
  - volumes
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — اصطلاحات و Taxonomy
> واژگان: **image**، **container**، **volume**، **tag**، **multi-stage build**، **repository**، **registry**، **multi-arch image**، **Docker Hub**، **compose**، **cluster**، **orchestrator** — به‌علاوهٔ اینکه containerها **state و داده** را در یک اپلیکیشن واقعی چطور نگه می‌دارند.

# ۱۰ — اصطلاحات و Taxonomy مربوط به Docker

## ⬛ ۱. واژگان

### Image

> [!quote] از منبع
> یک بسته با تمام dependencyها و اطلاعات لازم برای ساختن یک container. یک image شامل این‌هاست: **تمام dependencyها** (مثل frameworkها)، **config مربوط به deployment** و **config مربوط به اجرا**. معمولاً یک image از چند image پایه مشتق می‌شود که **لایه‌های روی هم انباشته** هستند تا filesystem مربوط به container را بسازند. یک image پس از ساخته‌شدن **تغییرناپذیر (immutable)** است.

### Container

> [!quote] از منبع
> یک نمونه از یک Docker image. یک container نمایان‌گر اجرای **یک اپلیکیشن، process یا سرویس واحد** است. از محتویات یک Docker image، یک environment اجرا و یک مجموعهٔ استاندارد از instructionها تشکیل می‌شود. هنگام scale کردن یک سرویس، **چند نمونه از یک container از همان image** می‌سازید؛ یک batch job هم می‌تواند چند container از همان image بسازد و به هر نمونه **پارامترهای متفاوتی** بدهد.

### Volumes

> [!quote] از منبع
> یک **filesystem قابل نوشتن** ارائه می‌دهند که container می‌تواند از آن استفاده کند. چون imageها read-only هستند اما بیشتر برنامه‌ها باید در filesystem بنویسند، volumeها یک **لایهٔ writable** روی image container اضافه می‌کنند تا برنامه‌ها به یک filesystem قابل نوشتن دسترسی داشته باشند.

### Tag

> [!quote] از منبع
> یک نشان یا برچسب که می‌توانید روی imageها بگذارید تا **imageهای متفاوت یا نسخه‌های متفاوت همان image** (بسته به شمارهٔ نسخه یا environment هدف) قابل تشخیص باشند.

### Multi-stage build

> [!quote] از منبع
> یک قابلیت، **از Docker 17.05 به بعد**، که به **کاهش اندازهٔ imageهای نهایی** کمک می‌کند. مثلاً یک image پایهٔ بزرگ که **SDK** را دارد می‌تواند برای compile و publish استفاده شود، و سپس یک image پایهٔ کوچک **فقط runtime** برای میزبانی اپلیکیشن به کار رود.

### Repository

> [!quote] از منبع
> مجموعه‌ای از **Docker imageهای مرتبط**، با برچسبی که نسخهٔ image را نشان می‌دهد. بعضی repoها چند variant از یک image خاص را دارند — یک image شامل SDKها (سنگین‌تر)، یک image شامل فقط runtimeها (سبک‌تر) و غیره. آن variantها را می‌توان با **tag** علامت‌گذاری کرد. یک repo می‌تواند شامل **variantهای پلتفرم** باشد، مثل یک Linux image و یک Windows image.

### Registry

> [!quote] از منبع
> سرویسی که **دسترسی به repositoryها** را فراهم می‌کند. registry پیش‌فرض برای بیشتر imageهای عمومی **Docker Hub** است (متعلق به Docker به‌عنوان یک سازمان). یک registry معمولاً از چند تیم repository دارد. شرکت‌ها اغلب **registry خصوصی** دارند تا imageهای ساخته‌شده توسط خودشان را ذخیره و مدیریت کنند. **Azure Container Registry** نمونهٔ دیگری است.

### Multi-arch image

> [!quote] از منبع
> برای چند-architecture (یا چند-پلتفرم)، یک قابلیت Docker که انتخاب image مناسب را بر اساس پلتفرمی که Docker روی آن اجرا می‌شود ساده می‌کند. مثلاً وقتی یک Dockerfile یک image پایه `FROM mcr.microsoft.com/dotnet/sdk:7.0` را از registry درخواست می‌کند، در واقع **بسته به operating system و نسخه‌ای که Docker روی آن اجرا می‌شود**، `7.0-nanoserver-ltsc2022`، `7.0-nanoserver-1809` یا `7.0-bullseye-slim` را می‌گیرد.

### Docker Hub

> [!quote] از منبع
> یک **registry عمومی** برای آپلود imageها و کار با آن‌ها. Docker Hub میزبانی image، registryهای عمومی یا خصوصی، build triggerها و web hookها، و یکپارچگی با GitHub و Bitbucket را ارائه می‌دهد.

### Compose

> [!quote] از منبع
> یک ابزار خط فرمان و یک فرمت فایل YAML با metadata برای تعریف و اجرای اپلیکیشن‌های **چند-کانتینری**. شما یک اپلیکیشن واحد را بر پایهٔ چند image با یک یا چند فایل `.yml` تعریف می‌کنید که می‌توانند **مقادیر را بسته به environment override کنند**. (ببینید [[09 - Docker Compose and DevPod Devcontainer]].)

### Cluster

> [!quote] از منبع
> مجموعه‌ای از **Docker hostها** که به‌شکلی ارائه می‌شوند که گویی **یک Docker host مجازی واحد** است، تا اپلیکیشن بتواند به چند نمونه از سرویس‌ها که روی چند host در کلاستر پخش شده‌اند scale شود. کلاسترهای Docker را می‌توان با **Kubernetes، Azure Service Fabric، Docker Swarm و Mesosphere DC/OS** ساخت.

### Orchestrator

> [!quote] از منبع
> ابزاری که مدیریت کلاسترها و Docker hostها را ساده می‌کند. orchestratorها به شما اجازه می‌دهند imageها، containerها و hostها را از طریق یک **CLI یا یک UI گرافیکی** مدیریت کنید. می‌توانید **container networking، configurationها، load balancing، service discovery، high availability، config مربوط به Docker host** و بیشتر را مدیریت کنید. یک orchestrator مسئول **اجرا، توزیع، scale و healing بارها** در مجموعه‌ای از nodeهاست. معمولاً این محصولات همان‌هایی هستند که زیرساخت کلاستر را فراهم می‌کنند، مثل **Kubernetes** و **Azure Service Fabric**.

## ⬛ ۲. Taxonomy پایه

> [!quote] از منبع — دیاگرام taxonomy (تصویر، بازترسیم‌شده)
> **Registry** — *بسیاری را ذخیره می‌کند* → **imageها** — *یک نمونه از* → **container** — *اجرا می‌کند* → **process اپلیکیشن (service / web)**.
> Registryها: registryهای خصوصی on-premises، **Docker Trusted Registry on-prem**، **Docker Hub**، **Docker Trusted Registry on-cloud**، **Azure Container Registry**، **AWS Container Registry**، **Google Container Registry**، **Quay** — چهار مورد آخر متعلق به *فروشندگان ابر عمومی* خاص هستند.

```text
   REGISTRY  ──stores many──►  IMAGE  ──instance of──►  CONTAINER  ──runs──►  PROCESS
   (service)                  (static, persisted)      (writable layer)       (service / web)

   ┌ registries ────────────────────────────────────────────────────────────────────┐
   │ on-premises  ·  Docker Trusted Registry (on-prem)  ·  private registries       │
   │ Docker Hub   ·  Docker Trusted Registry (on-cloud)                             │
   │ public cloud : Azure Container Registry · AWS ECR · Google GCR/Artifact · Quay  │
   └───────────────────────────────────────────────────────────────────────────────┘
```

| سطح | چیست | تعداد روی یک host معمولی |
| ----- | ---------- | ----------------------- |
| **Registry** | سرویسی که repositoryها را میزبانی می‌کند | زیاد، راه دور |
| **Repository** | یک نام (`shop-api`) با tagهای زیاد | چندتا |
| **Image** | یک stack لایه‌ای تغییرناپذیر (`shop-api:1.4.2`) | صدها (cache‌شده) |
| **Container** | یک نمونهٔ در حال اجرا از یک image | چندتا |
| **Process** | چیزی که entrypoint اجرا می‌کند | یکی به ازای هر container |

## ⬛ ۳. مدیریت state و داده

> [!quote] از منبع
> در بیشتر موارد، می‌توانید یک container را به‌شکل **یک نمونه از یک process** در نظر بگیرید. راه‌حل‌های زیر برای مدیریت داده در اپلیکیشن‌های Docker استفاده می‌شوند.

### از Docker host — به‌شکل Docker volume

| نوع | رفتار | ریسک / نکته |
| ---- | --------- | ----------- |
| **Volumes** | در ناحیه‌ای از filesystem مربوط به host ذخیره می‌شوند که **توسط Docker مدیریت** می‌شود (`/var/lib/docker/volumes`) | گزینهٔ قابل حمل و توصیه‌شده؛ روی Linux و Windows کار می‌کند |
| **Bind mounts** | به **هر پوشه‌ای** در filesystem مربوط به host نگاشت می‌شوند، پس دسترسی **نمی‌تواند کنترل شود** از سمت process مربوط به Docker | **ریسک امنیتی** — یک container می‌تواند به پوشه‌های حساس OS دسترسی پیدا کند |
| **tmpfs mounts** | مثل پوشه‌های مجازی که **فقط در حافظهٔ host** وجود دارند و **هرگز در filesystem نوشته نمی‌شوند** | با restart از دست می‌روند؛ مناسب برای secretها و دادهٔ موقت |

```bash
# volume      (Docker manages the location)
docker run -d -v db-data:/var/lib/postgresql/data postgres:16

# bind mount  (you point at a host folder — mind the permissions)
docker run -d -v /srv/app/data:/app/data my-api:1.0.0

# tmpfs       (in memory only)
docker run -d --tmpfs /run/secrets my-api:1.0.0
```

### از ذخیره‌سازی راه دور

> [!quote] از منبع
> - **Azure Storage** — ذخیره‌سازی geo-distributable، یک راه‌حل خوب برای persistence بلندمدت containerها.
> - **دیتابیس‌های relational** راه دور مثل **Azure SQL Database**، یا دیتابیس‌های **NoSQL** مثل **Azure Cosmos DB**.
> - **سرویس‌های cache** مثل **Redis**.

> [!danger] filesystem مربوط به container، ذخیره‌سازی نیست
> هر چیزی که خارج از یک volume / bind mount نوشته شود در **لایهٔ writable** container زندگی می‌کند و با `docker rm` از بین می‌رود. به همین دلیل [[04 - Scale Up and Scale Out]] اصرار دارد که state را *قبل از* scale کردن replicaها به بیرون منتقل کنید.

> [!tip] تصمیم در یک خط
> **Configuration** → env varها، **secretها** → secretها / tmpfs، **داده** → یک volume نام‌دار یا یک سرویس مدیریت‌شدهٔ بیرونی.

> [!success] خلاصه
> Taxonomy: **registry → repository → image → container → process**. State: **volume** (توصیه‌شده)، **bind mount** (قوی‌تر، پرریسک‌تر)، **tmpfs** (فقط حافظه)، یا یک **سرویس بیرونی**. کلاسترها و orchestratorها (Kubernetes، Service Fabric، Swarm) *بالای* همهٔ این‌ها قرار دارند.

---

**قبلی:** [[09 - Docker Compose and DevPod Devcontainer]] · **بعدی:** [[11 - Docker on Linux]]

#docker/terminology
