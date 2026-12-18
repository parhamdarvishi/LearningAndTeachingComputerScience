---
title: اجزای Docker و CLI
lang: fa
dir: rtl
chapter: 7
section: اجزای Docker و CLI
tags:
  - docker
  - architecture
  - cli
  - dockerd
  - containerd
created: 2026-11-15
---

> [!abstract] فصل ۰۷ — اجزای Docker و CLI
> Docker یک سیستم **client–server** است: **CLI** از طریق یک REST API با **daemon** حرف می‌زند، و daemon از طریق **containerd** و **runc** — **imageها**، **containerها**، **networkها** و **volumeها** را مدیریت می‌کند. این یادداشت خروجی `docker version` از منبع را هم رمزگشایی می‌کند.

# ۰۷ — اجزای Docker و CLI

> [!quote] از منبع — دیاگرام اجزا (تصویر، بازترسیم‌شده)
> **Client** (`docker CLI`) → *مدیریت می‌کند* → **Server** (`docker daemon`) → *مدیریت می‌کند* → imageها، containerها، networkها، volumeها — که daemon آن‌ها را از یک **Dockerfile** (`COPY`، `FROM`، `RUN`، `CMD`، `ENV`، …) می‌سازد.

## 🟨 ۱. Client، daemon، runtime

```text
   ┌─────────────┐        REST over /var/run/docker.sock        ┌──────────────────┐
   │  docker CLI │  ───────────────────────────────────────►    │   dockerd        │
   │  (client)   │  ◄───────────────────────────────────────    │   (daemon)       │
   └─────────────┘        (http://localhost:2375, TCP if set)   └────────┬─────────┘
                                                                         │ gRPC
                                                                         ▼
                                                              ┌──────────────────┐
                                                              │   containerd     │
                                                              └────────┬─────────┘
                                                                       │ OCI runtime
                                                                       ▼
                                                              ┌──────────────────┐
                                                              │     runc         │
                                                              └────────┬─────────┘
                                                                       ▼
                                                            namespaces + cgroups
                                                            ── the container ──
```

| جزء | نقش |
| --------- | ---- |
| **Docker client** (`docker`) | همان CLIای که در آن تایپ می‌کنید؛ فقط REST call می‌فرستد |
| **Docker daemon** (`dockerd`) | callها را دریافت می‌کند، imageها را می‌سازد، objectها را مدیریت می‌کند |
| **`containerd`** | supervisor مربوط به container runtime: imageها را pull می‌کند، containerها را start/supervise می‌کند |
| **`runc`** | OCI runtime سطح‌پایین که واقعاً namespaces + cgroups را می‌سازد و process را `exec` می‌کند |
| **`docker-init`** | shim مخصوص PID 1 که با `--init` برای جمع‌آوری processهای zombie استفاده می‌شود |
| **Docker Desktop** | یک بستهٔ GUI + daemon برای macOS / Windows (daemon را در یک VM کوچک اجرا می‌کند) |

> [!info] چرا می‌توانید همان CLI را روی SSH استفاده کنید
> `DOCKER_HOST` کلاینت را به یک daemon راه دور اشاره می‌دهد. کلاینت **لازم نیست** روی همان ماشین containerها باشد:

```bash
export DOCKER_HOST=ssh://deploy@10.0.0.20
docker ps     # lists containers on 10.0.0.20
```

## 🟨 ۲. objectهایی که daemon مدیریت می‌کند

| object | دستور فهرست‌کردن | کجا زندگی می‌کند |
| ------ | --------------- | -------- |
| **image** | `docker images` | content store (`/var/lib/docker/…`) |
| **container** | `docker ps -a` | لایهٔ writable روی image |
| **volume** | `docker volume ls` | `/var/lib/docker/volumes` (filesystem مربوط به host) |
| **network** | `docker network ls` | driverهای bridge / overlay که daemon مدیریت می‌کند |
| **build cache** | `docker buildx du` | cache مربوط به buildkit |

## 🟨 ۳. رمزگشایی `docker version`

> [!quote] از منبع — خروجی ضبط‌شده (OCR پاک‌سازی‌شده)
> ```text
> C:\Users\Asus> docker version
> Client:
>  Cloud integration:  v1.0.35+desktop.13
>  Version:            27.x
>  API version:        1.45
>  Go version:         go1.21.9
>  Git commit:         <sha>
>  Built:              Tue Apr 30 11:48:43 2024
>  OS/Arch:            windows/amd64
>  Context:            default
>
> Server: Docker Desktop 4.30.0 (149282)
>  Engine:
>   Version:           26.1.1
>   API version:       1.45 (minimum version 1.24)
>   Go version:        go1.21.9
>   Git commit:        ac2de55
>   Built:             Tue Apr 30 11:48:28 2024
>   OS/Arch:           linux/amd64
>   Experimental:      false
>  containerd:
>   Version:           1.6.31
>   GitCommit:         <sha>
>  runc:
>   Version:           1.1.12
>   GitCommit:         v1.1.12-0-g51d5e94
>  docker-init:
>   Version:           0.19.0
> ```

| بلوک | چه چیزی به شما می‌گوید |
| ----- | ----------------- |
| **Client** | CLIای که **روی ماشین شما** نصب است |
| `Context: default` | CLI به کدام daemon وصل است (`docker context ls`) |
| **Server / Docker Desktop 4.30.0** | *engine* را Docker Desktop فراهم می‌کند |
| `Engine 26.1.1` | نسخهٔ `dockerd` |
| `API version 1.45 (minimum 1.24)` | client و daemon با API 1.45 حرف می‌زنند؛ قدیمی‌ترین APIای که daemon همچنان می‌پذیرد 1.24 است |
| **`OS/Arch: windows/amd64` (client)** در برابر **`linux/amd64` (server)** | CLI یک باینری Windows است، **daemon روی Linux اجرا می‌شود** — همان Linux VMِ Docker Desktop |
| `containerd 1.6.31` | supervisor runtime زیر daemon |
| `runc 1.1.12` | OCI runtimeای که process را می‌سازد |
| `docker-init 0.19.0` | shim مربوط به `--init` |

> [!warning] client و server دو نصب متفاوت‌اند
> دو خط `OS/Arch` **یکسان نیستند**، و این عادی است. عدم تطابق نسخه (client جدیدتر از server) معمولاً بی‌خطر است چون هر دو طرف بر سر نسخهٔ API مذاکره می‌کنند — اما یک daemon خیلی قدیمی ممکن است درخواست client را کاملاً رد کند.

> [!tip] سه دستوری که architecture را نشان می‌دهند
> `docker version` (client در برابر server)، `docker info` (driver، cgroups، root dir، registry)، `docker system df` (imageها / containerها / volumeها چقدر دیسک می‌خورند).

> [!success] خلاصه
> `docker` (client) → `dockerd` (daemon) → `containerd` → `runc` → **namespaces + cgroups**. هر دستوری که تایپ می‌کنید فقط یک API call در همان زنجیره است.

---

**قبلی:** [[06 - Virtual Machines vs Containers]] · **بعدی:** [[08 - Dockerfile and Docker Image]]

#docker/architecture
