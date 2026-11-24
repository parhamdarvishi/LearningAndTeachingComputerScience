---
title: Docker Compose and DevPod Devcontainer
chapter: 9
section: Compose and Dev Environments
tags:
  - docker
  - docker-compose
  - devcontainer
  - devpod
  - dotnet
created: 2026-11-15
---

> [!abstract] Chapter 09 — Compose and Dev Environments
> **Docker Compose** defines and runs a **multi-container** application from one YAML file. **How to dockerize a .NET app** is the four-step recipe. **DevPod** and **Dev Containers** turn the same idea into a **reproducible developer environment** that runs *in* a container.

# 09 — Docker Compose and DevPod Devcontainer

## 🟥 1. How to dockerize an app in .NET

> [!quote] From the source — the steps
> - Create the .NET project.
> - Run **Docker Desktop**.
> - Run the command wherever the `Dockerfile` exists: `docker build -t my-image-name:tag .`
> - For Docker Compose: `docker-compose up --build`

```bash
# 1. project
dotnet new webapi -n Shop.Api

# 2. Dockerfile at the root of the project (see 08 - Dockerfile and Docker Image)

# 3. build (the dot at the end is the build context)
docker build -t shop-api:1.0.0 .

# 4. run
docker run -d -p 8080:8080 --name shop-api shop-api:1.0.0
```

> [!warning] `docker-compose` vs `docker compose`
> The hyphenated `docker-compose` is **Compose v1** (deprecated, Python). Modern Docker ships Compose as a **plugin**: `docker compose up --build`. Both run the same file.

## 🟥 2. What Docker Compose is

> [!quote] From the source — definition
> **Docker Compose** is a **tool** used for **defining and running multi-container Docker applications**.

> [!quote] From the source — what it allows
> - Define all your app's services (like **databases**, **APIs**, **frontends**, etc.) in a single **YAML file** (`docker-compose.yml`).
> - Start, stop and manage these services with a **single command**.
> - Ensure services can **communicate** with each other via a **shared network**.
> - **Build**, **configure** and **scale** services quickly during development or testing.

### The `docker-compose.yml` file

> [!quote] From the source — what the file describes
> - **Services**: the containers to run (e.g. `api`, `db`).
> - **Volumes**: persistent data storage.
> - **Networks**: communication between services.
> - **Environment variables**, ports, dependencies, etc.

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

| Key | Meaning |
| --- | ------- |
| `services` | one entry per container |
| `build` / `image` | build locally, or pull a published image |
| `ports` | `host:container` publishing |
| `environment` | env vars handed to the process (`__` maps to `:` in .NET config) |
| `volumes` | named volume or bind mount — persistence |
| `depends_on` | **start order**, *not* health — add a `healthcheck` + `condition: service_healthy` if the API needs the DB ready |
| `networks` | Compose puts every service on one project network by default; services resolve each other **by service name** (`Host=db`) |

```bash
docker compose up -d --build     # build all images, start all services
docker compose ps                # what is running
docker compose logs -f api       # follow the logs of one service
docker compose up -d --scale api=3   # scale out (see 04 - Scale Up and Scale Out)
docker compose down              # stop and remove (add -v to drop volumes)
```

> [!tip] Service names are DNS names
> Inside the project network, `api` can reach the database at host **`db`**. There is no `localhost` between containers — `localhost` inside the `api` container is the `api` container itself.

### When should you use Docker Compose?

> [!quote] From the source
> - During **local development** of multi-service apps.
> - When writing **integration tests** for apps using real services.
> - For **demo environments** or staging setups.

> [!danger] Compose is not an orchestrator
> Compose runs on **one host** and has no self-healing, rescheduling or multi-node scheduling. For production clusters you need an orchestrator — see [[10 - Docker Terminology and Taxonomy]].

## 🟥 3. DevPod & Dev Containers

> [!quote] From the source — definition (OCR repaired)
> **DevPod** is a tool used to create **reproducible developer environments**. Each developer environment runs in a **separate container** and is specified through a **`devcontainer.json`**. DevPod providers can create these containers on the **local computer**, any reachable **remote machine**, or in a **public or private cloud**. It's also possible to extend DevPod and write your own **custom providers**.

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

| Idea | Meaning |
| ---- | ------- |
| **`devcontainer.json`** | the *single* source of truth for the dev environment: base image, `postCreateCommand`, forwarded ports, editor extensions, mounts |
| **Dev Container** | the running container built from that file; VS Code / JetBrains run *inside* it |
| **DevPod** | a **client-only** tool that creates that container **anywhere** (local, SSH, cloud) and opens the IDE on it — no server component required |
| **Provider** | the pluggable backend that knows *where* to create the container |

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

> [!info] Why this belongs in a Docker folder
> A Dev Container is **the same idea as [[08 - Dockerfile and Docker Image]]**, applied to *your tools* instead of *your app*: instead of “install .NET 8, node and five extensions on every laptop”, you **pin them in an image**. The environment becomes an artifact you can rebuild and share.

> [!warning] Don't bake your code into the dev image
> The dev container should mount the **workspace** as a volume and install only the *tools* in the image. If you `COPY . .` into a dev image, every edit needs a rebuild — the exact productivity loss the tool exists to remove.

> [!success] Recap
> **Compose** = one YAML for the *services of the app*. **Dev Container / DevPod** = one JSON for the *environment of the developer*, runnable locally, over SSH or in the cloud. Both follow the same rule: *define it in a file, then build it from the file*.

---

**Prev:** [[08 - Dockerfile and Docker Image]] · **Next:** [[10 - Docker Terminology and Taxonomy]]

#docker/compose
