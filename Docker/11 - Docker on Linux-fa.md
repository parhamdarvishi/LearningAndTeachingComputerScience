---
title: Docker روی Linux
lang: fa
dir: rtl
chapter: 11
section: Docker روی Linux
tags:
  - docker
  - linux
  - installation
  - apt
  - ubuntu
created: 2026-11-15
---

> [!abstract] فصل ۱۱ — Docker روی Linux
> نصب دستی Docker Engine روی Ubuntu/Debian: **وارد شوید، سرور را بررسی کنید**، بین **`docker.io`** و **repository رسمی Docker** تصمیم بگیرید، **GPG key** و **apt source** را اضافه کنید، **`docker-ce`** را نصب کنید، سپس با **`systemctl`** و **`hello-world`** تأیید کنید.

# ۱۱ — Docker روی Linux

## 🟦 ۱. پس از ورود به سرور

> [!quote] از منبع — بررسی‌های اول
> - `pwd` — Print Working Directory
> - `df -h` — Disk Free
> - `whoami` — Who am I

```bash
pwd            # where am I?
df -h          # do I have disk space for images and volumes?
whoami         # am I root, or do I need sudo?
docker --version
```

| دستور | چرا قبل از نصب مهم است |
| ------- | -------------------------------- |
| `pwd` | تأیید می‌کند که داخل یک پوشهٔ حساس نیستید |
| `df -h` | imageها + volumeها به فضا نیاز دارند؛ `/var/lib/docker` سریع رشد می‌کند |
| `whoami` | می‌گوید `sudo` لازم است یا نه |

## 🟦 ۲. دو راه برای نصب

> [!quote] از منبع
> - نصب با **`docker.io`**
> - نصب با **Docker Engine**

| | `docker.io` (بستهٔ distro) | **Docker Engine** (repo رسمی) |
| --- | --- | --- |
| منبع | repositoryهای Ubuntu/Debian | `download.docker.com` |
| نسخه | هر چه distro می‌دهد (اغلب قدیمی‌تر) | فعلی |
| به‌روزرسانی‌ها | با `apt upgrade` مربوط به distro | با repo مربوط به Docker |
| plugin مربوط به Compose / buildx | ممکن است نباشد یا قدیمی باشد | `docker-compose-plugin`، `docker-buildx-plugin` موجود است |
| بهترین برای | یک VM سریع و دورانداختنی | سرورها، CI، هر چیزی که نگه می‌دارید |

```bash
# the short path (distro package)
sudo apt update && sudo apt install -y docker.io
```

## 🟦 ۳. قبل از نصب Docker Engine

> [!quote] از منبع — پیش‌نیازها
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

| گام | هدف |
| ---- | ------- |
| `ca-certificates` + `curl` | HTTPS به `download.docker.com` |
| `install -m 0755 -d /etc/apt/keyrings` | پوشهٔ keyring را با مجوزهای درست می‌سازد |
| `curl … -o /etc/apt/keyrings/docker.asc` | **GPG key** مربوط به Docker را دانلود می‌کند (apt باید به repo اعتماد کند) |
| `chmod a+r` | کلید را برای `apt` قابل‌خواندن می‌کند |

> [!tip] اول شبکه را بررسی کنید — آیا این دستگاه می‌تواند به Docker Hub برسد؟
> هر گام زیر به HTTPS به hostهای Docker نیاز دارد. قبل از متهم کردن apt، تأیید کنید که registry قابل‌دسترسی است:
>
> ```bash
> curl -I --connect-timeout 10 \
>   "https://auth.docker.io/token?service=registry.docker.io"
> ```
>
> | نتیجه | معنا |
> | ------ | ------- |
> | `HTTP/2 401` | **خوب** — درخواست به Docker Hub رسید (401 = هنوز tokenی فرستاده نشده) |
> | `curl: (28) Connection timed out` | DNS / proxy / firewall مانع `auth.docker.io` است |
> | `Could not resolve host` | مشکل DNS — `/etc/resolv.conf` یا env varهای proxy را درست کنید |
> | `curl: (60) SSL certificate problem` | `ca-certificates` نیست یا یک proxy که TLS را بازرسی می‌کند |
>
> اگر `curl` به proxy نیاز دارد، اول `HTTPS_PROXY` / `HTTP_PROXY` (و `NO_PROXY`) را export کنید؛ خود Docker هم همان متغیرها را از `~/.docker/config.json` یا systemd unit می‌خواند.

