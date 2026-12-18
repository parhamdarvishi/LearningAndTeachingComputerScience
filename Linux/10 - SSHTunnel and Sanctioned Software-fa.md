---
title: SSHTunnel و نرم‌افزار تحریم‌شده
lang: fa
dir: rtl
chapter: 10
section: دسترسی و شبکهٔ پیرامونش
tags:
  - linux
  - ssh
  - tunnel
  - proxy
  - vps
created: 2026-11-27
---

> [!abstract] فصل ۱۰ — دسترسی و شبکهٔ پیرامونش
> یک سرور بیرون ایران به مخزن‌هایی می‌رسد که از داخل در دسترس نیستند. یک **SSH tunnel** به ماشین شما (یا یک دستور) اجازه می‌دهد جایگاه شبکه‌ای آن سرور را قرض بگیرد: **`-L`** (local forward)، **`-R`** (remote forward)، **`-D`** (SOCKS proxy)، **`-J`** (jump host)، **`ProxyCommand`**. این فصل هر کدام را با دستورهای واقعی می‌سازد، `apt`، `git`، `docker` و `wget` را از طریق `http_proxy` به آن‌ها وصل می‌کند، و سمت VPS را صادقانه پوشش می‌دهد: **BlueVPS**، **OperaVPS**، پنل‌های paste-and-pay به سبک بازی «Radar»، DNS مبتنی بر **Shecan** — به‌علاوهٔ اینکه چرا یک tunnel یک VPN نیست و ریسک‌های قانونی/عملیاتی چیست.

# ۱۰ — SSH tunnelها، و گرفتن نرم‌افزار از یک شبکهٔ بسته

## ۱. مسئله، به‌دقت بیان شده

از یک شبکهٔ ایرانی، `apt update` ممکن است روی `archive.ubuntu.com`، `download.docker.com`، `registry.npmjs.org`، `proxy.golang.org`، releaseهای GitHub، PyPI… شکست بخورد. شکل رایج شکست:

```text
Err:1 http://archive.ubuntu.com/ubuntu noble InRelease
  Could not connect to archive.ubuntu.com:80 (91.189.91.83).
  - connect (111: Connection refused)
```

| شکست | معنی | اولین چیزی که امتحان کنید |
| ------- | ------- | ------------------ |
| `Could not resolve host` | DNS مسدود / اشتباه | یک DNS دیگر (Shecan زیر را ببینید) یا `--dns` |
| `Connection timed out` | IP مسدود یا بی‌صدا drop شده | tunnel / mirror |
| `Connection refused` | host در دسترس، پورت بسته | proxy یا یک پورت دیگر (443 اغلب جایی کار می‌کند که 80 نمی‌کند) |
| `403 Forbidden` | سیاست CDN/geo | mirror / tunnel |
| خطای TLS | تداخل DPI | tunnel (کل جریان را رمزنگاری می‌کند) |

> [!info] سه درمان متفاوت — با هم اشتباه نگیریدشان
> | درمان | درست می‌کند | درست **نمی‌کند** |
> | ---- | ----- | ---------------- |
> | **DNS** (`shecan`، `1.1.1.1`) | فقط resolve نام | **IPهای** مسدود — خیلی از مخزن‌ها در سطح IP مسدودند |
> | **Mirror** (`ir.ubuntu.ir`، یک registry محلی npm) | *منبع بسته* | هر چیزی دیگر که به TLS/HTTPS نیاز دارد |
> | **SSH tunnel** | هر چیزی که سرور از راه دور می‌تواند به آن برسد | هیچ چیز — هر جریان TCP را حمل می‌کند |

## ۲. چهار شکل tunnel

```text
-L   local  → remote      you connect to localhost:PORT  ──ssh──▶  server ──▶ target:port
-R   remote → local       someone on the server:PORT    ──ssh──▶  your machine ──▶ target:port
-D   SOCKS proxy          any app via SOCKS5 localhost:1080 ──ssh──▶  server ──▶ anywhere
-J   jump                 your ssh hops through an intermediate host
```

