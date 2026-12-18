---
title: Dockerfile و Docker Image
lang: fa
dir: rtl
chapter: 8
section: Imageها و Dockerfile
tags:
  - docker
  - dockerfile
  - image
  - multistage
  - dotnet
created: 2026-11-15
---

> [!abstract] فصل ۰۸ — Imageها و Dockerfile
> خط لوله این است: **`Dockerfile` --build--> `Image` --run--> `Container`**. Dockerfile یک فایل متنی ساده با syntax ثابت است؛ `docker build` آن را به یک image تبدیل می‌کند، `docker run` یک container از آن راه می‌اندازد، `docker push` آن را در یک registry منتشر می‌کند.

# ۰۸ — Dockerfile و Docker Image

> [!quote] از منبع — خط لوله (تصویر، بازترسیم‌شده)
> `Dockerfile` --**Build**--> `Docker Image` --**Run**--> container.

```text
  Dockerfile            docker build                 docker run
  (recipes, text)  ──►  image : tag            ──►  container
                        (immutable, layered)        (a process + writable layer)
                              │
                              └── docker push ──►  registry  ──►  docker pull (elsewhere)
```

## 🟪 ۱. Dockerfile چیست؟

> [!quote] از منبع — تعریف
> - با استفاده از یک syntax یکتا، یک فایل config متنی به نام **Dockerfile** ساخته می‌شود.
> - این فایل **دستورهای گام‌به‌گام** را برای تمام کارهایی که باید انجام دهید تا یک Docker image بسازید فراهم می‌کند.
> - این فایل توسط دستور **`docker build`** پردازش می‌شود و یک Docker image می‌سازد که می‌تواند با دستور **`docker run`** اجرا شود یا به یک repository image برود.

> [!info] هر instruction یک لایه می‌سازد
> هر instruction (`FROM`، `COPY`، `RUN`، …) یک **لایهٔ read-only** تولید می‌کند. لایه‌ها cache می‌شوند و بین imageها به اشتراک گذاشته می‌شوند، به همین دلیل **ترتیب** instructionها مهم است: چیزهایی را که به‌ندرت تغییر می‌کنند (restore کردن dependencyها) بالاتر از چیزهایی بگذارید که با هر commit تغییر می‌کنند (کپی کردن سورس).

## 🟪 ۲. Dockerfile چندمرحله‌ای (.NET) از منبع

> [!quote] از منبع — اسلاید (OCR پاک‌سازی‌شده، کامل‌شده)
> ```dockerfile
> # stage 1: build with the SDK
> FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
> WORKDIR /source
> COPY *.csproj .
> RUN dotnet restore
> COPY . .
> RUN dotnet publish -o /app
>
> # stage 2: run with the small runtime image
> FROM mcr.microsoft.com/dotnet/aspnet:8.0
> WORKDIR /app
> COPY --from=build /app .
> USER $APP_UID
> ENTRYPOINT ["./aspnetapp"]
> ```

| خط | چرا آن‌جاست |
| ---- | --------------- |
| `FROM … sdk:8.0 AS build` | image **بزرگ**، فقط برای compile استفاده می‌شود |
| `COPY *.csproj .` + `RUN dotnet restore` | restore قبل از کپی سورس، تا لایهٔ NuGet **cache** شود |
| `COPY . .` | سورس — این لایه‌ای است که بیشتر از همه تغییر می‌کند |
| `RUN dotnet publish -o /app` | پوشهٔ خروجی self-contained را تولید می‌کند |
| `FROM … aspnet:8.0` | image **کوچک** runtime — SDK عقب می‌ماند |
| `COPY --from=build /app .` | فقط خروجی publish را از مرحلهٔ build کپی می‌کند |
| `USER $APP_UID` | به‌عنوان یک user **non-root** اجرا می‌کند (imageهای `aspnet` آن را تعریف می‌کنند) |
| `ENTRYPOINT ["./aspnetapp"]` | processی که container اجرا می‌کند — ببینید [[02 - What is a Container]] |

> [!tip] نتیجه را بخوانید
> image شامل اپلیکیشن publish‌شده **به‌همراه** ASP.NET runtime است — **نه** SDK، نه سورس‌ها، نه cache مربوط به NuGet. این همان چیزی است که **multi-stage build** برای شما می‌خرد ([[10 - Docker Terminology and Taxonomy]]).

> [!danger] `COPY . .` به یک `.dockerignore` نیاز دارد
> بدون یک `.dockerignore`، دستور `COPY . .` هم `bin/`، `obj/`، `.git/` و secretهای محلی را داخل build context و image کپی می‌کند. همیشه یکی بفرستید:

```text
# .dockerignore
bin/
obj/
.git/
.vs/
*.user
.env
```

> [!quote] از منبع — لینک مرجع
> منبع اسلایدها را به <https://ray.so/X01w8Ftt> لینک می‌دهد (یک کپی رندر‌شده از Dockerfile بالا).