## 🟦 ۴. افزودن repository

> [!quote] از منبع — فایل apt source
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

| خط | معنا |
| ---- | ------- |
| `Types: deb` | یک repository باینری Debian |
| `URIs:` | بسته‌ها کجا هستند |
| `Suites:` | **codename** نسخهٔ شما (`jammy`، `noble`، …) که از `/etc/os-release` خوانده می‌شود |
| `Components: stable` | کانال stable (`test` / `nightly` هم وجود دارند) |
| `Architectures:` | `dpkg --print-architecture` → `amd64`، `arm64`، … |
| `Signed-By:` | **فایل کلید**ی که apt باید repo را با آن تأیید کند |

> [!note] Debian به‌جای Ubuntu
> برای Debian از `https://download.docker.com/linux/debian` و `${VERSION_CODENAME}` (`bookworm`، `trixie`، …) استفاده کنید. ساختار فایل در غیر این صورت یکسان است.

## 🟦 ۵. نصب بسته‌ها

> [!quote] از منبع — پس از افزودن repository
> - `sudo apt update`
> - `sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin`

```bash
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

| بسته | شامل |
| ------- | -------- |
| `docker-ce` | **daemon** (`dockerd`) — ببینید [[07 - Docker Components and CLI]] |
| `docker-ce-cli` | **client** `docker` |
| `containerd.io` | supervisor مربوط به container runtime |
| `docker-buildx-plugin` | `docker buildx` — builder مدرن (multi-stage، multi-arch) |
| `docker-compose-plugin` | `docker compose` (v2) — ببینید [[09 - Docker Compose and DevPod Devcontainer]] |

> [!note] منبع `docker-composeplugin` نوشته است
> این یک artifact از OCR است. نام بسته **`docker-compose-plugin`** است.

## 🟦 ۶. پس از نصب — تأیید

> [!quote] از منبع — بررسی‌ها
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

| بررسی | چه چیزی را تأیید می‌کند |
| ----- | -------- |
| `systemctl status docker` | daemon راه افتاد و هنگام boot بالا می‌ماند |
| `docker --version` | client روی `PATH` است |
| `docker run hello-world` | daemon می‌تواند یک image را pull و یک container را start کند |
| `docker info` | storage driver، نسخهٔ cgroup، و اینکه مشکل proxy/registry وجود ندارد |

> [!tip] دو راحتی پس از نصب
> ```bash
> # 1. run docker without sudo
> sudo groupadd docker          # may already exist
> sudo usermod -aG docker $USER # log out and back in afterwards
>
> # 2. start on boot
> sudo systemctl enable --now docker
> ```

> [!danger] اضافه‌کردن خودتان به group `docker` معادل root است
> اعضای `docker` می‌توانند filesystem مربوط به host را با `docker run -v /:/host …` mount کنند. عضویت را **دسترسی root** بدانید، و روی ماشین‌های مشترک یک راه‌اندازی rootless را ترجیح دهید.

> [!warning] `hello-world` شکست می‌خورد اما همه چیز سالم به نظر می‌رسد
> دلایل معمول، به ترتیب: daemon اجرا نیست (`systemctl status docker`)، سرور **اینترنت خروجی** به Docker Hub ندارد (proxy / firewall سازمانی)، یا DNS داخل daemon خراب است. proxy را در `/etc/docker/daemon.json` زیر کلید `proxies` تنظیم کنید، نه اینکه برای daemon env varها را export کنید.

> [!success] خلاصه
> `apt update` → کلید + `docker.sources` → `apt install docker-ce …` → `systemctl status docker` → `docker run hello-world`. اگر `hello-world` پیام خود را چاپ کند، کل زنجیرهٔ [[07 - Docker Components and CLI]] (client → daemon → containerd → runc) کار می‌کند.

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[10 - Docker Terminology and Taxonomy]]

#docker/linux
