---
title: Docker Terminology and Taxonomy
chapter: 10
section: Terminology and Taxonomy
tags:
  - docker
  - terminology
  - registry
  - orchestrator
  - volumes
created: 2026-11-15
---

> [!abstract] Chapter 10 — Terminology and Taxonomy
> The vocabulary: **image**, **container**, **volume**, **tag**, **multi-stage build**, **repository**, **registry**, **multi-arch image**, **Docker Hub**, **compose**, **cluster**, **orchestrator** — plus how containers keep **state and data** in a real application.

# 10 — Docker Terminology and Taxonomy

## ⬛ 1. The vocabulary

### Image

> [!quote] From the source
> A package with all the dependencies and information needed to create a container. An image includes: **all the dependencies** (such as frameworks), **deployment configuration** and **execution configuration**. Usually an image derives from multiple base images that are **layers stacked on top of each other** to form the container filesystem. An image is **immutable** once it has been created.

### Container

> [!quote] From the source
> An instance of a Docker image. A container represents the execution of **a single application, process or service**. It consists of the contents of a Docker image, an execution environment and a standard set of instructions. When scaling a service, you create **multiple instances of a container from the same image**; a batch job can also create multiple containers from the same image, **passing different parameters** to each instance.

### Volumes

> [!quote] From the source
> Offer a **writable filesystem** that the container can use. Since images are read-only but most programs need to write to the filesystem, volumes add a **writable layer** on top of the container image, so the programs have access to a writable filesystem.

### Tag

> [!quote] From the source
> A mark or label you can apply to images so that **different images or versions of the same image** (depending on the version number or the target environment) can be identified.

### Multi-stage build

> [!quote] From the source
> A feature, **since Docker 17.05 or higher**, that helps to **reduce the size of the final images**. For example, a large base image containing the **SDK** can be used for compiling and publishing, and then a small **runtime-only** base image can be used to host the application.

### Repository

> [!quote] From the source
> A collection of **related Docker images**, labeled with a tag that indicates the image version. Some repos contain multiple variants of a specific image — an image containing SDKs (heavier), an image containing only runtimes (lighter), etc. Those variants can be marked with **tags**. A single repo can contain **platform variants**, such as a Linux image and a Windows image.

### Registry

> [!quote] From the source
> A service that provides **access to repositories**. The default registry for most public images is **Docker Hub** (owned by Docker as an organization). A registry usually contains repositories from multiple teams. Companies often have **private registries** to store and manage images they've created. **Azure Container Registry** is another example.

### Multi-arch image

> [!quote] From the source
> For multi-architecture (or multi-platform), a Docker feature that simplifies the selection of the appropriate image according to the platform where Docker is running. For example, when a Dockerfile requests a base image `FROM mcr.microsoft.com/dotnet/sdk:7.0` from the registry, it actually gets `7.0-nanoserver-ltsc2022`, `7.0-nanoserver-1809` or `7.0-bullseye-slim`, **depending on the operating system and version where Docker is running**.

### Docker Hub

> [!quote] From the source
> A **public registry** to upload images and work with them. Docker Hub provides Docker image hosting, public or private registries, build triggers and web hooks, and integration with GitHub and Bitbucket.

### Compose

> [!quote] From the source
> A command-line tool and YAML file format with metadata for defining and running **multi-container** applications. You define a single application based on multiple images with one or more `.yml` files that can **override values depending on the environment**. (See [[09 - Docker Compose and DevPod Devcontainer]].)

### Cluster

> [!quote] From the source
> A collection of **Docker hosts** exposed as if it were a **single virtual Docker host**, so that the application can scale to multiple instances of the services spread across multiple hosts within the cluster. Docker clusters can be created with **Kubernetes, Azure Service Fabric, Docker Swarm and Mesosphere DC/OS**.

### Orchestrator

