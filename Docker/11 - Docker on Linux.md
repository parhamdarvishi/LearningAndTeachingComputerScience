---
title: Docker on Linux
chapter: 11
section: Docker on Linux
tags:
  - docker
  - linux
  - installation
  - apt
  - ubuntu
created: 2026-11-15
---

> [!abstract] Chapter 11 — Docker on Linux
> The manual install of Docker Engine on Ubuntu/Debian: **log in, check the box**, decide between **`docker.io`** and the **official Docker repository**, add the **GPG key** and the **apt source**, install **`docker-ce`**, then verify with **`systemctl`** and **`hello-world`**.

# 11 — Docker on Linux

## 🟦 1. After logging in to the server

> [!quote] From the source — the first checks
> - `pwd` — Print Working Directory
> - `df -h` — Disk Free
> - `whoami` — Who am I

```bash
pwd            # where am I?
df -h          # do I have disk space for images and volumes?
whoami         # am I root, or do I need sudo?
docker --version
```

| Command | Why it matters before an install |
| ------- | -------------------------------- |
| `pwd` | confirms you are not inside a sensitive directory |
| `df -h` | images + volumes need space; `/var/lib/docker` grows quickly |
| `whoami` | tells you whether `sudo` is required |

## 🟦 2. Two ways to install

> [!quote] From the source
> - Install by **`docker.io`**
> - Install by **Docker Engine**

| | `docker.io` (distro package) | **Docker Engine** (official repo) |
| --- | --- | --- |
| Source | Ubuntu/Debian repositories | `download.docker.com` |
| Version | whatever the distro ships (often older) | current |
| Updates | with `apt upgrade` of the distro | with the Docker repo |
| Compose plugin / buildx | may be missing or old | `docker-compose-plugin`, `docker-buildx-plugin` available |
| Best for | a quick throwaway VM | servers, CI, anything you keep |

```bash
# the short path (distro package)
sudo apt update && sudo apt install -y docker.io
```

## 🟦 3. Before installing Docker Engine

> [!quote] From the source — prerequisites
> - `sudo apt update`
> - `sudo apt install ca-certificates curl`
> - `sudo install -m 0755 -d /etc/apt/keyrings`
> - `sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc`
> - `sudo chmod a+r /etc/apt/keyrings/docker.asc`

```bash
sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

| Step | Purpose |
| ---- | ------- |
| `ca-certificates` + `curl` | HTTPS to `download.docker.com` |
| `install -m 0755 -d /etc/apt/keyrings` | creates the keyring directory with the right permissions |
| `curl … -o /etc/apt/keyrings/docker.asc` | downloads Docker's **GPG key** (apt must trust the repo) |
| `chmod a+r` | makes the key readable by `apt` |

> [!tip] Check the network first — can this box reach Docker Hub?
> Every step below needs HTTPS to Docker's hosts. Before blaming apt, confirm the registry is reachable:
>
> ```bash
> curl -I --connect-timeout 10 \
>   "https://auth.docker.io/token?service=registry.docker.io"
> ```
>
> | Result | Meaning |
> | ------ | ------- |
> | `HTTP/2 401` | **good** — the request reached Docker Hub (401 = no token sent yet) |
> | `curl: (28) Connection timed out` | DNS / proxy / firewall blocks `auth.docker.io` |
> | `Could not resolve host` | DNS problem — fix `/etc/resolv.conf` or the proxy env vars |
> | `curl: (60) SSL certificate problem` | `ca-certificates` missing or a TLS-inspecting proxy |
>
> If `curl` needs a proxy, export `HTTPS_PROXY` / `HTTP_PROXY` (and `NO_PROXY`) first; Docker itself reads the same variables from `~/.docker/config.json` or the systemd unit.

## 🟦 4. Add the repository

> [!quote] From the source — the apt source file
> ```bash
> sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
> Types: deb
> URIs: https://download.docker.com/linux/ubuntu
> Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
> Components: stable
> Architectures: $(dpkg --print-architecture)
> Signed-By: /etc/apt/keyrings/docker.asc
> EOF
> ```

| Line | Meaning |
| ---- | ------- |
| `Types: deb` | a binary Debian repository |
| `URIs:` | where the packages live |
| `Suites:` | the **codename** of your release (`jammy`, `noble`, …) read from `/etc/os-release` |
| `Components: stable` | the stable channel (`test` / `nightly` also exist) |
| `Architectures:` | `dpkg --print-architecture` → `amd64`, `arm64`, … |
| `Signed-By:` | the **key file** apt must verify the repo with |

> [!note] Debian instead of Ubuntu
> For Debian use `https://download.docker.com/linux/debian` and `${VERSION_CODENAME}` (`bookworm`, `trixie`, …). The structure of the file is otherwise identical.

