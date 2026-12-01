---
title: apt - Advanced Package Tool and Disk Hygiene
chapter: 23
section: Getting Software
tags:
  - linux
  - apt
  - sources.list
  - docker
  - disk
created: 2026-11-27
---

> [!abstract] Chapter 23 — Getting Software
> `apt` is a **cache + solver + downloader** on top of `dpkg`. Almost every "advanced" question about it is one of three: *where does it get packages from* (`/etc/apt/sources.list` and `sources.list.d/`), *why is my disk full* (`/var/lib/apt/lists` and `/var/cache/apt/archives`), or *which flavour of Docker am I installing* (`docker-ce` vs `docker-ee` vs `docker.io`). This chapter answers all three with measured numbers from a real 8 GB box.

# 23 — `apt`, the three directories, and Docker

## 1. What each command really does

| Command | Does | Disk effect |
| ------- | ---- | ----------- |
| `apt update` | downloads the **package indexes** (`Packages`, `InRelease`) into `/var/lib/apt/lists/` | grows; **does not** install anything |
| `apt upgrade` | installs newer versions of what is installed, **never removes** | downloads `.deb` into `/var/cache/apt/archives/` |
| `apt full-upgrade` | like upgrade, but **may remove** packages to resolve conflicts | — |
| `apt install pkg` | solver + download + `dpkg -i` | both caches |
| `apt remove pkg` | uninstall, keep `/etc` config | — |
| `apt purge pkg` | uninstall **and** delete config | — |
| `apt autoremove` | drop packages nobody needs any more | frees space |
| `apt clean` / `apt-get clean` | **delete every `.deb`** in `archives/` | frees space |
| `apt autoclean` | delete only `.deb` files that are no longer downloadable | frees space, safely |
| `apt -f install` | fix broken dependencies (chapter 22) | — |
| `apt list --upgradable` | what `upgrade` would change | — |
| `apt show pkg` / `apt-cache policy pkg` | metadata / **which repo & version wins** | — |

```text
$ apt-cache policy nginx
nginx:
  Installed: 1.24.0-2ubuntu7.1
  Candidate: 1.24.0-2ubuntu7.1
  Version table:
 *** 1.24.0-2ubuntu7.1 500
        500 http://archive.ubuntu.com/ubuntu noble-updates/main amd64 Packages
        100 /var/lib/dpkg/status
```

> [!tip] `apt-cache policy` is the debugging tool for "why is it installing the old version"
> It prints the **candidate** (what `apt install` would choose) and every source that offers the package, with a **priority** (`500` = normal repo, `100` = installed-only, `1001` = pinned/`Pin-Priority`). If a vendor repo is shadowed by the distro repo, this is the screen that tells you why — and `apt-mark hold` / a `Pin-Priority` is the fix.

## 2. `sources.list` — where packages come from

The modern layout on Ubuntu 24.04 is **one file per source** in `/etc/apt/sources.list.d/`, in the deb822 format (the same format [[Docker/11 - Docker on Linux]] generates for Docker):

```bash
# /etc/apt/sources.list.d/ubuntu.sources
Types: deb
URIs: http://archive.ubuntu.com/ubuntu/
Suites: noble noble-updates noble-backports
Components: main restricted universe multiverse
Signed-By: /usr/share/keyrings/ubuntu-archive-keyring.gpg

Types: deb
URIs: http://security.ubuntu.com/ubuntu/
Suites: noble-security
Components: main restricted universe multiverse
Signed-By: /usr/share/keyrings/ubuntu-archive-keyring.gpg
```

| Field | Meaning | Wrong value → |
| ----- | ------- | ------------- |
| `Types:` | `deb` (binary), `deb-src` (source) | no packages / downloads source trees |
| `URIs:` | the mirror base URL | `404` / `Could not connect` |
| `Suites:` | the **codename** (`noble`, `jammy`, `bookworm`) | `Release file … is not valid yet` / package mismatch |
| `Components:` | `main restricted universe multiverse` | missing packages, `Unable to locate package` |
| `Signed-By:` | the key file that must sign the repo | `NO_PUBKEY …` |

