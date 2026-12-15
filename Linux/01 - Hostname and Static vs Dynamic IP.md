---
title: Hostname and Static vs Dynamic IP
chapter: 1
section: Orientation
tags:
  - linux
  - hostname
  - networking
  - hosts
created: 2026-11-27
---

> [!abstract] Chapter 01 — Orientation
> The **hostname** is the name this machine calls itself on the network. You read it with `hostname`, `/proc/sys/kernel/hostname` and `hostnamectl`; you change it permanently with `hostnamectl set-hostname` **and** keep `/etc/hosts` in sync so `sudo` stops complaining. The same chapter explains **static vs dynamic (DHCP) IPs**, because on a fresh VPS that is the first thing that decides whether your SSH session survives a reboot.

# 01 — Hostname and Static vs Dynamic IP

## 1. What a hostname actually is

A hostname is a **label for this machine**, stored in the kernel and read by almost everything: the shell prompt, mail, logs, `sshd` on failed logins, Docker container names, monitoring. There are three levels of naming on a modern Linux box:

| Level | Example | Where it comes from | Scope |
| ----- | ------- | ------------------- | ----- |
| **static hostname** | `web01` | `/etc/hostname` | survives reboots, set by an admin |
| **transient hostname** | `web01` | the kernel (`/proc/sys/kernel/hostname`) | what the kernel uses *right now*; DHCP can set it |
| **pretty hostname** | `Web 01 — Tehran` | `hostnamectl set-hostname --pretty` | human-friendly, may contain spaces and UTF-8 |
| **FQDN** | `web01.example.com` | hostname **+** a `domain` line plus a matching `/etc/hosts` entry | fully qualified — what TLS certificates and mail servers need |

> [!info] The FQDN trap
> If `/etc/hosts` has no line mapping this machine's IP to its own FQDN, `hostname -f` fails. That failure is the root cause of the classic `sudo: unable to resolve host <name>` message, and of services that start slowly at boot because they wait for a DNS timeout.

## 2. Reading the hostname

```bash
hostname                # web01
hostname -s             # web01             → short name (before the first dot)
hostname -f             # web01.example.com  → FQDN (needs /etc/hosts or DNS)
hostname -d             # example.com        → domain part
hostname -I             # 10.0.0.12 172.17.0.1 → every IP address, no loopback
hostname -i             # 127.0.1.1           ← almost always misleading, see below
uname -n                # web01             → the kernel's view (same as `hostname`)
cat /proc/sys/kernel/hostname   # web01      → the file the kernel reads
```

> [!warning] `hostname -i` lies on Debian/Ubuntu
> `hostname -i` returns whatever `/etc/hosts` resolves the *name* to. Ubuntu's installer writes `127.0.1.1  web01` into `/etc/hosts`, so `hostname -i` prints `127.0.1.1` even on a machine with a public IP. Use `hostname -I` (capital **I**) or `ip -4 addr` when you actually want the addresses.

## 3. Changing it — the sequence that never breaks `sudo`

> [!example] The full, correct procedure
> ```bash
> # 1. name the machine (writes /etc/hostname and sets the live hostname)
> sudo hostnamectl set-hostname web01
>
> # 2. put the new name next to the IP in /etc/hosts  ← the step everybody forgets
> #    127.0.1.1   web01.example.com web01
> sudo sed -i 's/^127\.0\.1\.1.*/127.0.1.1\tweb01.example.com web01/' /etc/hosts
>
> # 3. verify all three views
> hostnamectl            # Static / Transient / Pretty hostnames
> hostname -f            # must not print an error
> ```

```text
$ hostnamectl
 Static hostname: web01
       Icon name: computer-vm
         Chassis: vm
  Virtualization: kvm
Operating System: Ubuntu 24.04.1 LTS
          Kernel: Linux 6.8.0-45-generic
    Architecture: x86-64
```

