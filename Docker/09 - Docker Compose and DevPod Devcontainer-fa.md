---
title: Docker Compose و DevPod Devcontainer
lang: fa
dir: rtl
chapter: 9
section: Compose و محیط‌های توسعه
tags:
  - docker
  - docker-compose
  - devcontainer
  - devpod
  - dotnet
created: 2026-11-15
---

> [!abstract] فصل ۰۹ — Compose و محیط‌های توسعه
> **Docker Compose** یک اپلیکیشن **چند-کانتینری** را از یک فایل YAML تعریف و اجرا می‌کند. **چطور یک اپلیکیشن .NET را dockerize کنیم** دستور چهارمرحله‌ای است. **DevPod** و **Dev Containers** همان ایده را به یک **environment قابل بازتولید توسعه‌دهنده** تبدیل می‌کنند که *داخل* یک container اجرا می‌شود.

# ۰۹ — Docker Compose و DevPod Devcontainer

## 🟥 ۱. چطور یک اپلیکیشن .NET را dockerize کنیم

> [!quote] از منبع — گام‌ها
> - پروژهٔ .NET را بسازید.
> - **Docker Desktop** را اجرا کنید.
> - دستور را هر جایی که `Dockerfile` وجود دارد اجرا کنید: `docker build -t my-image-name:tag .`
> - برای Docker Compose: `docker-compose up --build`

```bash
# 1. project
dotnet new webapi -n Shop.Api

# 2. Dockerfile at the root of the project (see 08 - Dockerfile and Docker Image)

# 3. build (the dot at the end is the build context)
docker build -t shop-api:1.0.0 .

# 4. run
docker run -d -p 8080:8080 --name shop-api shop-api:1.0.0
```

> [!warning] `docker-compose` در برابر `docker compose`
> `docker-compose` با خط تیره همان **Compose v1** است (منسوخ، Python). Docker مدرن Compose را به‌شکل یک **plugin** عرضه می‌کند: `docker compose up --build`. هر دو همان فایل را اجرا می‌کنند.

## 🟥 ۲. Docker Compose چیست

> [!quote] از منبع — تعریف
> **Docker Compose** یک **ابزار** است که برای **تعریف و اجرای اپلیکیشن‌های Docker چند-کانتینری** استفاده می‌شود.

> [!quote] از منبع — چه چیزی را ممکن می‌کند
> - تمام سرویس‌های اپلیکیشن شما (مثل **دیتابیس‌ها**، **APIها**، **frontendها** و غیره) را در یک **فایل YAML** واحد (`docker-compose.yml`) تعریف کنید.
> - این سرویس‌ها را با **یک دستور** شروع، متوقف و مدیریت کنید.
> - مطمئن شوید که سرویس‌ها می‌توانند از طریق یک **network مشترک** با هم **ارتباط** برقرار کنند.
> - سرویس‌ها را در زمان توسعه یا تست سریع **build**، **configure** و **scale** کنید.

### فایل `docker-compose.yml`

> [!quote] از منبع — فایل چه چیزی را توصیف می‌کند
> - **Services**: containerهایی که اجرا می‌شوند (مثلاً `api`، `db`).
> - **Volumes**: ذخیره‌سازی پایدار داده.
> - **Networks**: ارتباط بین سرویس‌ها.
> - **environment variableها**، portها، وابستگی‌ها و غیره.

```yaml
# compose.yaml  (docker-compose.yml — same format)
services:
  api:
    build: .                    # build from the local Dockerfile
    ports:
      - "8080:8080"             # host:container
    environment:
      ConnectionStrings__Default: "Host=db;Database=shop;Username=app;Password=secret"
    depends_on:
      - db                      # start order only, not readiness

  db:
    image: postgres:16          # a service can also come straight from an image
    environment:
      POSTGRES_DB: shop
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
    volumes:
      - db-data:/var/lib/postgresql/data   # named volume -> data survives

volumes:
  db-data:
```

| کلید | معنا |
| --- | ------- |
| `services` | یک ورودی به ازای هر container |
| `build` / `image` | build محلی، یا pull کردن یک image منتشر‌شده |
| `ports` | انتشار `host:container` |
| `environment` | env varهایی که به process داده می‌شود (`__` در config مربوط به .NET به `:` نگاشت می‌شود) |
| `volumes` | volume نام‌دار یا bind mount — پایداری داده |
| `depends_on` | **ترتیب start**، *نه* سلامت — اگر API به آماده‌بودن DB نیاز دارد، یک `healthcheck` + `condition: service_healthy` اضافه کنید |
| `networks` | Compose به‌طور پیش‌فرض هر سرویس را روی یک network پروژه‌ای می‌گذارد؛ سرویس‌ها همدیگر را **با نام سرویس** resolve می‌کنند (`Host=db`) |

```bash
docker compose up -d --build     # build all images, start all services
docker compose ps                # what is running
docker compose logs -f api       # follow the logs of one service
docker compose up -d --scale api=3   # scale out (see 04 - Scale Up and Scale Out)
docker compose down              # stop and remove (add -v to drop volumes)
```

