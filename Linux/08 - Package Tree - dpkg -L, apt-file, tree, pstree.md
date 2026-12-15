---
title: Package Tree - dpkg -L, apt-file, tree, pstree
chapter: 8
section: Files, Archives and the Tree
tags:
  - linux
  - dpkg
  - apt
  - dependencies
  - tree
created: 2026-11-27
---

> [!abstract] Chapter 08 — Files, Archives and the Tree
> "Package tree" means three different trees, and an admin needs all three:
> 1. the **file tree** a package owns on disk — `dpkg -L`, `dpkg -S`, `apt-file list`;
> 2. the **dependency tree** — `apt-cache depends`, `apt-cache rdepends`, `apt-rdepends`;
> 3. the literal **tree drawings** — `tree` for directories, `pstree` for processes.
> The last one is also how you *see* that `stat` on this machine comes from `coreutils`, or why removing `apt` would take half the system with it.

# 08 — package tree

## 1. The file tree of a package

```bash
dpkg -L coreutils                       # every path the installed package owns
dpkg -L apt | head -12
# /.
# /usr
# /usr/bin
# /usr/bin/apt
# /usr/bin/apt-cache
# ...
dpkg -S /usr/bin/stat                   # which package owns a path?
# coreutils: /usr/bin/stat
dpkg -S /usr/bin/stat /bin/ls           # several paths at once
dpkg -l | grep -c '^ii'                 # how many packages are installed
```

| Task | Command | Source |
| ---- | ------- | ------ |
| list files of an **installed** package | `dpkg -L pkg` | `~var/lib/dpkg/info/pkg.list` |
| find the owner of a file | `dpkg -S /path` | `info/*.list` index |
| list files of a **`.deb` not yet installed** | `dpkg -c ./pkg.deb` | reads the archive |
| list files of a **not installed / remote** package | `apt-file list pkg` | downloaded Contents index |
| find which package **ships** a file | `apt-file search bin/foo` | Contents index |
| size the package occupies | `dpkg-query -W -f='${Installed-Size}\t${Package}\n' pkg` | `status` file |

> [!example] Real output — where does `stat` come from?
> ```text
> $ dpkg -S /usr/bin/stat
> coreutils: /usr/bin/stat
> ```
> `coreutils` is the single package that provides `ls`, `cp`, `mv`, `rm`, `stat`, `wc`, `head`, `tail`, `tr`, `sort`, `cut`… That is why the behaviour of every command in this folder is identical on any GNU system: **one package, one set of binaries**.

> [!info] `apt-file` is not installed by default
> ```bash
> sudo apt install apt-file && sudo apt-file update
> apt-file search bin/pstree        # psmisc: /usr/bin/pstree
> apt-file list psmisc | head
> ```
> The first `apt-file update` downloads ~100 MB of index files (the `Contents` lists) into `/var/cache/apt/apt-file/`, and they refresh on every `apt update`. On a small VPS remove it again after use — see the disk-hygiene section of [[23 - apt - Advanced Package Tool and Disk Hygiene]].

## 2. The dependency tree

`apt` keeps a **graph**, not a list: `apt` depends on `libapt-pkg`, which depends on `libc6`, which…, and hundreds of packages depend *back* on `apt`.

```bash
apt-cache depends apt                  # what apt needs (direct children)
apt-cache depends --recurse --no-recommends --no-suggests apt | wc -l   # the whole closure
apt-cache rdepends --installed apt     # who needs apt (reverse)
apt-cache rdepends --installed --installed ssh | head
apt install -s --autoremove <pkg>      # simulate: what would come and go
```

> [!example] Real output — the two directions
> ```text
> $ apt-cache depends apt
> apt
>   Depends: base-passwd
>   Depends: adduser
>   Depends: gpgv
>   Depends: libapt-pkg6.0t64
>   Depends: ubuntu-keyring
>   Depends: libc6
>   ...
>
> $ apt-cache rdepends --installed apt
> apt
> Reverse Depends:
>   apt-utils
>   ubuntu-minimal
>   python3-apt
> ```

| Relation | Meaning | Used by |
| -------- | ------- | ------- |
| **Depends** | the package is broken without it | `apt` always installs these |
| **Pre-Depends** | must be configured **before** unpacking | `dpkg` itself |
| **Recommends** | installed by default, removable with `--no-install-recommends` | why a "small" tool pulls 40 packages |
| **Suggests** | never installed automatically | documentation |
| **Conflicts / Breaks** | cannot coexist | why `apt` removes something to install something |
| **Provides** | satisfies a virtual name (`mail-transport-agent`) | metapackages |

