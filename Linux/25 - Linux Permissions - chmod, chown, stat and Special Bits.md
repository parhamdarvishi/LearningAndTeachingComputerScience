---
title: Linux Permissions - chmod, chown, stat and Special Bits
chapter: 25
section: Permissions
tags:
  - linux
  - permissions
  - chmod
  - chown
  - setuid
  - sticky
created: 2026-11-27
---

> [!abstract] Chapter 25 — Permissions
> One `ls -l` line carries **ten** permission characters, and every real security question is hidden in them: `-rwxr-sr-t`. Split it into **classes** (user / group / other), encode it as **binary**, change it with `chmod` (symbolic or octal), move ownership with `chown`, check the truth with `stat`, and know the **fourth digit** — setuid, setgid and sticky. This chapter also covers the defaults (`umask` 0022 → 644/755), why `/tmp` is `1777`, what the `s` on an executable means, and how to upload files to Linux from Windows with **WinSCP** without breaking all of it.

# 25 — permission levels, classes, binaries and special bits

## 1. Anatomy of a permission

```text
$ ls -l deploy.sh /tmp /usr/bin/passwd
-rwxr-xr-- 1 alice devs  512 Nov 27 13:09 deploy.sh
drwxrwxrwt 2 root  root 4096 Nov 27 12:00 /tmp
-rwsr-xr-x 1 root  root 63736 Nov 27 13:09 /usr/bin/passwd
│└┬┘└┬┘└┬┘
│ │  │  └ other (o)  = everyone else
│ │  └─── group (g)  = the group in field 4
│ └────── user  (u)  = the owner in field 3
└──────── type: - file, d directory, l symlink, c/b device, s socket, p fifo
```

| Bit | On a file | On a directory |
| --- | --------- | -------------- |
| `r` (4) | read the **contents** | list the names (`ls`) |
| `w` (2) | change the contents | create / delete / rename **entries** |
| `x` (1) | execute it (run a program) | **enter** it (`cd`) and traverse it |

> [!info] The three permission *levels* and why they exist
> 1. **user** (owner) — the account that created/owns the inode.
> 2. **group** — the *primary* group of the file plus the supplementary groups of the process (chapter 24).
> 3. **other** — everybody else, including every service account on the box.
> The kernel checks them in that order and **stops at the first match**: a file `-rw-rw-rw- 1 root devs` gives a member of `devs` the **group** bits — even if the owner bits would be more restrictive. There is no accumulate.
> Modern Linux also has **ACLs** (`getfacl`, `setfacl`) and **SELinux/AppArmor** on top of this; the nine bits are the floor, not the ceiling.

> [!warning] Directory `x` is not optional
> `drw-r--r-- dir` (no `x`) means you can *see* the names inside but not **stat, open or `cd` into** anything — every access gives `Permission denied`. `chmod -R 644 dir` on a folder is the classic way to break a website: files become readable and un-executable-as-directories. Directories want `755` (or `700`), nearly always.

## 2. The binary model — and it is literally binary

```text
        r  w  x           value
user    1  1  1   = 7      r=4  w=2  x=1
group   1  0  1   = 5      → 7 5 5
other   1  0  1   = 5      = rwxr-xr-x
```

| Binary | Octal | Symbolic | Meaning |
| ------ | ----- | -------- | ------- |
| `111` | `7` | `rwx` | everything |
| `110` | `6` | `rw-` | read + write (documents) |
| `101` | `5` | `r-x` | read + execute (directories, scripts) |
| `100` | `4` | `r--` | read only |
| `010` | `2` | `-w-` | write only (rare) |
| `001` | `1` | `--x` | execute only (rare) |
| `000` | `0` | `---` | nothing (root only) |

| Octal | Symbolic | Typical use |
| ----- | -------- | ----------- |
| `644` | `rw-r--r--` | **files** (default for non-executables) |
| `600` | `rw-------` | **secrets**: `.ssh/id_*`, `.env`, keys |
| `755` | `rwxr-xr-x` | **directories**, executables, scripts |
| `700` | `rwx------` | private directories (`~/.ssh`) |
| `640` | `rw-r-----` | config readable by the group (web app + service) |
| `750` | `rwxr-x---` | directories readable by the group only |
| `777` | `rwxrwxrwx` | ⛔ "everything for everyone" — almost always a mistake |