## 🟪 ۳. instructionهای Dockerfile

> [!quote] از منبع — جدول instructionها (OCR پاک‌سازی‌شده)
> منبع instructionها را دو بار و در دو ستون فهرست کرده است؛ موارد تکراری (`ENV`) و لغزش‌های OCR (`SHEL`، `BUILD`، `HEALTHCH ECK`) در زیر تصحیح شده‌اند.

| Instruction | هدف |
| ----------- | ------- |
| **`ADD`** | فایل‌ها و پوشه‌های محلی یا راه دور را اضافه می‌کند (و tarballهای محلی را هم unpack می‌کند) |
| **`ARG`** | از متغیرهای زمان build استفاده می‌کند |
| **`CMD`** | دستور پیش‌فرض را مشخص می‌کند |
| **`COPY`** | فایل‌ها و پوشه‌ها را کپی می‌کند |
| **`ENTRYPOINT`** | فایل اجرایی پیش‌فرض را مشخص می‌کند |
| **`ENV`** | environment variableها را تنظیم می‌کند |
| **`EXPOSE`** | مشخص می‌کند اپلیکیشن شما روی کدام portها گوش می‌دهد |
| **`FROM`** | یک مرحلهٔ build جدید از یک image پایه می‌سازد |
| **`HEALTHCHECK`** | سلامت یک container را هنگام startup بررسی می‌کند |
| **`LABEL`** | metadata به image اضافه می‌کند |
| **`MAINTAINER`** | نویسندهٔ image را مشخص می‌کند *(منسوخ — از `LABEL` استفاده کنید)* |
| **`ONBUILD`** | instructionهایی برای زمانی که image در یک build استفاده می‌شود مشخص می‌کند |
| **`RUN`** | دستورهای build را اجرا می‌کند |
| **`SHELL`** | shell پیش‌فرض image را تنظیم می‌کند |
| **`STOPSIGNAL`** | signal مربوط به system call برای خروج container را مشخص می‌کند |
| **`USER`** | user و group ID را تنظیم می‌کند |
| **`VOLUME`** | volume mount می‌سازد |
| **`WORKDIR`** | پوشهٔ کاری را تغییر می‌دهد |

> [!note] لغزش OCR در `BUILD`
> جدول منبع یک ردیف `BUILD` نشان می‌دهد. در مرجع Dockerfile هیچ instructionای به نام `BUILD` وجود ندارد — آن `RUN` است (اجرای دستورهای build). ردیف در بالا به‌شکل `RUN` رندر شده است.

> [!info] `COPY` در برابر `ADD`
> `ADD` می‌تواند URLها را fetch کند و tarballها را extract کند، که buildها را opaque می‌کند. تا وقتی واقعاً به یکی از این دو رفتار نیاز ندارید، **`COPY`** را ترجیح دهید.

## 🟪 ۴. دستورهای روزمره

> [!example] خط لوله، به‌شکل دستور
> ```bash
> docker build -t my-image-name:1.0.0 .      # Dockerfile -> image
> docker images                              # list the images
> docker run -d -p 8080:8080 my-image-name:1.0.0   # image -> container
> docker ps                                  # show running containers
> docker tag  my-image-name:1.0.0 registry.local/my-image-name:1.0.0
> docker push registry.local/my-image-name:1.0.0   # -> registry
> docker pull registry.local/my-image-name:1.0.0   # <- registry
> ```

| دستور | می‌خواند / می‌نویسد | نکته‌ها |
| ------- | -------------- | ----- |
| `docker build` | `Dockerfile` + context → **image** | `-t name:tag` نام را تنظیم می‌کند؛ `-f` یک Dockerfile دیگر را انتخاب می‌کند |
| `docker run` | **image** → **container** | `-d` detached، `-p host:container`، `--rm` حذف هنگام خروج، `-it` تعاملی |
| `docker ps` | **containerها** را فهرست می‌کند (`-a` شامل متوقف‌شده‌ها هم می‌شود) | containerهایی که خارج شده‌اند از فهرست ساده حذف می‌شوند |
| `docker push` / `pull` | image ⇄ **registry** | برای registry خصوصی به `docker login` نیاز دارد |
| `docker exec` | یک دستور را **داخل** یک container در حال اجرا اجرا می‌کند | `docker exec -it <name> sh` |

> [!success] خلاصه
> **Dockerfile** سورس است، **image** artifact کامپایل‌شده، **container** نمونهٔ در حال اجرا، و **registry** جایی است که artifact در آن منتشر می‌شود. هر چیزی در [[09 - Docker Compose and DevPod Devcontainer]] فقط همین حلقه را برای چند سرویس به‌طور هم‌زمان خودکار می‌کند.

---

**قبلی:** [[07 - Docker Components and CLI]] · **بعدی:** [[09 - Docker Compose and DevPod Devcontainer]]

#docker/dockerfile