| شکل | دستور | کاربرد معمول |
| ----- | ------- | ----------- |
| **`-L`** local forward | `ssh -L 8080:proxy.internal:3128 user@vps` | رسیدن به یک proxy / DB / پنل که فقط سرور می‌بیند |
| **`-R`** remote forward | `ssh -R 9000:localhost:3000 user@vps` | در معرض گذاشتن dev server محلی‌تان به اینترنت |
| **`-D`** dynamic (SOCKS) | `ssh -D 1080 -N user@vps` | یک **proxy برای هر برنامه**، معنی واقعی «از VPS به‌عنوان proxy استفاده کن» |
| **`-J`** jump host | `ssh -J bastion user@internal` | الگوی bastion |
| **`ProxyCommand`** | `ssh -o ProxyCommand='nc -X 5 -x 127.0.0.1:1080 %h %p' host` | **هر** ابزاری (git، scp، rsync) را سوار یک tunnel موجود کنید |

> [!example] سه flagی که یک tunnel را بی‌صدا نگه می‌دارند
> ```bash
> ssh -D 1080 -N -f user@203.0.113.12
> #    -N  no command, only forwarding
> #    -f  go to background after authentication
> #    -C  compress (helps on slow links, hurts on fast encrypted traffic)
> ss -tlnp | grep 1080        # LISTEN on 127.0.0.1:1080
> pkill -f 'ssh -D 1080'      # kill it by pattern
> ```

> [!warning] `-L` به‌طور پیش‌فرض به `127.0.0.1` متصل می‌شود — عمداً
> `ssh -L 8080:…` فقط روی loopback گوش می‌دهد. اضافه‌کردن یک bind address (`-L 0.0.0.0:8080:…`) tunnel را به کل LAN شما در معرض می‌گذارد — و با یک proxy باز روی آن، به هر کسی که پیدایش کند. روی شبکه‌ای مشترک، loopback را نگه دارید و اگر باید به اشتراک بگذارید، به IP مشخص LAN به‌علاوهٔ یک قاعدهٔ firewall bind کنید.

## ۳. وصل کردن ابزارهای واقعی از طریق tunnel

یک SOCKS proxy به ازای هر برنامه است: هیچ‌چیز از آن استفاده نمی‌کند تا وقتی به آن بگویید. هر ابزار کلید خودش را دارد.

```bash
# ── 1. open the tunnel
ssh -D 1080 -N -f user@203.0.113.12

# ── 2. point the tools at it
export ALL_PROXY=socks5h://127.0.0.1:1080     # h = resolve names at the far end
curl -sS https://ifconfig.me ; echo           # prints the VPS's IP
sudo -E apt -o Acquire::http::Proxy="socks5h://127.0.0.1:1080" update
wget --no-check-certificate -e use_proxy=yes -e https_proxy=127.0.0.1:1080 https://example.com/f.tar.gz
git -c http.proxy=socks5h://127.0.0.1:1080 clone https://github.com/org/repo.git
git config --global http.proxy socks5h://127.0.0.1:1080   # or persistently
docker pull …                                              # see below
```

| ابزار | `http_proxy` را می‌خواند؟ | SOCKS؟ | فراخوانی کارآمد |
| ---- | -------------------------- | ------ | ------------------ |
| `curl` | ✅ | ✅ (با `socks5h://`) | `curl -x socks5h://127.0.0.1:1080 URL` |
| `wget` | ✅ | ❌ (فقط HTTP proxy) | proxy را با `-L` tunnel کنید و `http_proxy` را به‌کار ببرید |
| `apt` | ✅ از طریق `Acquire::*::Proxy` | ⚠️ فقط HTTP/HTTPS | `-o Acquire::https::Proxy=…` |
| `git` | ✅ | ✅ | `-c http.proxy=socks5h://…` |
| `pip` | ✅ | ✅ | `pip install --proxy socks5h://127.0.0.1:1080 pkg` |
| **`docker`** | ✅ برای **daemon** | ❌ | proxy باید در **systemd** پیکربندی شود |
| `npm` | ✅ | ✅ | `npm config set proxy …; npm config set https-proxy …` |

