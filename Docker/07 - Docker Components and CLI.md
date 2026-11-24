---
title: Docker Components and CLI
chapter: 7
section: Docker Components and CLI
tags:
  - docker
  - architecture
  - cli
  - dockerd
  - containerd
created: 2026-11-15
---

> [!abstract] Chapter 07 — Docker Components and CLI
> Docker is a **client–server** system: the **CLI** talks over a REST API to the **daemon**, which manages **images**, **containers**, **networks** and **volumes** through **containerd** and **runc**. This note also decodes the `docker version` output from the source.

# 07 — Docker Components and CLI

> [!quote] From the source — the component diagram (picture, re-traced)
> **Client** (`docker CLI`) → *manages* → **Server** (`docker daemon`) → *manages* → images, containers, networks, volumes — which the daemon builds from a **Dockerfile** (`COPY`, `FROM`, `RUN`, `CMD`, `ENV`, …).

## 🟨 1. Client, daemon, runtime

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

| Component | Role |
| --------- | ---- |
| **Docker client** (`docker`) | the CLI you type into; it only sends REST calls |
| **Docker daemon** (`dockerd`) | receives the calls, builds images, manages objects |
| **`containerd`** | the container runtime supervisor: pulls images, starts/supervises containers |
| **`runc`** | the low-level OCI runtime that actually creates namespaces + cgroups and `exec`s the process |
| **`docker-init`** | PID 1 shim used with `--init` to reap zombie processes |
| **Docker Desktop** | a GUI + daemon bundle for macOS / Windows (it runs the daemon in a small VM) |

> [!info] Why you can use the same CLI over SSH
> `DOCKER_HOST` points the client at a remote daemon. The client does **not** need to be on the same machine as the containers:

```bash
export DOCKER_HOST=ssh://deploy@10.0.0.20
docker ps     # lists containers on 10.0.0.20
```

## 🟨 2. The objects the daemon manages

| Object | Command to list | Lives in |
| ------ | --------------- | -------- |
| **image** | `docker images` | content store (`/var/lib/docker/…`) |
| **container** | `docker ps -a` | writable layer on top of the image |
| **volume** | `docker volume ls` | `/var/lib/docker/volumes` (host filesystem) |
| **network** | `docker network ls` | bridge / overlay drivers managed by the daemon |
| **build cache** | `docker buildx du` | buildkit cache |

## 🟨 3. Decoding `docker version`

> [!quote] From the source — the captured output (OCR cleaned)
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

| Block | What it tells you |
| ----- | ----------------- |
| **Client** | the CLI that is installed **on your machine** |
| `Context: default` | which daemon the CLI is connected to (`docker context ls`) |
| **Server / Docker Desktop 4.30.0** | the *engine* is provided by Docker Desktop |
| `Engine 26.1.1` | the `dockerd` version |
| `API version 1.45 (minimum 1.24)` | client and daemon speak API 1.45; the oldest API the daemon still accepts is 1.24 |
| **`OS/Arch: windows/amd64` (client)** vs **`linux/amd64` (server)** | the CLI is a Windows binary, the **daemon runs Linux** — that is Docker Desktop's Linux VM |
| `containerd 1.6.31` | the runtime supervisor below the daemon |
| `runc 1.1.12` | the OCI runtime that creates the process |
| `docker-init 0.19.0` | the `--init` shim |

> [!warning] Client and server are two different installs
> The two `OS/Arch` lines are **not** the same, and that is normal. A version mismatch (client newer than server) is usually harmless because both sides negotiate the API version — but a very old daemon may reject the client's request outright.

> [!tip] The three commands that show the architecture
> `docker version` (client vs server), `docker info` (driver, cgroups, root dir, registry), `docker system df` (how much disk images / containers / volumes consume).

> [!success] Recap
> `docker` (client) → `dockerd` (daemon) → `containerd` → `runc` → **namespaces + cgroups**. Any command you type is just an API call along that chain.

---

**Prev:** [[06 - Virtual Machines vs Containers]] · **Next:** [[08 - Dockerfile and Docker Image]]

#docker/architecture
