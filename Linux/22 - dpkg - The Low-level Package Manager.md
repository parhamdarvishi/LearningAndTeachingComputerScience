---
title: dpkg - The Low-level Package Manager
chapter: 22
section: Getting Software
tags:
  - linux
  - dpkg
  - deb
  - packages
created: 2026-11-27
---

> [!abstract] Chapter 22 — Getting Software
> **`apt` is the front-end; `dpkg` is the engine.** `dpkg` knows how to unpack a `.deb`, run its scripts and keep the database in `/var/lib/dpkg` — but it does **not** know about repositories, dependencies or versions. That division of labour explains every `dpkg: dependency problems prevent configuration of …` message, the `dpkg --configure -a` reflex, and why the answer to almost every `dpkg` error is `sudo apt -f install`.

# 22 — `dpkg`

## 1. The division of labour

```text
                ┌─────────────────────────────────────────────┐
   repositories │  apt / apt-get                              │
   (sources)    │  resolve dependencies, download .deb files   │
                └───────────────────┬─────────────────────────┘
                                    │ dpkg -i  (one file at a time)
                                    ▼
                ┌─────────────────────────────────────────────┐
                │  dpkg                                       │
                │  unpack, run preinst/postinst, register in   │
                │  /var/lib/dpkg, honor Conflicts/Replaces     │
                └─────────────────────────────────────────────┘
```

| `dpkg` | `apt` |
| ------ | ----- |
| works on **files**: `dpkg -i foo.deb` | works on **names**: `apt install foo` |
| **no** dependency resolution | resolves and downloads dependencies |
| **no** upgrade tracking | knows versions and repositories |
| the **database**: `/var/lib/dpkg/status` | a client + a cache of that database |
| per-package, offline | online, multi-package, transactional |

| Path | Contents |
| ---- | -------- |
| `/var/lib/dpkg/status` | the database: every installed package, its state and version |
| `/var/lib/dpkg/info/<pkg>.list` | **the files** the package installed |
| `/var/lib/dpkg/info/<pkg>.md5sums` | checksums of those files |
| `/var/lib/dpkg/info/<pkg>.{preinst,postinst,prerm,postrm}` | the maintainer scripts |
| `/var/lib/dpkg/available` | (legacy) known packages |
| `/var/lib/dpkg/lock-frontend` | the lock that makes "Could not get lock" |
| `/var/cache/apt/archives/*.deb` | downloaded `.deb` files (chapter 23) |

> [!warning] Never delete `/var/lib/dpkg/status`
> That file **is** the system's memory of what is installed. Deleting it makes `dpkg -l` empty and `apt` wants to reinstall everything. The supported repair is `dpkg --configure -a`, `apt -f install`, or restoring from `/var/backups/dpkg.status.0`.

## 2. The commands

```bash
# install a .deb you already have
sudo dpkg -i ./thing_1.2.3_amd64.deb
sudo apt -f install                  # ← the step that fixes whatever dpkg complained about

# is it installed?  which version?
dpkg -l thing                        # ii  thing  1.2.3  amd64  …
dpkg -l | grep -c '^ii'              # how many packages are installed
dpkg -s thing                        # the full status stanza (Version, Depends, Installed-Size)
dpkg -L thing                        # files the package owns
dpkg -S /usr/bin/thing               # which package owns this file

# what is inside a .deb before you install it?
dpkg -I ./thing.deb                  # the control file (metadata)
dpkg -c ./thing.deb                  # the file list
dpkg-deb -x ./thing.deb /tmp/x       # unpack it somewhere harmless and read it

# remove / purge
sudo dpkg -r thing                   # remove, keep config files
sudo dpkg -P thing                   # purge, remove config too  (apt purge is the same)
sudo dpkg --configure -a             # finish the half-configured installs
sudo dpkg --audit                    # what is broken?

# mark a package as held (freeze upgrades)
sudo apt-mark hold thing
sudo apt-mark unhold thing
```

| Flag | Meaning |
| ---- | ------- |
| `-i file.deb` | install (`--install`) |
| `-r pkg` | remove, keep config (`--remove`) |
| `-P pkg` | purge, remove config (`--purge`) |
| `-l [pattern]` | list installed (the `ii`/`rc`/`iU` status column) |
| `-s pkg` | status of one package |
| `-L pkg` | list files |
| `-S path` | search which package owns a path |
| `-I file.deb` | info about a `.deb` |
| `-c file.deb` | contents of a `.deb` |
| `-C` | audit: half-configured/half-installed packages |
| `--get-selections` / `--set-selections` | export/import the installed set |