> [!tip] The three `chmod` forms
> ```bash
> chmod 640 appsettings.json          # OCTAL: set exactly these bits
> chmod u+rw,g+r,o-rwx appsettings.json   # SYMBOLIC: relative change
> chmod -R g+rX /var/www/site         # ⭐ the X: "x for directories and already-executable files"
> ```
> **`X` (capital)** is the flag that solves the "recursive permissions on files and directories" problem in one shot: `chmod -R g+rX` gives directories `g+rx` and files `g+r` without making every `.html` executable.

## 3. `chmod` — options and examples

```text
chmod [options] mode file...
```

| Option | Meaning |
| ------ | ------- |
| `-R` | recursive |
| `-v` | verbose (print each change, chapter 12) |
| `-c` | like `-v`, only for files that actually changed |
| `--reference=ref` | copy the mode from another file |
| `-h` | affect a **symlink** itself, not its target |

| Symbolic operator | Meaning |
| ----------------- | ------- |
| `+` | add |
| `-` | remove |
| `=` | set exactly (all others in the class dropped) |
| `u g o a` | user / group / other / all three |
| `X` | execute **if** a directory or already executable |
| `s t` | setuid/setgid, sticky (next section) |

```bash
chmod 755 deploy.sh                     # rwxr-xr-x
chmod +x deploy.sh                      # make executable, keep the rest  (a+x in practice)
chmod u+x,g+x,o-rwx secret.sh           # owner and group execute; nobody else at all
chmod =r file                           # r for everyone, strip w and x (all classes)
chmod -R u+rwX,go-w /srv/app            # owner owns it, nobody else writes
chmod --reference=/etc/nginx/nginx.conf nginx.conf
chmod 600 ~/.ssh/id_ed25519             # keys MUST be 600 — ssh refuses otherwise
chmod 700 ~/.ssh                        # and the directory 700
```

> [!example] The two `chmod` commands that fix 90 % of deployment problems
> ```bash
> # a web root: readable by the web server, writable by nobody else
> sudo chown -R www-data:www-data /var/www/site
> sudo find /var/www/site -type d -exec chmod 755 {} +     # directories: rwxr-xr-x
> sudo find /var/www/site -type f -exec chmod 644 {} +     # files:       rw-r--r--
> # writable upload directories get 3775 (setgid) — next section
>
> # an SSH key that "works on my laptop"
> chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_* && chmod 644 ~/.ssh/*.pub ~/.ssh/known_hosts
> ```

> [!warning] `chmod 777` is not a permission fix
> It is a **bug report**: it means "I do not know which identity the process uses". The service usually runs as `www-data`/`nginx`, the file is owned by `root`, and the answer is `chown`, or `usermod -aG` (chapter 24), or an ACL — not opening the file to every account on the machine. Auditing a box for `777` is a one-liner:
> ```bash
> sudo find / -xdev -type f -perm -o+w -not -path '/proc/*' -ls 2>/dev/null   # chapter 14
> ```

## 4. `chown` and `chgrp` — ownership

```text
chown [options] user[:group] file...
```

| Example | Effect |
| ------- | ------ |
| `sudo chown alice file` | owner → alice, **group unchanged** |
| `sudo chown alice: file` | owner → alice, group → **alice's login group** |
| `sudo chown :devs file` | group → devs only (`chgrp` equivalent) |
| `sudo chown alice:devs file` | both |
| `sudo chown -R alice:devs /srv/app` | recursively |
| `sudo chown -h alice link` | change the **symlink**, not its target |
| `sudo chown --from=old:old new:new -R .` | conditional: only files still owned by the old one |

| Option | Meaning |
| ------ | ------- |
| `-R` | recursive |
| `-h` | symlink itself |
| `-v` / `-c` | verbose / only changes |
| `--reference=ref` | copy ownership from a file |
| `--from=…` | only change if the current owner matches |

