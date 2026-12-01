---
title: Users and Groups in Linux
chapter: 24
section: Identities
tags:
  - linux
  - users
  - groups
  - useradd
  - pam
created: 2026-11-27
---

> [!abstract] Chapter 24 — Identities
> Linux does not grant permission to a **name** — it grants it to a **number** (uid + gid + the supplementary group list). Every user has exactly **one primary group** (`-g`) and any number of **supplementary groups** (`-G`), and `/etc/group` is the file that maps names to those numbers. This chapter reads all four files (`passwd`, `shadow`, `group`, `gshadow`), builds the `useradd`/`usermod` flags one by one (`-g`, `-G`, `-aG`), and shows why `-a` is the flag whose absence destroys a sudoer.

# 24 — users and groups

## 1. The four files

```text
$ getent passwd alice
alice:x:1001:1001:Alice A:/home/alice:/bin/bash
  │   │ │    │    │        │          └ 7. shell (chapter 09: nologin = no login)
  │   │ │    │    │        └ 6. home directory
  │   │ │    │    └ 5. GECOS (full name, room, phone — free text)
  │   │ │    └ 4. primary GID  ← the group new files get
  │   │ └ 3. UID              ← 1000+ humans, <1000 system accounts
  │   └ 2. password placeholder (the real hash lives in /etc/shadow)
  └ 1. login name
```

| File | Contains | Readable by | Format |
| ---- | -------- | ----------- | ------ |
| `/etc/passwd` | users: name, uid, gid, home, shell | everyone | 7 `:` fields |
| `/etc/shadow` | password **hash**, aging/expiry | **root only** | 9 `:` fields |
| `/etc/group` | groups: name, gid, **member list** | everyone | 4 `:` fields |
| `/etc/gshadow` | group passwords + group admins | root only | 4 `:` fields |
| `/etc/login.defs`, `/etc/default/useradd` | the **defaults** new users get | everyone | `key value` |

```text
$ getent group sudo
sudo:x:27:parham,deploy
     │ │ │  └ 4. supplementary members (comma-separated, NO spaces)
     │ │ └ 3. GID
     │ └ 2. group password placeholder
     └ 1. group name
```

> [!info] The primary group is *not* in `/etc/group`
> A user's **primary** group is field 4 of `/etc/passwd` (`1001` = gid). It only appears in `/etc/group` if other users were added to it. `id alice` shows it as `gid=1001(alice)`, and `id -gn alice` prints the *name*. "Add alice to the `devs` group" (`-G`) and "make `devs` alice's primary group" (`-g`) are two completely different operations.

## 2. `useradd` — the parameters

```bash
sudo useradd -m -s /bin/bash -c "Alice A" alice      # the sane human account
sudo passwd alice                                    # ← without this the account is locked (chapter 09)
```

| Flag | Meaning | Default if omitted |
| ---- | ------- | ------------------ |
| `-m` (`--create-home`) | create `/home/alice` from `/etc/skel` | **no home** on `useradd` (Debian) — `adduser` does it |
| `-s shell` | the login shell | `/bin/sh` (from `/etc/default/useradd`) |
| `-c comment` | GECOS / full name | empty |
| `-g group` | **primary** group (name or gid) | a new group named after the user, or `users` (Debian config) |
| `-G g1,g2` | **supplementary** groups (comma-separated, no spaces) | none |
| `-d dir` | home directory path | `/home/<user>` |
| `-u uid` | a specific UID | next free ≥ 1000 |
| `-e YYYY-MM-DD` | account **expiry** date | never |
| `-r` | **system** account (uid < 1000, no aging) | — |
| `-M` | do not create a home | — |
| `-k dir` | skeleton directory | `/etc/skel` |
| `-N` | do not create a group with the same name | — |

```bash
# a service account (chapter 09: it can never log in)
sudo useradd -r -s /usr/sbin/nologin -d /var/lib/myapp -M myapp
sudo chown -R myapp:myapp /var/lib/myapp

# a human, with a primary group of their own and an extra group
sudo groupadd devs
sudo useradd -m -s /bin/bash -g alice -G devs,docker alice
id alice
# uid=1001(alice) gid=1001(alice) groups=1001(alice),27(sudo),999(docker),1002(devs)
```

> [!warning] `useradd` vs `adduser`
> `useradd` is the **low-level** tool: it writes the files and nothing else — no home (unless `-m`), no password prompt, no sanity checks. `adduser` (Debian/Ubuntu) is an interactive **wrapper** around it that asks for a password, creates the home, copies `/etc/skel`, and creates a same-named group. On RHEL/Fedora the wrapper does not exist, so scripts should stick to `useradd` and be explicit.
> **`useradd` without `-m` gives a user with `/home/alice` in the file and nothing on disk** — the login then starts in `/`, every tool that writes to `$HOME` fails, and `ssh` may refuse the key (`AuthorizedKeysFile` under a missing home).

## 3. `usermod` — `-g`, `-G`, and the infamous `-aG`

```text
-g   set the PRIMARY group            (replaces field 4 of /etc/passwd)
-G   set the supplementary groups     (REPLACES the whole list!)
-aG  APPEND to the supplementary list (keeps what was there)
```

| Command | Effect on alice's groups |
| ------- | ------------------------ |
| `usermod -g devs alice` | primary becomes `devs`; supplementary list untouched |
| `usermod -G devs alice` | supplementary list becomes **exactly** `devs` — `sudo` and `docker` are **gone** |
| `usermod -aG devs alice` | supplementary list becomes `…,sudo,docker,devs` ✅ |
| `usermod -aG '' alice` | no change (empty is ignored) |

