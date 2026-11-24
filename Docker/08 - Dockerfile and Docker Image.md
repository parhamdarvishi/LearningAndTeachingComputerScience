---
title: Dockerfile and Docker Image
chapter: 8
section: Images and Dockerfile
tags:
  - docker
  - dockerfile
  - image
  - multistage
  - dotnet
created: 2026-11-15
---

> [!abstract] Chapter 08 — Images and Dockerfile
> The pipeline is **`Dockerfile` --build--> `Image` --run--> `Container`**. The Dockerfile is a plain text file with a fixed syntax; `docker build` turns it into an image, `docker run` starts a container from it, `docker push` publishes it to a registry.

# 08 — Dockerfile and Docker Image

> [!quote] From the source — the pipeline (picture, re-traced)
> `Dockerfile` --**Build**--> `Docker Image` --**Run**--> container.

```text
  Dockerfile            docker build                 docker run
  (recipes, text)  ──►  image : tag            ──►  container
                        (immutable, layered)        (a process + writable layer)
                              │
                              └── docker push ──►  registry  ──►  docker pull (elsewhere)
```

## 🟪 1. What is a Dockerfile?

> [!quote] From the source — definition
> - Using a unique syntax, a text configuration file known as a **Dockerfile** is created.
> - It provides **step-by-step instructions** for all the tasks you must execute in order to put together a Docker image.
> - This file is processed by the **`docker build`** command, creating a Docker image that may be started using the **`docker run`** command or pushed to an ongoing image repository.

> [!info] Every instruction creates a layer
> Each instruction (`FROM`, `COPY`, `RUN`, …) produces a **read-only layer**. Layers are cached and shared between images, which is why instruction **order** matters: put the things that rarely change (restore dependencies) above the things that change on every commit (copy the source).

## 🟪 2. The .NET multi-stage Dockerfile from the source

> [!quote] From the source — the slide (OCR cleaned, completed)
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

| Line | Why it is there |
| ---- | --------------- |
| `FROM … sdk:8.0 AS build` | the **big** image, only used to compile |
| `COPY *.csproj .` + `RUN dotnet restore` | restore before copying the source, so the NuGet layer is **cached** |
| `COPY . .` | the source — this is the layer that changes most often |
| `RUN dotnet publish -o /app` | produces the self-contained output folder |
| `FROM … aspnet:8.0` | the **small** runtime image — the SDK stays behind |
| `COPY --from=build /app .` | copies only the published output from the build stage |
| `USER $APP_UID` | runs as a **non-root** user (the `aspnet` images define it) |
| `ENTRYPOINT ["./aspnetapp"]` | the process the container runs — see [[02 - What is a Container]] |

> [!tip] Read the result
> The image contains the published app **plus** the ASP.NET runtime — **not** the SDK, not the sources, not NuGet's cache. That is what **multi-stage build** buys you ([[10 - Docker Terminology and Taxonomy]]).

> [!danger] `COPY . .` needs a `.dockerignore`
> Without a `.dockerignore`, `COPY . .` also copies `bin/`, `obj/`, `.git/` and local secrets into the build context and the image. Always ship one:

```text
# .dockerignore
bin/
obj/
.git/
.vs/
*.user
.env
```

> [!quote] From the source — reference link
> The source links the slides to <https://ray.so/X01w8Ftt> (a rendered copy of the Dockerfile above).

## 🟪 3. Dockerfile instructions

> [!quote] From the source — the instruction table (OCR cleaned)
> The source lists the instructions twice, in two columns; the duplicates (`ENV`) and the OCR slips (`SHEL`, `BUILD`, `HEALTHCH ECK`) are corrected below.

| Instruction | Purpose |
| ----------- | ------- |
| **`ADD`** | add local or remote files and directories (also unpacks local tarballs) |
| **`ARG`** | use build-time variables |
| **`CMD`** | specify the default command |
| **`COPY`** | copy files and directories |
| **`ENTRYPOINT`** | specify the default executable |
| **`ENV`** | set environment variables |
| **`EXPOSE`** | describe which ports your application is listening on |
| **`FROM`** | create a new build stage from a base image |
| **`HEALTHCHECK`** | check a container's health on startup |
| **`LABEL`** | add metadata to an image |
| **`MAINTAINER`** | specify the author of an image *(deprecated — use `LABEL`)* |
| **`ONBUILD`** | specify instructions for when the image is used in a build |
| **`RUN`** | execute build commands |
| **`SHELL`** | set the default shell of an image |
| **`STOPSIGNAL`** | specify the system call signal for exiting a container |
| **`USER`** | set user and group ID |
| **`VOLUME`** | create volume mounts |
| **`WORKDIR`** | change working directory |

> [!note] The OCR slip `BUILD`
> The source table shows a `BUILD` row. There is no `BUILD` instruction in the Dockerfile reference — it is `RUN` (execute build commands). The row is rendered as `RUN` above.

> [!info] `COPY` vs `ADD`
> `ADD` can fetch URLs and extract tarballs, which makes builds opaque. Prefer **`COPY`** unless you genuinely need one of those two behaviours.

## 🟪 4. The everyday commands

> [!example] The pipeline, as commands
> ```bash
> docker build -t my-image-name:1.0.0 .      # Dockerfile -> image
> docker images                              # list the images
> docker run -d -p 8080:8080 my-image-name:1.0.0   # image -> container
> docker ps                                  # show running containers
> docker tag  my-image-name:1.0.0 registry.local/my-image-name:1.0.0
> docker push registry.local/my-image-name:1.0.0   # -> registry
> docker pull registry.local/my-image-name:1.0.0   # <- registry
> ```

| Command | Reads / writes | Notes |
| ------- | -------------- | ----- |
| `docker build` | `Dockerfile` + context → **image** | `-t name:tag` sets the name; `-f` chooses another Dockerfile |
| `docker run` | **image** → **container** | `-d` detached, `-p host:container`, `--rm` delete on exit, `-it` interactive |
| `docker ps` | lists **containers** (`-a` includes stopped) | containers that exited disappear from the plain listing |
| `docker push` / `pull` | image ⇄ **registry** | needs `docker login` for a private registry |
| `docker exec` | runs a command **inside** a running container | `docker exec -it <name> sh` |

> [!success] Recap
> **Dockerfile** is the source, **image** is the compiled artifact, **container** is the running instance, **registry** is where the artifact is published. Everything in [[09 - Docker Compose and DevPod Devcontainer]] just automates this loop for several services at once.

---

**Prev:** [[07 - Docker Components and CLI]] · **Next:** [[09 - Docker Compose and DevPod Devcontainer]]

#docker/dockerfile