```bash
# the old one-line format still works (and is still the only one in older guides)
# /etc/apt/sources.list
deb http://archive.ubuntu.com/ubuntu noble main restricted universe multiverse
deb http://archive.ubuntu.com/ubuntu noble-updates main restricted universe multiverse
deb http://security.ubuntu.com/ubuntu noble-security main restricted universe multiverse
deb http://archive.ubuntu.com/ubuntu noble-backports main restricted universe multiverse
```

| Task | Command |
| ---- | ------- |
| see the codename | `. /etc/os-release && echo $VERSION_CODENAME` |
| switch to a local mirror (chapter 10) | `sudo sed -i 's|http://archive.ubuntu.com|http://ir.ubuntu.ir|' /etc/apt/sources.list.d/*.sources` **[verify]** the mirror is alive |
| add a vendor repo | a `*.sources` file + `curl … -o /etc/apt/keyrings/vendor.asc` |
| see what apt *thinks* | `apt-get indextargets`, `apt-cache policy` |
| a repo that 404s | `sudo apt update` prints `Err:` per URL — fix that line only |

> [!danger] `NO_PUBKEY` is a keyring problem, not a network problem
> `The following signatures couldn't be verified because the public key is not available: NO_PUBKEY ABCD1234` means apt downloaded fine but cannot *trust* the repo. Fix: fetch the vendor key into `/etc/apt/keyrings/`, `chmod a+r` it, point `Signed-By:` at it. **Do not** fix it with `--allow-unauthenticated` — that is the whole security model switched off.

## 3. The three directories — and why a small VPS runs out of disk

Measured on a fresh Ubuntu 24.04 with a normal repository list:

```text
$ du -sh /var/lib/apt/lists /var/cache/apt/archives /var/cache/apt
209M    /var/lib/apt/lists
29M     /var/cache/apt/archives
113M    /var/cache/apt
```

| Directory | Holds | Grows when | Safe to delete? | Correct way |
| --------- | ----- | ---------- | --------------- | ----------- |
| `/var/lib/apt/lists/` | the **package indexes** (`Packages`, `Sources`, `InRelease`) — **209 MB** here | every `apt update` | ✅ yes — it is a pure cache, `apt update` rebuilds it | `sudo rm -rf /var/lib/apt/lists/*` **or** `sudo apt clean` (modern apt also cleans lists) |
| `/var/cache/apt/archives/` | the downloaded **`.deb` files** — 29 MB here | every `install`/`upgrade` | ✅ yes — the packages are installed already | `sudo apt clean` (all) / `sudo apt autoclean` (only obsolete) |
| `/var/cache/apt/` | the parent of `archives/` + `pkgcache.bin` etc. | — | ⚠️ only its subdirectories | `apt clean` |
| `/var/lib/dpkg/` | the **installed-package database** (chapter 22) | every install | ⛔ **never** | `dpkg --configure -a`, `apt -f install` |

> [!danger] A 25 GB VPS with 8 GB free is usually these three numbers
> On a minimal VPS the rule is:
> ```bash
> sudo apt update && sudo apt install --no-install-recommends -y <pkg>   # 1. small install
> sudo apt autoremove -y                                                 # 2. drop orphans
> sudo apt autoclean                                                      # 3. obsolete .debs
> sudo apt clean                                                          # 4. every .deb
> ```
> Order matters: `autoremove` **before** `clean`, otherwise you delete the `.deb` you are about to need and download it twice. And never `apt clean` *between* `apt download` and the install you are doing offline.

> [!warning] Docker images are the other big consumer
> In CI/Dockerfiles, `rm -rf /var/lib/apt/lists/*` in the **same `RUN`** layer as `apt-get install` is the standard trick — because deleting it in a later layer does not shrink the image (the earlier layer still carries the bytes):
> ```dockerfile
> RUN apt-get update && apt-get install -y --no-install-recommends curl \
>  && rm -rf /var/lib/apt/lists/*
> ```
> On a long-lived VPS the same 209 MB accumulates quietly. `sudo du -sh /var/* | sort -h | tail -5` finds it in one command.

> [!tip] Other caches that grow silently
> | Cache | Command to trim | Size on a busy box |
> | ----- | --------------- | ------------------ |
> | systemd journal | `sudo journalctl --vacuum-size=200M` | GBs |
> | Docker | `docker system prune -a`, `docker builder prune` | GBs |
> | snap | `sudo snap set system refresh.retain=2` | hundreds of MB |
> | logs | `logrotate` config in `/etc/logrotate.d/` | — |
> | old kernels | `sudo apt autoremove` (that is what it is for) | ~500 MB each |

