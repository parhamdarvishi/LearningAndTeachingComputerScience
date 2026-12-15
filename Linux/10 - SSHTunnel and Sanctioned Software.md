---
title: SSHTunnel and Sanctioned Software
chapter: 10
section: Access and the Network Around It
tags:
  - linux
  - ssh
  - tunnel
  - proxy
  - vps
created: 2026-11-27
---

> [!abstract] Chapter 10 — Access and the Network Around It
> A server outside Iran reaches the repositories that are unavailable from inside. An **SSH tunnel** lets your machine (or a single command) borrow that server's network position: **`-L`** (local forward), **`-R`** (remote forward), **`-D`** (SOCKS proxy), **`-J`** (jump host), **`ProxyCommand`**. This chapter builds each one with real commands, wires `apt`, `git`, `docker` and `wget` through them via `http_proxy`, and covers the VPS side honestly: **BlueVPS**, **OperaVPS**, the "Radar" game-style paste-and-pay panels, **Shecan** DNS — plus why a tunnel is not a VPN and what the legal/operational risks are.

# 10 — SSH tunnels, and getting software from a blocked network

## 1. The problem, stated precisely

From an Iranian network, `apt update` may fail on `archive.ubuntu.com`, `download.docker.com`, `registry.npmjs.org`, `proxy.golang.org`, GitHub releases, PyPI… The common shape of the failure:

```text
Err:1 http://archive.ubuntu.com/ubuntu noble InRelease
  Could not connect to archive.ubuntu.com:80 (91.189.91.83).
  - connect (111: Connection refused)
```

| Failure | Meaning | First thing to try |
| ------- | ------- | ------------------ |
| `Could not resolve host` | DNS blocked / wrong | another DNS (see Shecan below) or `--dns` |
| `Connection timed out` | IP blocked or silently dropped | tunnel / mirror |
| `Connection refused` | host reachable, port closed | proxy or a different port (443 often works where 80 does not) |
| `403 Forbidden` | CDN/geo policy | mirror / tunnel |
| TLS error | DPI interference | tunnel (it encrypts the whole flow) |

> [!info] Three different cures — do not confuse them
> | Cure | Fixes | Does **not** fix |
> | ---- | ----- | ---------------- |
> | **DNS** (`shecan`, `1.1.1.1`) | name resolution only | blocked **IPs** — many repos are IP-blocked |
> | **Mirror** (`ir.ubuntu.ir`, a local npm registry) | the *package source* | anything else you need TLS/HTTPS for |
> | **SSH tunnel** | everything the remote server can reach | nothing — it carries *any* TCP flow |

## 2. The four tunnel shapes

```text
-L   local  → remote      you connect to localhost:PORT  ──ssh──▶  server ──▶ target:port
-R   remote → local       someone on the server:PORT    ──ssh──▶  your machine ──▶ target:port
-D   SOCKS proxy          any app via SOCKS5 localhost:1080 ──ssh──▶  server ──▶ anywhere
-J   jump                 your ssh hops through an intermediate host
```

| Shape | Command | Typical use |
| ----- | ------- | ----------- |
| **`-L`** local forward | `ssh -L 8080:proxy.internal:3128 user@vps` | reach a proxy / DB / panel that only the server can see |
| **`-R`** remote forward | `ssh -R 9000:localhost:3000 user@vps` | expose your local dev server to the internet |
| **`-D`** dynamic (SOCKS) | `ssh -D 1080 -N user@vps` | a **proxy for every app**, what "use the VPS as a proxy" really means |
| **`-J`** jump host | `ssh -J bastion user@internal` | the bastion pattern |
| **`ProxyCommand`** | `ssh -o ProxyCommand='nc -X 5 -x 127.0.0.1:1080 %h %p' host` | make **any** tool (git, scp, rsync) ride an existing tunnel |

> [!example] The three flags that make a tunnel stay quiet
> ```bash
> ssh -D 1080 -N -f user@203.0.113.12
> #    -N  no command, only forwarding
> #    -f  go to background after authentication
> #    -C  compress (helps on slow links, hurts on fast encrypted traffic)
> ss -tlnp | grep 1080        # LISTEN on 127.0.0.1:1080
> pkill -f 'ssh -D 1080'      # kill it by pattern
> ```