> [!danger] `chown -R` on `/` or on `~` breaks the system
> `sudo chown -R alice:alice ~` on a home that contains mounts, setuid helpers or `/home/alice/.ssh` "fixes" ownership that `ssh` needs to stay restrictive — and `chown -R` on `/` (or `/*`) makes `sudo`, `passwd` and `ssh` stop working, because their security depends on being `root:root` and setuid. If a recursive `chown` was already run, the repair is `dpkg --verify` (and reinstalling the affected packages), not a reverse `chown`.
> `chown` also **clears the setuid/setgid bits** on an executable (a kernel security rule) — which is why a copied-and-re-owned `sudo` binary must be fixed with `chmod u+s` again, or better, reinstalled.

> [!info] Only root can give a file away
> A normal user may `chown` a file to **themselves** (and only change the group to one of their own groups). Giving a file to *another* user requires root, and there is no way for a normal user to take ownership of a file they cannot read. That asymmetry — "you can always tighten, only root can loosen" — is the point of the whole model.

> [!tip] `chown` + `chmod` together, the safe order
> 1. `chown -R user:group path` (ownership first)
> 2. `chmod -R` **directories** and **files** separately (the `find -type d` / `-type f` pair above)
> 3. `chmod g+s` / `o+t` where needed (next section)
> Doing `chmod` first and `chown` second silently **resets setuid/setgid** on the executables you just prepared.

## 5. Default permissions and `umask`

A new file is not born with the permissions you want — it is born with **mode & ~umask**.

| Base | Default for |
| ---- | ----------- |
| `666` | new **files** (`touch`, redirection `>`, most editors) |
| `777` | new **directories** (`mkdir` — they need `x` to be usable) |

```text
$ umask
0022                ← the typical value
$ umask -S
u=rwx,g=rx,o=rx     ← what is REMOVED from the base

file:      666 & ~022 = 644   (rw-r--r--)
directory: 777 & ~022 = 755   (rwxr-xr-x)
```

| umask | Files | Directories | Use |
| ----- | ----- | ----------- | --- |
| `022` | `644` | `755` | the default: world-readable |
| `027` | `640` | `750` | group-readable, hidden from others |
| `077` | `600` | `700` | **private** — secrets, personal box |
| `002` | `664` | `775` | a shared group directory (group-writable) |

```bash
umask 027                                 # for this shell
echo 'umask 027' >> ~/.profile            # for this user, permanently
sudo sed -i 's/^UMASK.*/UMASK 027/' /etc/login.defs   # for every new user on the box
```

> [!warning] `umask` does not apply to `chmod`
> `umask` only filters the *creation* mode. A `chmod 777` is not masked by anything. And a file copied with `cp -p`/`cp -a` keeps its **original** mode — that is the whole point of chapter 07.

> [!info] `setgid` on a directory is how teams share files
> In a shared folder (`/srv/team`), every file a member creates gets **their own** primary group, so teammates cannot write to it even with `775`. Fix it once:
> ```bash
> sudo chgrp team /srv/team
> sudo chmod 2775 /srv/team          # 2 = setgid on the directory
> sudo chmod g+s /srv/team           # same thing, symbolic
> ```
> Now every new file inside inherits the **directory's** group (`team`) instead of the creator's, and new subdirectories inherit the bit too. This is the single most useful permission trick for shared project folders.

## 6. Special bits — the fourth digit

```text
   4 7 5 5
   │ └┬┘└┬┘└┬┘
   │  │  │  └ other
   │  │  └─── group
   │  └────── user
   └───────── SPECIAL: 4=setuid 2=setgid 1=sticky       (add them: 4+2+1 = 7)
```

| Octal | Binary | Name | On a file | On a directory | `ls -l` shows |
| ----- | ------ | ---- | --------- | -------------- | ------------- |
| `0777` | — | *(none)* | normal | normal | `-rwxrwxrwx` |
| `1777` | `001` | **sticky** | ignored on files (historic) | only the **owner of an entry** (or root) may delete/rename it | `drwxrwxrwxT` / `…rwt` |
| `2777` | `010` | **setgid** | runs with the **group** of the file | new entries inherit the **directory's group** | `-rwxrwsrwx` / `…s` in group |
| `4777` | `100` | **setuid** | runs with the **owner** of the file (root usually) | ignored | `-rwsrwxrwx` / `…s` in user |
| `6777` | `110` | setuid+setgid | both | setgid inheritance | `-rwsrwsrwx` |