> [!tip] ترفند `-L` که *هر* ابزاری را کار می‌اندازد: پل SOCKS → HTTP
> خیلی از daemonها واقعاً یک URL proxy **HTTP** می‌خواهند. یکی به آن‌ها بدهید: یک پل HTTP→SOCKS کوچک روی ماشین محلی اجرا کنید و آن پورت را از طریق SSH برسانید.
> ```bash
> # on the VPS (or a machine that can reach a real HTTP proxy)
> # locally: forward the SOCKS port to a local HTTP proxy such as tinyproxy/privoxy
> ssh -L 3128:127.0.0.1:3128 user@vps       # if a proxy listens on the VPS at 3128
> export http_proxy=http://127.0.0.1:3128 https_proxy=http://127.0.0.1:3128
> ```
> بعد `apt`، `wget`، `docker`، `npm` و هر چیزی که فقط `http_proxy` را می‌فهمد همه بدون تغییر کار می‌کنند.

> [!danger] Docker و apt خاص‌اند: daemon، نه shell
> - **Docker**: `docker pull` توسط `dockerd` انجام می‌شود، نه shell شما، پس `export http_proxy` هیچ کاری نمی‌کند. در systemd پیکربندی کنید (`/etc/systemd/system/docker.service.d/http-proxy.conf` با `Environment="HTTP_PROXY=…"`) و `systemctl daemon-reload && systemctl restart docker`. اگر registry محلی است آن را به `NO_PROXY` هم اضافه کنید.
> - **apt**: با `-o Acquire::https::Proxy=…` HTTPS را پوشش می‌دهید، اما یک فهرست مخزن ترکیبی به هر دو `http::` و `https::` نیاز دارد. آن را در `/etc/apt/apt.conf.d/95proxy` بگذارید و نصب‌ها را *پیش از* نیاز کار بیندازید.
> - **`sudo`**: `sudo` **متغیرهای محیطی را حذف می‌کند**. `sudo apt update` proxy صادرشدهٔ شما را نمی‌بیند مگر `sudo -E` استفاده کنید یا proxy را در یک فایل config بگذارید. همین یک واقعیت بیشتر داستان‌های tunnel «با کاربر خودم کار می‌کند ولی با sudo نه» را توضیح می‌دهد.

## ۴. نسخهٔ `~/.ssh/config` (همان که باید نگه دارید)

تایپ کردن flagها هر بار همان راهی است که آدم‌ها به یک راه‌اندازی نیمه‌کاره می‌رسند. tunnel را در یک فایل config بگذارید:

```text
# ~/.ssh/config
Host proxy-vps
    HostName 203.0.113.12
    User deploy
    Port 22
    ServerAliveInterval 30
    ServerAliveCountMax 3
    DynamicForward 1080              # = ssh -D 1080 -N
    # LocalForward 3128 127.0.0.1:3128
    # RemoteForward 9000 127.0.0.1:3000

Host github.com
    HostName github.com
    User git
    ProxyCommand nc -X 5 -x 127.0.0.1:1080 %h %p    # git over the tunnel
```

```bash
ssh -N -f proxy-vps        # start the tunnel by name
ssh -O check proxy-vps     # is a master connection alive?  (ControlMaster needed)
ssh -O exit  proxy-vps     # close it
```

> [!info] `%h` و `%p` جادو نیستند
> در `ProxyCommand`، `%h` و `%p` توسط `ssh` با host و پورت مقصد **همان** بلوک `Host` جایگزین می‌شوند — پس همان خط برای هر مخزنی که زیر یک ورودی `Host` اضافه کنید کار می‌کند. `nc -X 5` = SOCKS5، `-x` = آدرس proxy؛ روی سیستم‌هایی با `nc` از نوع BSD، به‌جای آن از `ncat --proxy 127.0.0.1:1080 --proxy-type socks5 %h %p` استفاده کنید.