> [!warning] `-L` binds to `127.0.0.1` by default — on purpose
> `ssh -L 8080:…` listens on loopback only. Adding a bind address (`-L 0.0.0.0:8080:…`) exposes the tunnel to your whole LAN — and with a proxy open to it, to anyone who finds it. On a shared network, keep loopback and, if you must share, bind to the specific LAN IP plus a firewall rule.

## 3. Wiring real tools through the tunnel

A SOCKS proxy is per-application: nothing uses it until you tell it to. Each tool has its own switch.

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

| Tool | Does it read `http_proxy`? | SOCKS? | Working invocation |
| ---- | -------------------------- | ------ | ------------------ |
| `curl` | ✅ | ✅ (with `socks5h://`) | `curl -x socks5h://127.0.0.1:1080 URL` |
| `wget` | ✅ | ❌ (HTTP proxies only) | tunnel the proxy with `-L` and use `http_proxy` |
| `apt` | ✅ via `Acquire::*::Proxy` | ⚠️ HTTP/HTTPS only | `-o Acquire::https::Proxy=…` |
| `git` | ✅ | ✅ | `-c http.proxy=socks5h://…` |
| `pip` | ✅ | ✅ | `pip install --proxy socks5h://127.0.0.1:1080 pkg` |
| **`docker`** | ✅ for the **daemon** | ❌ | proxy must be configured in **systemd** |
| `npm` | ✅ | ✅ | `npm config set proxy …; npm config set https-proxy …` |

> [!tip] The `-L` trick that makes *every* tool work: bridge SOCKS → HTTP
> Many daemons really want an **HTTP** proxy URL. Give them one: run a tiny HTTP→SOCKS bridge on the local machine and forward that port over SSH.
> ```bash
> # on the VPS (or a machine that can reach a real HTTP proxy)
> # locally: forward the SOCKS port to a local HTTP proxy such as tinyproxy/privoxy
> ssh -L 3128:127.0.0.1:3128 user@vps       # if a proxy listens on the VPS at 3128
> export http_proxy=http://127.0.0.1:3128 https_proxy=http://127.0.0.1:3128
> ```
> Then `apt`, `wget`, `docker`, `npm` and anything that only understands `http_proxy` all work unchanged.

> [!danger] Docker and apt are special: the daemon, not the shell
> - **Docker**: `docker pull` is performed by `dockerd`, not by your shell, so `export http_proxy` does nothing. Configure it in systemd (`/etc/systemd/system/docker.service.d/http-proxy.conf` with `Environment="HTTP_PROXY=…"`) and `systemctl daemon-reload && systemctl restart docker`. Also add the registry to `NO_PROXY` if it is local.
> - **apt**: with `-o Acquire::https::Proxy=…` you cover HTTPS, but a mixed repo list needs both `http::` and `https::`. Put it in `/etc/apt/apt.conf.d/95proxy` and make installs work *before* you need them.
> - **`sudo`**: `sudo` **drops environment variables**. `sudo apt update` will not see your exported proxy unless you use `sudo -E` or put the proxy in a config file. This single fact explains most "it works as my user but not with sudo" tunnel stories.

## 4. The `~/.ssh/config` version (the one to actually keep)

Typing the flags every time is how people end up with a half-working setup. Put the tunnel in a config file:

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

> [!info] `%h` and `%p` are not magic
> In `ProxyCommand`, `%h` and `%p` are substituted by `ssh` with the destination host and port of **that** `Host` block — so the same line works for every repository you add under a `Host` entry. `nc -X 5` = SOCKS5, `-x` = proxy address; on systems with BSD `nc`, use `ncat --proxy 127.0.0.1:1080 --proxy-type socks5 %h %p` instead.

> [!warning] `ServerAliveInterval` is not optional on Iranian links
> Without keep-alives the tunnel dies silently after a few minutes of idle, and then `apt` hangs instead of failing. `ServerAliveInterval 30` + `ServerAliveCountMax 3` (or `autossh -M 0`) keeps it breathing. For a tunnel you rely on, use `autossh`:
> ```bash
> autossh -M 0 -f -N -D 1080 -o ServerAliveInterval=30 -o ServerAliveCountMax=3 proxy-vps
> ```