Verified on a real file:

```text
$ for m in 4755 1777 2777 6777; do chmod $m f; stat -c '%a %A' f; done
4755 -rwsr-xr-x
1777 -rwxrwxrwt
2777 -rwxrwsrwx
6777 -rwsrwsrwx
```

> [!quote] The `s` and the `t` in `ls -l`
> - `s` in the **user** position = **setuid**: `-rwsr-xr-x /usr/bin/passwd`. The program runs as its **owner** (root), which is how a normal user can update `/etc/shadow` — which they cannot write to directly.
> - `s` in the **group** position = **setgid**: on an executable it runs with the file's group; on a **directory** it is the inheritance bit above.
> - `t` in the **other** position = **sticky**: `drwxrwxrwt /tmp`.
> - A **capital** `S` or `T` means the special bit is set **but the corresponding `x` is not** (`-rwSr--r--`) — usually a bug, because the special bit is useless without execute.

### Worked examples of each special bit

> [!example] `1777` — the sticky bit (`/tmp`)
> ```bash
> ls -ld /tmp
> # drwxrwxrwt 14 root root 4096 Nov 27 13:00 /tmp
> #            ^ t = sticky
> ```
> `/tmp` is world-writable on purpose (every program must be able to write there), so **without** the sticky bit any user could delete any other user's file. With `t`, only the file's owner (or root) may `rm` it. That is why `rm -rf /tmp/alice/work` from bob's account fails with *Operation not permitted* even though the directory is `777`.
> ```bash
> sudo chmod 1777 /srv/dropbox      # a shared drop folder, same rule
> sudo chmod +t /srv/dropbox        # symbolic form
> sudo find / -xdev -type d -perm -1000 -ls 2>/dev/null   # audit: which dirs are sticky
> ```

> [!example] `2777` — setgid on a directory (group inheritance)
> ```bash
> sudo mkdir /srv/team && sudo chgrp devs /srv/team && sudo chmod 2777 /srv/team
> # as alice (primary group alice) inside /srv/team:
> touch alice.txt
> stat -c '%a %U:%G %n' /srv/team/alice.txt
> # 664 alice:devs /srv/team/alice.txt      ← group is devs, NOT alice
> ```
> Without the `2`, that file would be `alice:alice` and no other developer could write it.

> [!example] `4777` — setuid (`/usr/bin/passwd`)
> ```bash
> ls -l /usr/bin/passwd /usr/bin/sudo
> # -rwsr-xr-x 1 root root 63736 … /usr/bin/passwd
> # -rwsr-xr-x 1 root root 232416 … /usr/bin/sudo
> ```
> `passwd` runs **as root** even though a normal user launches it — the only reason it can write `/etc/shadow` (mode `640 root:shadow`). The program itself then refuses to change anyone's password except your own. Every setuid-root binary is a potential privilege-escalation path, so auditing is routine:
> ```bash
> sudo find / -xdev -type f -perm -4000 -ls 2>/dev/null
> ```
> On a fresh Ubuntu expect only the standard set: `passwd`, `sudo`, `su`, `mount`, `umount`, `chsh`, `chfn`, `gpasswd`, `newgrp`, `pkexec`. **Anything else is a finding.**

> [!danger] The `s` on a shell script does nothing — and `sudo` is not a setuid file
> - The kernel ignores setuid/setgid on **scripts** (`#!/bin/bash`), because root would be executing an attacker-writable interpreter input. `chmod 4755 script.sh` runs as **you**. If you need a script to run as root, use `sudo` for a specific command, a systemd service with `User=`, or a compiled wrapper.
> - `/usr/bin/sudo` *is* setuid root, but **sudo's real policy is `/etc/sudoers`**. So "an admin added a user to `%sudo`" and "somebody restored the setuid bit on `sudo`" are two different fixes for two different failures. Same shape is true of `docker` (chapter 23): membership in the `docker` group is effectively root, without any setuid bit involved.