## 4. `docker-ce` vs `docker-ee` vs `docker.io`

The source material asks for "docker-ce installation and docker-ee". They are three different products behind similar names:

| | **`docker.io`** (distro package) | **`docker-ce`** (Docker Community Edition) | **Docker EE / Mirantis** (enterprise) |
| --- | --- | --- | --- |
| Source | Ubuntu/Debian repositories | `download.docker.com` (official repo) | commercial agreement |
| Version | whatever the distro froze (often 1–2 years behind) | current, monthly | supported/validated builds |
| Extra tooling | maybe no buildx/compose plugin | `docker-buildx-plugin`, `docker-compose-plugin` as separate packages | full suite + support |
| Support | distro security updates only | community | **paid SLA, certified**, Mirantis Container Runtime |
| Cost | free | free | **subscription** |
| Best for | a quick VM, a lab | servers, CI, anything you keep | regulated enterprises that need a vendor contract |

```bash
# ── docker-ce, the official repo (the full sequence is in Docker/11)
sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
printf 'Types: deb\nURIs: https://download.docker.com/linux/ubuntu\nSuites: %s\nComponents: stable\nArchitectures: %s\nSigned-By: /etc/apt/keyrings/docker.asc\n' \
  "$(. /etc/os-release && echo "$VERSION_CODENAME")" "$(dpkg --print-architecture)" \
  | sudo tee /etc/apt/sources.list.d/docker.sources
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# ── docker.io, the distro package (10 seconds, older version)
sudo apt install -y docker.io

# ── verify
sudo systemctl status docker
sudo docker run --rm hello-world
```

| Package | What it is |
| ------- | ---------- |
| `docker-ce` | the **daemon** (`dockerd`) |
| `docker-ce-cli` | the `docker` client |
| `containerd.io` | the container runtime supervisor |
| `docker-buildx-plugin` | `docker buildx` |
| `docker-compose-plugin` | `docker compose` (v2) |
| `docker-ce-rootless-extras` | rootless mode |

> [!warning] Never mix the two sources on one machine
> Installing `docker-ce` on a box that already has `docker.io` produces *"trying to overwrite … which is also in package docker.io"* (chapter 22). Pick one, purge the other:
> ```bash
> sudo apt purge -y docker.io docker-doc docker-compose containerd runc
> sudo apt autoremove -y
> ```
> After that, `docker-ce` owns `/usr/bin/docker` cleanly.

> [!info] `docker.io` is not "the Docker website"
> The package name `docker.io` is Ubuntu's; the **URL** `download.docker.com` is Docker Inc.'s. A `docker.io` package also has nothing to do with the `docker.io` *registry* namespace. Three unrelated uses of one string — a common source of confusion in CI logs.

> [!tip] The `ce` you want on a sanctioned network (chapter 10)
> `download.docker.com` is one of the hosts that may be unreachable from Iran. Two options that work with the same end state:
> 1. **Tunnel**: `sudo -E apt -o Acquire::https::Proxy="http://127.0.0.1:3128" install docker-ce …` (chapter 10, §3 — and remember `sudo` drops the environment).
> 2. **Mirror**: a local Docker registry mirror / a `.sources` file pointing at a reachable mirror **[verify]**, or the distro's `docker.io` package if the version is acceptable.
> Install Docker **on the VPS** (where `download.docker.com` is reachable) whenever possible — it is the version that will run your containers anyway.

> [!success] Recap
> `apt update` fills `/var/lib/apt/lists` (≈209 MB here), `install` fills `/var/cache/apt/archives` (≈29 MB), and only `apt clean`/`autoclean`/`autoremove` give it back. Sources live in `sources.list.d/*.sources` (deb822) or `sources.list`; `NO_PUBKEY` is a keyring fix, never `--allow-unauthenticated`. And `docker.io` ≠ `docker-ce` ≠ Docker EE: distro package, official community repo, paid enterprise — never two of them on one host.

---

**Prev:** [[22 - dpkg - The Low-level Package Manager]] · **Index:** [[00 - Index]] · **Next:** [[24 - Users and Groups in Linux]]

#linux/packages/apt