## 5. The `sshtunnel` Python library (when the tunnel must live inside code)

`sshtunnel` on PyPI is **not a command** — it is a Python module that wraps `paramiko` and gives you `-L`-style forwarding programmatically, which is how scripts and CI jobs borrow a server's network position without shelling out to `ssh`.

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

| Concept | `sshtunnel` | `ssh` CLI equivalent |
| ------- | ----------- | -------------------- |
| local forward | `remote_bind_address=(host, port)` | `-L localport:host:port` |
| SOCKS proxy | `SSHTunnelForwarder(…, ssh_config_file=…, …)` + `ProxyCommand` in config | `-D 1080` |
| key auth | `ssh_pkey=`, `ssh_password=`, `ssh_private_key_password=` | `-i` |
| keep it open | the `with` block / `start()` + `stop()` | `-N -f` |

> [!warning] Prefer `ssh -D` + `ProxyCommand` when you can
> The Python library is useful when you *must* tunnel inside a program. For a laptop or a script, `ssh -D` plus `~/.ssh/config` and `autossh` is fewer moving parts: no Python dependency, no key handling inside the app, and the same debugging tools (`ss -tlnp`, `ssh -v`).

## 6. The providers, honestly

| Provider | What it is | Notes before you buy |
| -------- | ---------- | -------------------- |
| **BlueVPS** | European/broad VPS host, Linux KVM with root access | general hosting (Germany/Netherlands/etc.); check ToS about **proxying** and outbound abuse reports; price and stock change constantly **[verify]** |
| **OperaVPS** | Iranian-facing VPS panels (Iranian/Iran-adjacent locations) | often used because *local* connectivity is fast; **check the egress policy** — a box in Iran does not help you reach a blocked destination **[verify]** |
| paste-and-pay "panel" bots (the "**Radar** game"-style services) | an SSH/VPN account sold as a single config line | zero support, shared IPs that are already blocked, keys and logs in someone else's hands — a *study* tool, not an infrastructure tool |
| **Shecan** (and similar Iranian DNS services) | **DNS only**: `178.22.122.100`, `185.51.200.2` | fixes "could not resolve", not "connection refused"; also, the operator sees your DNS queries |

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

> [!danger] What most people get wrong about "a VPS as a proxy"
> - **A VPS is not a VPN.** `-D` is a SOCKS proxy for the applications you configure; system updates, other users' apps and anything outside those apps stay on your weird link.
> - **Your traffic is not anonymous.** The provider, the billing record and your SSH key all identify you, and the server sees every destination you reach.
> - **Shared "free configs" are a supply-chain risk.** A config line is a private key plus a destination: whoever sold it can see the flow, and the IP is usually already on blocklists — which is why `docker pull` "randomly" fails through them.
> - **Respect the provider's terms and local law.** Many hosts terminate accounts for proxying, and Iranian providers reflect Iranian regulation. **[verify]** the current rules for your account before you route anything sensitive.

> [!tip] The boring setup that actually works
> 1. One small **VPS** with your own SSH key, `ServerAliveInterval` set, running `docker`/`apt`/`git` **on the server** where possible.
> 2. `ssh -D 1080 -N -f` (or `autossh`) for the tools that need your laptop to reach out.
> 3. **Mirrors** (`ir.ubuntu.ir`, a local npm/go/docker registry mirror) as the fast path — see [[23 - apt - Advanced Package Tool and Disk Hygiene]].
> 4. Tunnel only for what the mirror cannot serve, and never route credentials you would not type into the VPS itself.

> [!success] Recap
> `-L` (one port), `-R` (expose), `-D` (SOCKS), `-J`/`ProxyCommand` (per-host). Export `http_proxy`/`ALL_PROXY` per tool; `sudo`, `dockerd` and `apt` need config files, not environment variables. Keep tunnels in `~/.ssh/config` with keep-alives, use `sshtunnel` only when the tunnel must live inside Python, and treat DNS fixes (Shecan), mirrors and VPS tunnels as **three different tools**.

---

**Prev:** [[09 - Who Cannot Log In on Linux]] · **Index:** [[00 - Index]] · **Next:** [[11 - Input Output Streams and Redirection]]

#linux/network/tunnel