> [!warning] Copying or re-owning clears the special bits
> `cp` (without `-p`/`-a`) and `chown` both drop setuid/setgid. A "backup and restore" of `/usr/bin/sudo` with `cp` gives you a `sudo` that no longer escalates — and an admin who cannot become root to fix it. Use `cp -a`, `cp -p`, `tar -p` (chapter 20), and verify with `stat -c '%a %A'`.

## 7. `stat` — the ground truth

`ls -l` is a convenience view; `stat` prints the numbers behind it, including the ones `ls` hides.

```text
$ stat deploy.sh
  File: deploy.sh
  Size: 512           Blocks: 8          IO Block: 4096   regular file
Device: 801h/2049d  Inode: 1234567     Links: 1
Access: (0755/-rwxr-xr-x)  Uid: ( 1001/   alice)   Gid: ( 1002/    devs)
Access: 2026-11-27 13:09:12.000000000 +0330
Modify: 2026-11-27 13:09:12.000000000 +0330
Change: 2026-11-27 13:09:12.000000000 +0330
 Birth: 2026-11-27 12:58:44.000000000 +0330
```

| Field | Meaning |
| ----- | ------- |
| `Access: (0755/-rwxr-xr-x)` | **the octal mode** — exactly what `chmod` takes |
| `Uid` / `Gid` | numeric **and** named owner/group |
| `Inode`, `Links` | identity and hard-link count (chapter 05) |
| `Access` / `Modify` / `Change` | atime / **mtime** / **ctime** (metadata change, e.g. chmod/chown) |
| `Birth` | creation time (if the filesystem supports it) |
| `Device` | the filesystem (and whether it is a mount) |

| Flag | Output |
| ---- | ------ |
| `-c '%a %A %U:%G %s %n'` | a custom one-liner (the one to memorise) |
| `-c '%a %n' *` | just the octal modes — perfect for comparing |
| `--printf='%a\t%n\n'` | like `-c` but interprets `\t`, `\n` |
| `-f` | **filesystem** stats (`%T` = fs type) instead of the file's |
| `-L` | follow symlinks (stats the target) |
| `-t` | terse: one line, like `ls -l`'s numbers |

> [!tip] Three `stat` recipes for permission debugging
> ```bash
> # 1. the mode of everything in a directory, one per line
> stat -c '%a %U:%G %n' /var/www/site/*
>
> # 2. "which of these has the wrong bits?" — the odd ones stand out
> stat -c '%a %n' * | sort | uniq -c
>
> # 3. what changed? ctime moves on every chmod/chown, mtime only on content
> stat -c 'mtime=%y ctime=%z' appsettings.json
> ```
> If `ctime` is newer than `mtime`, someone changed **permissions or ownership** without touching the content — the fastest way to see what a deployment script did.

## 8. Putting it together: a permission audit

```bash
# 1. world-writable files outside /proc, /sys and /tmp
sudo find / -xdev -path /proc -prune -o -path /sys -prune -o \
     -type f -perm -o+w -ls 2>/dev/null

# 2. every setuid / setgid binary
sudo find / -xdev -type f \( -perm -4000 -o -perm -2000 \) -ls 2>/dev/null

# 3. sticky directories (should be /tmp, /var/tmp, /dev/shm, /run/lock …)
sudo find / -xdev -type d -perm -1000 -ls 2>/dev/null

# 4. files owned by a user who no longer exists (numeric uid shown)
sudo find / -xdev -nouser -ls 2>/dev/null | head

# 5. SSH material, in one look
stat -c '%a %U:%G %n' ~/.ssh ~/.ssh/id_* 2>/dev/null
# 700 parham:parham …/.ssh
# 600 parham:parham …/.ssh/id_ed25519
```

| Finding | Why it matters | Fix |
| ------- | -------------- | --- |
| a `777` file | anyone can rewrite it (and if a root service reads it → root) | `chown` + `644`/`640` |
| an unexpected setuid binary | privilege escalation | `chmod u-s`, then investigate |
| a setgid directory you did not create | files leak to a group | `chmod g-s` |
| `-nouser` files | leftover data of a deleted account (chapter 24) | archive, then remove |
| `~/.ssh` not `700`/`600` | `ssh` refuses keys; or the key is readable by others | `chmod` |