> [!quote] From the source
> A tool that simplifies the management of clusters and Docker hosts. Orchestrators enable you to manage images, containers and hosts through a **CLI or a graphical UI**. You can manage **container networking, configurations, load balancing, service discovery, high availability, Docker host configuration** and more. An orchestrator is responsible for **running, distributing, scaling and healing workloads** across a collection of nodes. Typically these products are the same ones that provide the cluster infrastructure, like **Kubernetes** and **Azure Service Fabric**.

## ⬛ 2. Basic taxonomy

> [!quote] From the source — the taxonomy diagram (picture, re-traced)
> **Registry** — *stores many* → **images** — *an instance of* → **container** — *runs* → **app process (service / web)**.
> Registries: on-premises private registries, **Docker Trusted Registry on-prem**, **Docker Hub**, **Docker Trusted Registry on-cloud**, **Azure Container Registry**, **AWS Container Registry**, **Google Container Registry**, **Quay** — the last four belonging to specific *public cloud vendors*.

```text
   REGISTRY  ──stores many──►  IMAGE  ──instance of──►  CONTAINER  ──runs──►  PROCESS
   (service)                  (static, persisted)      (writable layer)       (service / web)

   ┌ registries ────────────────────────────────────────────────────────────────────┐
   │ on-premises  ·  Docker Trusted Registry (on-prem)  ·  private registries       │
   │ Docker Hub   ·  Docker Trusted Registry (on-cloud)                             │
   │ public cloud : Azure Container Registry · AWS ECR · Google GCR/Artifact · Quay  │
   └───────────────────────────────────────────────────────────────────────────────┘
```

| Level | What it is | Count on a typical host |
| ----- | ---------- | ----------------------- |
| **Registry** | a service hosting repositories | many, remote |
| **Repository** | one name (`shop-api`) with many tags | a handful |
| **Image** | an immutable layer stack (`shop-api:1.4.2`) | hundreds (cached) |
| **Container** | a running instance of an image | a few |
| **Process** | what the entrypoint executes | one per container |

## ⬛ 3. Managing state and data

> [!quote] From the source
> In most cases, you can think of a container as **an instance of a process**. The following solutions are used to manage data in Docker applications.

### From the Docker host — as Docker volumes

| Kind | Behaviour | Risk / note |
| ---- | --------- | ----------- |
| **Volumes** | stored in an area of the host filesystem that is **managed by Docker** (`/var/lib/docker/volumes`) | the portable, recommended option; works on Linux and Windows |
| **Bind mounts** | map to **any folder** in the host filesystem, so access **cannot be controlled** from the Docker process | **security risk** — a container could access sensitive OS folders |
| **tmpfs mounts** | like virtual folders that exist **only in the host's memory** and are **never written** to the filesystem | lost on restart; good for secrets and scratch data |

```bash
# volume      (Docker manages the location)
docker run -d -v db-data:/var/lib/postgresql/data postgres:16

# bind mount  (you point at a host folder — mind the permissions)
docker run -d -v /srv/app/data:/app/data my-api:1.0.0

# tmpfs       (in memory only)
docker run -d --tmpfs /run/secrets my-api:1.0.0
```

### From remote storage

> [!quote] From the source
> - **Azure Storage** — geo-distributable storage, a good long-term persistence solution for containers.
> - Remote **relational databases** like **Azure SQL Database**, or **NoSQL** databases like **Azure Cosmos DB**.
> - **Cache services** like **Redis**.

> [!danger] The container filesystem is not storage
> Anything written outside a volume / bind mount lives in the container's **writable layer** and disappears with `docker rm`. That is why [[04 - Scale Up and Scale Out]] insists on externalising state *before* scaling replicas.

> [!tip] The decision in one line
> **Configuration** → env vars, **secrets** → secrets / tmpfs, **data** → a named volume or an external managed service.

> [!success] Recap
> Taxonomy: **registry → repository → image → container → process**. State: **volume** (recommended), **bind mount** (powerful, riskier), **tmpfs** (memory only), or an **external service**. Clusters and orchestrators (Kubernetes, Service Fabric, Swarm) sit *above* all of it.

---

**Prev:** [[09 - Docker Compose and DevPod Devcontainer]] · **Next:** [[11 - Docker on Linux]]

#docker/terminology