| Command | Scope | Survives reboot? |
| ------- | ----- | ---------------- |
| `hostname web01` | transient only (syscall) | ❌ |
| `echo web01 \| sudo tee /etc/hostname` | static | ✅ but the live kernel keeps the old name |
| `sudo hostnamectl set-hostname web01` | static **and** live | ✅ |
| editing `/etc/hosts` | name resolution | ✅ (the file itself) |

> [!tip] Why `hostnamectl` and not `/etc/hostname`
> `hostnamectl` is the systemd front-end: it validates the name, writes `/etc/hostname`, tells the kernel, and emits an event other services listen to. Writing the file by hand leaves the running kernel on the old name until reboot.

## 4. Static vs dynamic IP addresses

The hostname says *who* you are; the IP says *where* you are. How the IP is assigned changes how you operate the box.

| | **Static IP** | **Dynamic IP (DHCP)** |
| --- | --- | --- |
| Who assigns it | you / the hosting provider, fixed | a DHCP server, as a **lease** |
| Changes over time | never | on lease expiry, reconnect, reboot |
| Where it is configured | `/etc/netplan/*.yaml` (Ubuntu), `/etc/sysconfig/network-scripts/` (RHEL), `/etc/network/interfaces` (Debian classic), or the provider's panel | the same file with `dhcp4: true` — nothing else |
| DNS records | an A record points to it forever | needs dynamic DNS (DDNS) |
| Typical use | **VPS, web, mail, VPN** | home / office LAN, laptop Wi-Fi |
| Failure mode | a wrong gateway (or a tab typo) takes the box off the network at the next reboot | the IP changes and your SSH config, certificates or firewall rules go stale |

> [!example] Netplan — static vs dynamic on Ubuntu Server
> ```yaml
> # /etc/netplan/50-cloud-init.yaml  → STATIC
> network:
>   version: 2
>   ethernets:
>     ens18:
>       addresses: [203.0.113.12/24]
>       routes:
>         - to: default
>           via: 203.0.113.1
>       nameservers:
>         addresses: [1.1.1.1, 8.8.8.8]
> ```
> ```yaml
> # /etc/netplan/50-cloud-init.yaml  → DYNAMIC (DHCP)
> network:
>   version: 2
>   ethernets:
>     ens18:
>       dhcp4: true
> ```
> ```bash
> sudo netplan try     # 120-second trial — reverts automatically if you lose the box
> sudo netplan apply
> ```

> [!danger] Never run `netplan apply` over SSH without `netplan try`
> A wrong indentation in YAML is not a syntax error for Netplan — it can silently drop the default route, and the SSH session is exactly what disappears. `netplan try` waits 120 seconds and rolls back if you do not confirm.

> [!info] The VPS reality check
> On a VPS the **provider** assigns a static public IP; what *looks* dynamic is that the public address lives on the hypervisor and the VM sees a private one (NAT). That is why `hostname -I` can show `10.x.x.x` on a server you reach at `203.0.113.12`. Check with `ip -br a` and `ip route`, and read the provider's panel before "fixing" the networking.

## 5. Knowing where you are, in one line

```bash
hostnamectl --static; ip -br a; ip route | head -1; whoami
# web01
# lo     UNKNOWN        127.0.0.1/8 ::1/128
# ens18  UP             10.0.0.12/24 fe80::...
# default via 10.0.0.1 dev ens18 proto static
# parham
```

> [!success] Recap
> - `hostname` / `hostname -f` / `hostnamectl` read the name; `hostnamectl set-hostname` writes it **and** keeps the kernel in sync — then fix `/etc/hosts` so `sudo` stays happy.
> - `hostname -I` for addresses; `hostname -i` is a `/etc/hosts` lookup in disguise.
> - **Static IP** = an address you own (every VPS); **DHCP** = a lease you do not own. Test network changes with `netplan try`, never with `apply`.

---

**Index:** [[00 - Index]] · **Next:** [[02 - man and the Help System]]

#linux/network/hostname