> [!warning] The tree explains package bloat
> `apt install foo` on Ubuntu pulls `Depends` **and** `Recommends`. For a slim container or a 1 GB VPS, one flag changes the tree completely:
> ```bash
> sudo apt install --no-install-recommends -y nginx      # tens of MB instead of hundreds
> sudo apt install -s --no-install-recommends foo        # dry run: see the tree first
> ```
> `apt-rdepends` (from the `apt-rdepends` package) prints the full recursive tree in one shot — useful for "what exactly am I about to drag in".

## 3. The literal trees: `tree` and `pstree`

### `tree` — the directory tree

```bash
sudo apt install tree
tree -L 2 /etc/nginx
tree -d -L 2 .            # directories only
tree -a -L 1              # include dotfiles
tree -h --du -L 1 /var    # human sizes
tree -P '*.go' --prune -L 3 .   # only *.go, prune empty branches
```

```text
$ tree -L 2 project
project
├── cmd
│   └── api
├── go.mod
├── internal
│   ├── config
│   └── store
└── README.md

4 directories, 2 files
```

| Option | Meaning |
| ------ | ------- |
| `-L n` | depth |
| `-d` | directories only |
| `-a` | show hidden entries |
| `-P pattern` / `-I pattern` | include / exclude names |
| `--prune` | drop branches that became empty after `-P` |
| `-h`, `--du` | human-readable sizes, cumulative size |
| `-f` | print full paths (pipe-friendly) |

> [!tip] `tree` on a box where you cannot install anything
> `find . -maxdepth 3 | sort` produces a flat, sorted path list that is instantly grep-able, and it is present everywhere — `tree` is convenience, `find` is the guarantee ([[14 - find - Searching and Acting on Files]]).

### `pstree` — the process tree

```bash
pstree                              # the whole forest, compacted
pstree -p | head                    # with PIDs
pstree -u 1234                      # show users owning each process
pstree -aps 1234                    # parents + args of one process (from `ps`/`pgrep`)
pgrep -a nginx && pstree -p $(pgrep -o nginx)
```

```text
$ pstree -p | head -6
systemd(1)─┬─cron(612)───cron(1213)
           ├─dbus-daemon(589)
           ├─sshd(700)───sshd(1450)───bash(1452)───pstree(1500)
           └─systemd-journal(398)
```

> [!info] Why the process tree is a *permissions* lesson
> `pstree -u` shows that `sshd` runs as root but the shell under it runs as **you**: each fork can drop privileges (`setuid`), which is exactly the mechanism behind `sudo`, `su` and the setuid bit in [[25 - Linux Permissions - chmod, chown, stat and Special Bits]]. A process tree is a chain of *who can do what*.

## 4. Putting it together

> [!example] From a suspicious binary back to its package, and from a package to its impact
> ```bash
> which nginx                         # /usr/sbin/nginx
> dpkg -S /usr/sbin/nginx             # nginx-core: /usr/sbin/nginx
> dpkg -L nginx-core | head           # what else it shipped
> apt-cache depends nginx-core        # what it needs
> apt-cache rdepends --installed nginx-core   # what would break if you removed it
> ```

| I need to know… | Command |
| --------------- | ------- |
| which package gave me this file | `dpkg -S /path` |
| what this package put on disk | `dpkg -L pkg` |
| what this package needs | `apt-cache depends pkg` |
| what needs this package | `apt-cache rdepends --installed pkg` |
| what an install would *really* do | `apt install -s pkg` (and `--no-install-recommends`) |
| the shape of a directory | `tree` / `find` |
| the shape of the process tree | `pstree -p` |

> [!success] Recap
> Three trees: **files** (`dpkg -L` / `dpkg -S`, `apt-file` for the not-installed), **dependencies** (`apt-cache depends` / `rdepends`, `Depends` vs `Recommends`), and **drawings** (`tree`, `pstree`). The first two are `apt`'s database and the third is the eye; together they answer "where did this come from" and "what breaks if I remove it".

---

**Prev:** [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]] · **Index:** [[00 - Index]] · **Next:** [[09 - Who Cannot Log In on Linux]]

#linux/packages/tree