> [!tip] نام سرویس‌ها همان نام‌های DNS هستند
> داخل network پروژه، `api` می‌تواند به دیتابیس در host **`db`** دسترسی پیدا کند. بین containerها `localhost` وجود ندارد — `localhost` داخل container `api` خودِ container `api` است.

### چه زمانی باید از Docker Compose استفاده کنیم؟

> [!quote] از منبع
> - در **توسعهٔ محلی** اپلیکیشن‌های چندسرویسی.
> - هنگام نوشتن **integration test** برای اپلیکیشن‌هایی که از سرویس‌های واقعی استفاده می‌کنند.
> - برای **environmentهای demo** یا ساختارهای staging.

> [!danger] Compose یک orchestrator نیست
> Compose روی **یک host** اجرا می‌شود و self-healing، reschedule کردن یا زمان‌بندی چند-node ندارد. برای کلاسترهای production به یک orchestrator نیاز دارید — ببینید [[10 - Docker Terminology and Taxonomy]].

## 🟥 ۳. DevPod و Dev Containers

> [!quote] از منبع — تعریف (OCR اصلاح‌شده)
> **DevPod** ابزاری است برای ساخت **environmentهای قابل بازتولید توسعه‌دهنده**. هر environment توسعه‌دهنده در یک **container جدا** اجرا می‌شود و از طریق یک **`devcontainer.json`** مشخص می‌شود. providerهای DevPod می‌توانند این containerها را روی **کامپیوتر محلی**، هر **ماشین راه دور** قابل‌دسترس، یا در یک **ابر عمومی یا خصوصی** بسازند. همچنین می‌توان DevPod را گسترش داد و **providerهای سفارشی** خودتان را نوشت.

```text
   devcontainer.json  ──►  the environment definition (image + features + mounts + extensions)
        │
        ├── local     : Docker Desktop / Docker Engine on your laptop
        ├── remote    : any SSH-reachable machine (devbox, on-prem server)
        └── cloud     : a public or private cloud provider
        │
        ▼
   a container that already has the SDK, the tools and the extensions you need
```

| ایده | معنا |
| ---- | ------- |
| **`devcontainer.json`** | *تنها* منبع حقیقت برای environment توسعه: image پایه، `postCreateCommand`، portهای forward‌شده، extensionهای editor، mountها |
| **Dev Container** | container در حال اجرایی که از آن فایل ساخته می‌شود؛ VS Code / JetBrains *داخل* آن اجرا می‌شوند |
| **DevPod** | ابزاری **client-only** که آن container را **هر جایی** (local، SSH، ابر) می‌سازد و IDE را روی آن باز می‌کند — بدون نیاز به کامپوننت server |
| **Provider** | backend قابل‌وصل که می‌داند container را *کجا* بسازد |

```jsonc
// .devcontainer/devcontainer.json — the minimum
{
  "name": "shop-api",
  "image": "mcr.microsoft.com/dotnet/sdk:8.0",
  "forwardPorts": [8080],
  "postCreateCommand": "dotnet restore",
  "customizations": {
    "vscode": { "extensions": ["ms-dotnettools.csharp"] }
  }
}
```

```bash
devpod up .                    # create the env with the default provider
devpod up . --provider ssh     # ... on a remote machine
devpod up . --ide vscode       # ... and open VS Code inside it
```

> [!info] چرا این در پوشهٔ Docker جا دارد
> یک Dev Container **همان ایدهٔ [[08 - Dockerfile and Docker Image]]** است، اما اعمال‌شده روی *ابزارهای شما* به‌جای *اپلیکیشن شما*: به‌جای اینکه «.NET 8، node و پنج extension را روی هر لپ‌تاپ نصب کن»، آن‌ها را **در یک image pin می‌کنید**. environment به یک artifact تبدیل می‌شود که می‌توانید دوباره build و به اشتراک بگذارید.

> [!warning] کدتان را در image مربوط به dev نپزید
> container توسعه باید **workspace** را به‌شکل یک volume mount کند و فقط *ابزارها* را در image نصب کند. اگر `COPY . .` را در یک image dev انجام دهید، هر ویرایش به rebuild نیاز دارد — دقیقاً همان از دست رفتن productivity که این ابزار برای رفع آن وجود دارد.

> [!success] خلاصه
> **Compose** = یک YAML برای *سرویس‌های اپلیکیشن*. **Dev Container / DevPod** = یک JSON برای *environment توسعه‌دهنده*، قابل اجرا به‌صورت محلی، روی SSH یا در ابر. هر دو از یک قاعده پیروی می‌کنند: *در یک فایل تعریف کن، سپس از آن فایل build کن*.

---

**قبلی:** [[08 - Dockerfile and Docker Image]] · **بعدی:** [[10 - Docker Terminology and Taxonomy]]

#docker/compose