## 9. Uploading to Linux from Windows — WinSCP (and what it does to permissions)

**WinSCP** is the standard Windows GUI for **SFTP** (over the SSH you already have — no extra port, chapter 09/10) and **SCP**:

```text
1. New Session → File protocol: SFTP        (SCP only for ancient servers)
                Host name: 203.0.113.12     Port: 22
                User name: deploy
                Password: …    or    Advanced → SSH → Authentication → key file (.ppk)
2. Save the session, then Login.
3. Drag files between the two panes (left = Windows, right = Linux).
```

| WinSCP behaviour | Consequence on Linux | What to do |
| ---------------- | -------------------- | ---------- |
| uploads land as **your login user** | `deploy:deploy`, not `www-data:www-data` | `sudo chown -R www-data:www-data /var/www/site` after the upload |
| mode follows the **server's umask** (usually `644`/`755`) | a copied `.sh` is **not executable** | `chmod +x script.sh` |
| **Windows line endings are kept** | `bad interpreter: /bin/bash^M` (chapter 17) | WinSCP → *Options → Preferences → Transfer → Text mode*: set `LF` for `*.sh`; or `dos2unix` once |
| **BOM** may be written by Notepad | garbled first line | save as UTF-8 **without** BOM |
| a `.exe`-named file is just bytes | harmless, but does not run | use the Linux build |
| **Synchronize / Keep remote directory up to date** | deletes remote files that do not exist locally | `--` dry-run / use *Preview* first (the `rsync --delete` of §5, chapter 07) |
| the **terminal** (Ctrl+T / `PuTTY`) | a real shell, no SFTP needed | good for `chmod`/`chown` right after upload |

> [!tip] Keep the permissions, not just the bytes
> WinSCP's *Transfer settings → **Permissions*** lets you force a numeric mode (`644`) or let the server decide. The professional pattern is neither: upload with the default, then apply the `find -type d -exec chmod 755` / `find -type f -exec chmod 644` pair from §3 in WinSCP's own terminal. That is idempotent and it matches the web root example exactly.
> If the server only allows **root** logins for SFTP (common on older VPS images), prefer: SSH as a normal user with a key, and `sudo` in the terminal — instead of `PermitRootLogin yes` (chapter 09).

> [!info] The other transfer tools, and when they beat WinSCP
> | Tool | Command | Best for |
> | ---- | ------- | -------- |
> | `scp` | `scp -r site/ deploy@host:/var/www/` | one-shot copies; simple, everywhere |
> | `sftp` (CLI) | `sftp deploy@host` then `put -r site/` | interactive, no GUI |
> | `rsync` | `rsync -aHAX site/ deploy@host:/var/www/site/` | big trees, resuming, `--delete` (chapter 07) |
> | **WinSCP** | GUI over SFTP | the first connection, browsing, editing a config on a server |
> | VS Code Remote-SSH | *Remote-SSH: Connect to Host…* | editing files in place with full IntelliSense |
> Whatever the tool: `scp`/`sftp`/WinSCP **do not** preserve modes by default (`scp -p` does), and `rsync -a` does.

> [!success] Recap
> Ten characters, three classes, four digits. `r=4 w=2 x=1`; `644` files, `755` directories, `600` secrets; `X` for recursive directory-safe `chmod`. `chmod` sets, `chown` gives away (root only), `stat -c '%a %A %U:%G %n'` tells the truth, `umask` decides the defaults (`022` → 644/755). The fourth digit: **`1`=sticky** (`/tmp`), **`2`=setgid** (group inheritance on directories), **`4`=setuid** (runs as the owner — `passwd`, `sudo`) — and the `s` on a *script* is a no-op. WinSCP uploads as your SSH user with the server's umask and Windows line endings, so the post-upload `chown`/`chmod`/`dos2unix` trio is part of the workflow.

---

**Prev:** [[24 - Users and Groups in Linux]] · **Index:** [[00 - Index]] · **Next:** [[26 - Cheat Sheet and Gotchas]]

#linux/permissions/chmod