## 🟦 5. Install the packages

> [!quote] From the source — after adding the repository
> - `sudo apt update`
> - `sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin`

```bash
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

| Package | Contains |
| ------- | -------- |
| `docker-ce` | the **daemon** (`dockerd`) — see [[07 - Docker Components and CLI]] |
| `docker-ce-cli` | the `docker` **client** |
| `containerd.io` | the container runtime supervisor |
| `docker-buildx-plugin` | `docker buildx` — modern builder (multi-stage, multi-arch) |
| `docker-compose-plugin` | `docker compose` (v2) — see [[09 - Docker Compose and DevPod Devcontainer]] |

> [!note] The source writes `docker-composeplugin`
> That is an OCR artifact. The package name is **`docker-compose-plugin`**.

## 🟦 6. After installing — verify

> [!quote] From the source — the checks
> - `sudo systemctl status docker`
> - `sudo docker --version`
> - `sudo docker run hello-world`

```bash
sudo systemctl status docker        # is the daemon active (running)?
sudo docker --version               # client version
sudo docker run hello-world         # the end-to-end test: pull + run
sudo docker info                    # driver, cgroups, storage, root dir
```

```text
   systemctl status docker
   ● docker.service - Docker Application Container Engine
        Active: active (running)          ← the daemon is up
   ───────────────────────────────────────────────────────────────
   sudo docker run hello-world
   Unable to find image 'hello-world:latest' locally   ← pulled from Docker Hub
   … Hello from Docker!                                ← the container ran
```

| Check | Confirms |
| ----- | -------- |
| `systemctl status docker` | the daemon started and stays up at boot |
| `docker --version` | the client is on `PATH` |
| `docker run hello-world` | the daemon can pull an image and start a container |
| `docker info` | the storage driver, the cgroup version, and that no proxy/registry issue exists |

> [!tip] Two post-install conveniences
> ```bash
> # 1. run docker without sudo
> sudo groupadd docker          # may already exist
> sudo usermod -aG docker $USER # log out and back in afterwards
>
> # 2. start on boot
> sudo systemctl enable --now docker
> ```

> [!danger] Adding yourself to the `docker` group is root-equivalent
> Members of `docker` can mount the host filesystem with `docker run -v /:/host …`. Treat membership as **root access**, and prefer a rootless setup on shared machines.

> [!warning] `hello-world` fails but everything else looks fine
> The usual causes, in order: the daemon is not running (`systemctl status docker`), the server has **no outbound internet** to Docker Hub (corporate proxy / firewall), or DNS inside the daemon is broken. Configure a proxy in `/etc/docker/daemon.json` under `proxies` rather than exporting env vars for the daemon.

> [!success] Recap
> `apt update` → key + `docker.sources` → `apt install docker-ce …` → `systemctl status docker` → `docker run hello-world`. If `hello-world` prints its greeting, [[07 - Docker Components and CLI]]'s whole chain (client → daemon → containerd → runc) is working.

---

**Back to:** [[00 - Index]] · **Prev:** [[10 - Docker Terminology and Taxonomy]]

#docker/linux