```bash
sudo usermod -aG docker alice          # ✅ "add docker, keep everything else"
sudo usermod -G docker alice           # ⛔ "make docker the ONLY supplementary group"
sudo usermod -g devs alice             # change the primary group
sudo usermod -s /usr/sbin/nologin alice # change the shell
sudo usermod -L alice / -U alice       # lock / unlock the password
sudo usermod -d /srv/alice -m alice    # move the home directory
sudo usermod -e 2026-12-31 alice       # expiry date
```

> [!danger] Forgetting `-a` in `-aG` is the classic way to lose sudo
> `sudo usermod -G docker deploy` on a user whose only privileged group was `sudo` rewrites the list to `docker`, and the next login has **no sudo** — on a cloud VM where that user *is* the only sudoer, that is a lockout (the provider console becomes the rescue plan). Always `-aG`, and immediately after: `id alice` or `getent group sudo`.
> The change applies to **new** sessions: existing shells keep their old group list until you log out — or run `newgrp docker` in the current shell.

> [!tip] `-aG` needs a session restart to matter
> Group membership is copied into the process at login. `usermod -aG docker $USER` followed by `docker ps` in the *same* terminal still says *permission denied*. Either open a new SSH session, or `newgrp docker` (which starts a subshell with the new group). Same reason `systemctl` restart of a service is needed after its group membership changes.

> [!info] `groupadd`, `groupdel`, `gpasswd`
> ```bash
> sudo groupadd devs                    # -g GID to choose the number, -r for a system group
> sudo gpasswd -a alice devs            # add ONE member (same result as -aG)
> sudo gpasswd -d alice devs            # remove one member
> sudo groupdel devs                    # delete (fails while it is someone's primary group)
> sudo gpasswd devs                     # set a group password (obsolete, avoid)
> ```
> `gpasswd -a/-d` is the surgical tool; `usermod -G` is the "set the whole list" tool. For one membership, prefer `gpasswd`.

## 4. Inspecting who you are and what you can do

```bash
id                        # uid=1001(parham) gid=1001(parham) groups=…,27(sudo),999(docker)
id -u / -g / -G / -Gn     # uid / primary gid / ALL group ids / ALL group names
groups                    # the same list, one line
getent passwd alice       # one user, from NSS (works with LDAP/AD too, unlike cat /etc/passwd)
getent group sudo         # one group + its members
getent group | cut -d: -f1 | sort     # every group name
sudo -l -U alice          # what alice may run with sudo
sudo -l                   # …and what YOU may run
who / w / last / lastlog  # who is logged in / who logged in / when each user last did
```

| Tool | Use |
| ---- | --- |
| `id` / `groups` | the current identity and its full group list |
| `getent` | query **any** user/group source (files, LDAP, sssd) — the correct replacement for `grep /etc/passwd` |
| `sudo -l -U user` | the effective sudo policy (including `%group` rules) |
| `lastlog` | "has this account ever been used?" → delete it if not |
| `w` | active sessions (and what they are running) |

> [!example] `sudo` is a group too — and it is checked by `%`
> ```text
> $ sudo grep -R '^%' /etc/sudoers /etc/sudoers.d/ 2>/dev/null
> /etc/sudoers:%sudo   ALL=(ALL:ALL) ALL
> /etc/sudoers:%docker ALL=(ALL) NOPASSWD: ALL      # example of a group rule
> ```
> `%sudo` means *"every member of the group `sudo`"*. That is the whole reason `usermod -aG sudo alice` works — and why removing `sudo` from the list (with a bare `-G`) locks the account out of admin. Always edit sudo rules with `sudo visudo` (it validates syntax before saving) or drop a file into `/etc/sudoers.d/`.

## 5. The full lifecycle, as a checklist

```bash
# ── create
sudo groupadd devs
sudo useradd -m -s /bin/bash -g devs -G sudo alice
sudo passwd alice                       # or: sudo chage -d 0 alice  → force a change at first login

# ── verify
id alice
getent group devs
sudo -l -U alice

# ── grant later
sudo usermod -aG docker alice           # ✅ append, never bare -G
sudo gpasswd -a alice devs

# ── revoke
sudo gpasswd -d alice devs
sudo usermod -G 'sudo' alice            # (careful: this REPLACES the list — check with id)

# ── disable without deleting
sudo usermod -L alice                   # lock the password
sudo usermod -e 1 alice                 # expire the account immediately
sudo passwd -S alice                    # L / P / NP

# ── delete
sudo userdel -r alice                   # -r removes the home and the mail spool
sudo groupdel devs
```

> [!danger] `userdel` without `-r` leaves the data, and the next `useradd` reuses the uid
> The old home stays on disk **owned by a uid that may now belong to someone else** — a silent data leak. `userdel -r` removes `/home/alice` and the mail spool, but *not* files elsewhere (`/srv`, `/var/www`) — find them before you delete:
> ```bash
> sudo find / -xdev -uid 1001 -ls 2>/dev/null          # everything the uid owns (chapter 14)
> ```

> [!success] Recap
> Permission is granted to **numbers**: `uid`, `gid`, plus the supplementary list. `/etc/passwd` (7 fields) and `/etc/group` (4 fields) are readable; `/etc/shadow` and `/etc/gshadow` are root-only. `-g` = primary, `-G` = the whole supplementary list, **`-aG` = append** (the one you almost always want). `id`, `getent` and `sudo -l -U` are how you verify; `gpasswd -a/-d` is how you touch one membership; and `userdel -r` plus a `find -uid` sweep is how you finish.

---

**Prev:** [[23 - apt - Advanced Package Tool and Disk Hygiene]] · **Index:** [[00 - Index]] · **Next:** [[25 - Linux Permissions - chmod, chown, stat and Special Bits]]

#linux/users/groups