> [!warning] `ServerAliveInterval` روی لینک‌های ایرانی اختیاری نیست
> بدون keep-aliveها tunnel بعد از چند دقیقه بی‌کاری بی‌صدا می‌میرد، و بعد `apt` به‌جای شکست‌خوردن معلق می‌ماند. `ServerAliveInterval 30` + `ServerAliveCountMax 3` (یا `autossh -M 0`) آن را نفس‌کش نگه می‌دارد. برای tunnelی که به آن تکیه دارید، از `autossh` استفاده کنید:
> ```bash
> autossh -M 0 -f -N -D 1080 -o ServerAliveInterval=30 -o ServerAliveCountMax=3 proxy-vps
> ```

## ۵. کتابخانهٔ پایتون `sshtunnel` (وقتی tunnel باید درون کد زندگی کند)

`sshtunnel` روی PyPI یک **دستور نیست** — یک ماژول پایتون است که `paramiko` را wrap می‌کند و forwarding به سبک `-L` را برنامه‌نویسی‌شده می‌دهد، که همان راهی است که scriptها و jobهای CI جایگاه شبکه‌ای یک سرور را بدون shell زدن به `ssh` قرض می‌گیرند.

```python
from sshtunnel import SSHTunnelForwarder

with SSHTunnelForwarder(
        ("203.0.113.12", 22),           # SSH server (the VPS)
        ssh_username="deploy",
        ssh_pkey="/home/me/.ssh/id_ed25519",
        remote_bind_address=("archive.ubuntu.com", 80),
        local_bind_address=("127.0.0.1", 18080),
) as tunnel:
    print("local port", tunnel.local_bind_port)     # 18080
    # → speak plain HTTP to 127.0.0.1:18080 and it comes out at the VPS
```

| مفهوم | `sshtunnel` | معادل در `ssh` CLI |
| ------- | ----------- | -------------------- |
| local forward | `remote_bind_address=(host, port)` | `-L localport:host:port` |
| SOCKS proxy | `SSHTunnelForwarder(…, ssh_config_file=…, …)` + `ProxyCommand` در config | `-D 1080` |
| احراز هویت کلید | `ssh_pkey=`، `ssh_password=`، `ssh_private_key_password=` | `-i` |
| باز نگه داشتن | بلوک `with` / `start()` + `stop()` | `-N -f` |

> [!warning] وقتی می‌توانید، `ssh -D` + `ProxyCommand` را ترجیح دهید
> کتابخانهٔ پایتون وقتی مفید است که *باید* درون یک برنامه tunnel کنید. برای یک لپ‌تاپ یا یک script، `ssh -D` به‌علاوهٔ `~/.ssh/config` و `autossh` قطعات متحرک کمتری دارد: بدون وابستگی پایتون، بدون مدیریت کلید درون برنامه، و همان ابزارهای debugging (`ss -tlnp`، `ssh -v`).

## ۶. ارائه‌دهندگان، صادقانه

| ارائه‌دهنده | چیست | نکته‌ها پیش از خرید |
| -------- | ---------- | -------------------- |
| **BlueVPS** | میزبان VPS اروپایی/گسترده، Linux KVM با دسترسی root | میزبانی عمومی (آلمان/هلند/…)؛ ToS را دربارهٔ **proxying** و گزارش‌های سوءاستفادهٔ خروجی بررسی کنید؛ قیمت و موجودی مدام تغییر می‌کند **[verify]** |
| **OperaVPS** | پنل‌های VPS روبه‌ایران (لوکیشن‌های ایرانی/نزدیک ایران) | اغلب استفاده می‌شود چون اتصال *محلی* سریع است؛ **سیاست egress را بررسی کنید** — یک ماشین در ایران کمکی به رسیدن به مقصد مسدود نمی‌کند **[verify]** |
| ربات‌های «panel» paste-and-pay (سرویس‌های به سبک بازی «**Radar**») | یک حساب SSH/VPN که به‌صورت یک خط config فروخته می‌شود | صفر پشتیبانی، IPهای مشترکی که از قبل مسدودند، کلیدها و logها در دست دیگری — یک ابزار *مطالعه*، نه ابزار زیرساخت |
| **Shecan** (و سرویس‌های DNS ایرانی مشابه) | **فقط DNS**: `178.22.122.100`، `185.51.200.2` | «could not resolve» را درست می‌کند، نه «connection refused» را؛ ضمناً اپراتور پرس‌وجوهای DNS شما را می‌بیند |