```text
$ dpkg -l nginx | tail -1
ii  nginx  1.24.0-2ubuntu7.1  all  small, powerful, scalable web/proxy server
││
│└─ i = installed … c = config files remain (removed but not purged) … U = unpacked but not configured
└─── desired state: i install, h hold, r remove, p purge
```

> [!tip] Reading the status column is most of `dpkg` debugging
> `ii` = desired install / actually installed. `rc` = removed, config files left behind (that is why a reinstall "remembers" its old config). `iU` or `iF` = half-configured / half-installed → `sudo dpkg --configure -a`, then `sudo apt -f install`.

## 3. The three `dpkg` errors and their real answers

| Message | What happened | Fix |
| ------- | ------------- | --- |
| `dpkg: dependency problems prevent configuration of X` | the `.deb` needs packages that are not installed; `dpkg` cannot fetch them | `sudo apt -f install` (or `apt install -f`) |
| `dpkg: error processing archive … (--unpack)` + `trying to overwrite '/usr/lib/…', which is also in package Y` | two packages ship the same file | find the owner (`dpkg -S /usr/lib/…`), then remove/replace one explicitly, or `apt install` the proper pair |
| `Sub-process /usr/bin/dpkg returned an error code (1)` | a **maintainer script** failed (postinst) | read *above* that line — it is the script's own error; often `/etc/…` config, a missing user, or a service that will not start |
| `Could not get lock /var/lib/dpkg/lock-frontend` | another apt/dpkg/unattended-upgrade is running | wait, or find it: `ps aux \| grep -E 'apt\|dpkg'`; do **not** `rm` the lock |
| `is not installed, cannot remove` + `rc` in `-l` | config files remain | `sudo dpkg -P pkg` / `sudo apt purge pkg` |
| `file has unexpected size` / `Hash Sum mismatch` | a corrupted or proxied download | `sudo apt clean && sudo apt update --fix-missing` |

> [!danger] "Just delete the lock file"
> `rm /var/lib/dpkg/lock-frontend` while another `apt` is running lets two writers corrupt the database — the exact scenario `apt` is trying to prevent. If nothing is running (`ps` says so) and the lock is stale, the *right* command is `sudo dpkg --configure -a`; if you must, `sudo fuser -k /var/lib/dpkg/lock-frontend` kills the holder, which is at least visible.

> [!example] Installing a third-party `.deb` safely
> ```bash
> wget -O thing.deb https://vendor.example.com/thing_1.2.3_amd64.deb
> dpkg -I thing.deb | head -20         # who made it, what does it depend on?
> dpkg -c thing.deb | head             # what paths will it write?
> sha256sum thing.deb                  # compare with the vendor's published value
> sudo apt install ./thing.deb         # ← prefer this over dpkg -i:
> #                                       apt resolves the dependencies, THEN calls dpkg
> sudo apt-mark hold thing             # stop `apt upgrade` from replacing a vendor build
> ```
> `apt install ./file.deb` (note the `./`) is the modern way: same result as `dpkg -i` plus dependency resolution plus downloads. `dpkg -i` is for when you are offline and already have every dependency cached.

> [!warning] `apt-mark hold` is how you keep the package you pinned
> Without a hold, the next `apt upgrade` sees the vendor package as an outdated version of a repo package and "upgrades" it — silently reverting your fix. `apt-mark hold` is what makes a manual install actually stick, and `apt-mark showhold` lists what is frozen (which is also the first thing to check when a server refuses to update).

> [!success] Recap
> `dpkg` = unpack + database, `apt` = dependency resolution + repository. `-i` to install, `-l/-s/-L/-S` to inspect, `-r` vs `-P` to remove vs purge, `--configure -a` after a crash, `apt -f install` for dependency complaints, `apt install ./x.deb` instead of `dpkg -i`, and `apt-mark hold` to make it stay.

---

**Prev:** [[21 - wget - Downloading Files]] · **Index:** [[00 - Index]] · **Next:** [[23 - apt - Advanced Package Tool and Disk Hygiene]]

#linux/packages/dpkg