```bash
# point DNS at Shecan (or any resolver) — names only, no IP unblocking
sudo resolvectl dns eth0 178.22.122.100 185.51.200.2
# or in /etc/resolv.conf (may be overwritten by systemd-resolved)
nameserver 178.22.122.100
nameserver 185.51.200.2

# verify: DNS works, IP does not?
dig +short archive.ubuntu.com
nc -vz -w3 archive.ubuntu.com 80      # timeout here = an IP/port problem → tunnel, not DNS
```

> [!danger] آنچه بیشتر مردم دربارهٔ «VPS به‌عنوان proxy» اشتباه می‌کنند
> - **VPS یک VPN نیست.** `-D` یک SOCKS proxy برای برنامه‌هایی است که خودتان پیکربندی می‌کنید؛ به‌روزرسانی‌های سیستم، برنامه‌های کاربران دیگر و هر چیزی بیرون آن برنامه‌ها روی لینک عجیب شما می‌ماند.
> - **ترافیک شما ناشناس نیست.** ارائه‌دهنده، سابقهٔ صورت‌حساب و کلید SSH شما همه شناساییتان می‌کنند، و سرور هر مقصدی که به آن می‌رسید را می‌بیند.
> - **«configهای رایگان» مشترک یک ریسک supply-chain هستند.** یک خط config یک کلید خصوصی به‌علاوهٔ یک مقصد است: هر که آن را فروخته می‌تواند جریان را ببیند، و آن IP معمولاً از قبل در blocklistها است — به همین دلیل `docker pull` از طریق آن‌ها «تصادفاً» شکست می‌خورد.
> - **شرایط ارائه‌دهنده و قانون محلی را رعایت کنید.** خیلی از میزبان‌ها به دلیل proxying حساب‌ها را خاتمه می‌دهند، و ارائه‌دهندگان ایرانی مقررات ایرانی را بازتاب می‌دهند. قواعد روز حساب خود را **[verify]** کنید پیش از اینکه هر چیز حساسی را مسیر کنید.

> [!tip] راه‌اندازی کسل‌کننده‌ای که واقعاً کار می‌کند
> ۱. یک **VPS** کوچک با کلید SSH خودتان، `ServerAliveInterval` تنظیم‌شده، که برای `docker`/`apt`/`git` **روی سرور** تا حد امکان کار می‌کند.
> ۲. `ssh -D 1080 -N -f` (یا `autossh`) برای ابزارهایی که نیاز دارند لپ‌تاپ شما به بیرون برسد.
> ۳. **Mirrorها** (`ir.ubuntu.ir`، یک mirror محلی برای npm/go/docker registry) به‌عنوان مسیر سریع — [[23 - apt - Advanced Package Tool and Disk Hygiene]] را ببینید.
> ۴. tunnel فقط برای چیزی که mirror نمی‌تواند سرو کند، و هرگز اعتبارنامه‌ای را که خودتان در VPS تایپ نمی‌کردید مسیر نکنید.

> [!success] مرور
> `-L` (یک پورت)، `-R` (افشا)، `-D` (SOCKS)، `-J`/`ProxyCommand` (به ازای هر host). `http_proxy`/`ALL_PROXY` را به ازای هر ابزار صادر کنید؛ `sudo`، `dockerd` و `apt` به فایل config نیاز دارند، نه متغیر محیطی. tunnelها را در `~/.ssh/config` با keep-alive نگه دارید، `sshtunnel` را فقط وقتی استفاده کنید که tunnel باید درون پایتون زندگی کند، و درمان‌های DNS (Shecan)، mirrorها و tunnelهای VPS را **سه ابزار متفاوت** بدانید.

---

**قبلی:** [[09 - Who Cannot Log In on Linux]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Input Output Streams and Redirection]]

#linux/network/tunnel
