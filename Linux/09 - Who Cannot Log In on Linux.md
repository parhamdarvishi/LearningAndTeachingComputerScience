---
title: Who Cannot Log In on Linux
chapter: 9
section: Access and the Network Around It
tags:
  - linux
  - ssh
  - passwd
  - security
  - users
created: 2026-11-27
---

> [!abstract] Chapter 09 — Access and the Network Around It
> "The user exists, `passwd` was set, and still the login fails." There are exactly **six** independent gates between a human and a shell: the password hash (`/etc/shadow`), the account's *aging* and *expiry*, the shell field (`/etc/passwd`), the SSH server's allow/deny lists (`sshd_config`), the network layer (`AllowUsers`/firewall/`fail2ban`), and the PAM stack. This chapter walks all six gates in the order the login actually passes through them, with the one command that inspects each gate.

# 09 — system accounts, locked accounts, denied logins

## 1. The six gates, in login order

```text
 [ you ] → sshd (port 22, firewall) → sshd_config policy → PAM stack → shadow hash
        → account aging / expiry → passwd shell field → your shell
```

| # | Gate | File / mechanism | Symptom when it blocks |
| -: | ---- | ---------------- | ---------------------- |
| 1 | network | firewall, `PermitRootLogin`, `ListenAddress` | connection refused / timeout |
| 2 | `sshd` policy | `AllowUsers`, `DenyUsers`, `AllowGroups`, `DenyGroups`, `Match` | `Permission denied (publickey)` |
| 3 | password hash | `/etc/shadow` field 2: `!`, `!!`, `*`, `$y$…` | `Authentication failed` |
| 4 | aging / expiry | `/etc/shadow` fields 3–8 (`chage -l`) | login **succeeds then closes**, or "account expired" |
| 5 | shell as `nologin` | `/etc/passwd` field 7 | "This account is currently not available." |
| 6 | PAM | `/etc/pam.d/sshd` (`pam_nologin`, `pam_access`, `pam_time`) | odd, policy-specific messages |

> [!quote] The rule that resolves 90 % of these tickets
> The user's **shell field** decides whether PAM lets them in at all. Anything ending in `nologin` (or `/bin/false`) means *"this identity exists for services, not for humans"* — and that is **by design**, not a broken account.

## 2. The accounts that cannot log in, by category

| Category | Examples | Why they cannot log in | Shell field |
| -------- | -------- | ---------------------- | ----------- |
| **system / service users** | `www-data`, `syslog`, `_apt`, `redis`, `postgres`, `docker`(?) | created with `--system --shell /usr/sbin/nologin` | `/usr/sbin/nologin` |
| **daemon aliases** | `daemon`, `bin`, `sync`, `games` | historical, `nologin` or `/bin/false` | `/usr/sbin/nologin` |
| **locked human account** | `usermod -L alice` | password starts with `!` in `/etc/shadow` | normal shell, but hash locked |
| **expired account** | `chage -E 2025-01-01 alice` | account expiry date in the past | normal shell |
| **expired *password*** | `chage -M 90 alice` + old password | PAM forces a change, and over SSH without a TTY it just fails | normal shell |
| **`root` (direct)** | — | `PermitRootLogin no` / `prohibit-password` | `/bin/bash` |
| **`nobody`** | — | `nologin`, used for `setuid`-dropped processes | `/usr/sbin/nologin` |
| **`sshd` separated** | `sshd` user | privilege separation sandbox | `/usr/sbin/nologin` |
| **users listed on the console** | `/etc/nologin` present | `pam_nologin` refuses **everyone except root** | — |
| **without a password at all** | created with `useradd` and never `passwd` | hash field `!` or `*` | normal shell |

```bash
grep -E 'nologin|false' /etc/passwd | head
# daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
# bin:x:2:2:bin:/bin:/usr/sbin/nologin
# www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
# sshd:x:105:65534::/run/sshd:/usr/sbin/nologin
```

> [!info] `nologin` vs `/bin/false` vs a locked password
> - **`/usr/sbin/nologin`** — a real binary that prints *"This account is currently not available."* and exits 1. Friendly, standard, and it still allows `su -s /bin/bash user` **as root** when you need to run something as that identity.
> - **`/bin/false`** — silently exits 1, no message.
> - **`!` in `/etc/shadow`** — the account still has a *valid shell*; only the password is unusable. `sudo su - user` works, `ssh` does not. This is the difference between "locked" and "no shell".

## 3. Inspecting and fixing each gate

```bash
# 1. what does the account look like?
id alice                                 # uid, gid, groups → "no such user" if unknown
getent passwd alice                      # the /etc/passwd line (7 fields)
getent shadow alice                      # ⚠️ root only: the hash + aging fields
chage -l alice                           # last change, expiry, inactive, max/min days
sudo passwd -S alice                     # alice L 2026-11-27 99999 7 -1   → "L" = locked

# 2. which shell? (gate 5)
getent passwd alice | cut -d: -f7        # /usr/sbin/nologin  ← cannot log in, by design

# 3. give a service account a shell — deliberately, once
sudo usermod -s /usr/bin/bash www-data   # ⚠️ weakens the account; prefer `sudo -u www-data -s`
sudo usermod -s /usr/sbin/nologin www-data   # put it back

# 4. lock / unlock without touching the shell
sudo usermod -L alice                    # prepends "!" to the hash
sudo usermod -U alice                    # removes ONE "!" (a double "!!" stays locked)
sudo passwd -l alice; sudo passwd -u alice

# 5. force a password change at the next login
sudo chage -d 0 alice
```

> [!warning] "I locked it, so the fix is `passwd`"
> `passwd alice` on a **locked** account sets a new hash but leaves the `!` prefix, so the account stays locked. Run `usermod -U alice` (or `passwd -u`) *as well*. Conversely, `usermod -U` removes only a **single** `!` — an account locked twice (or created as `!!`) needs `passwd` to rewrite the hash.

> [!danger] `sshd` gates 1–2: the server, not the account
> ```bash
> sudo sshd -T | grep -E 'permitrootlogin|allowusers|allowgroups|denygroups|passwordauthentication'
> # permitrootlogin prohibit-password
> # passwordauthentication yes
> sudo grep -RIn -E 'AllowUsers|AllowGroups|DenyUsers|DenyGroups|PermitRootLogin' /etc/ssh/sshd_config /etc/ssh/sshd_config.d/
> sudo sshd -t && sudo systemctl reload ssh     # validate BEFORE reloading
> ```
> A `DenyUsers alice` in *any* included `sshd_config.d/*.conf` (cloud images ship one!) produces the same `Permission denied` as a wrong password. `sshd -T` prints the **effective** configuration after all includes — that is the only file worth believing.

## 4. The catalogue of real-world causes

| Symptom | Most likely cause | Check |
| ------- | ----------------- | ----- |
| `Permission denied (publickey)` | key not accepted / `AuthorizedKeysFile` / wrong home perms (`700` dir, `600` file) | `ssh -v`, `/var/log/auth.log` |
| `Permission denied (password)` | hash `!`/`!!`/`*`, or `PasswordAuthentication no` | `passwd -S`, `sshd -T` |
| logs in, then **immediately** disconnects | shell is `nologin`/`false`, or the shell is not in `/etc/shells` | `getent passwd u \| cut -d: -f7` |
| "Your account has expired" | `chage -E` date passed | `chage -l` |
| "You are required to change your password immediately" | `chage -d 0` / `-M` reached | `chage -l` |
| `Account locked due to N failed logins` | `pam_tally2` / `pam_faillock` | `faillock --user alice` |
| refused **for every user at boot** | `/etc/nologin` exists (maintenance) | `ls -l /etc/nologin` |
| no login as root over SSH | `PermitRootLogin no` | `sshd -T` |
| connection refused at all | `ssh` not running, firewall, wrong port | `systemctl status ssh`, `ss -tlnp \| grep :22` |

> [!example] The 60-second triage
> ```bash
> sudo -l -U alice                                    # can the account even sudo?
> sudo passwd -S alice                                # locked? no password? OK?
> sudo chage -l alice                                 # expired?
> getent passwd alice | awk -F: '{print $7}'          # shell?
> sudo sshd -T | grep -Ei 'permitroot|allow|deny|passwordauth'   # server policy?
> sudo tail -n 30 /var/log/auth.log                   # what did sshd actually say?
> ```
> Read the log **last but always**: `sshd` writes the exact reason (`invalid user`, `Failed password`, `User alice not allowed because not listed in AllowUsers`, `This account is currently not available`). Guessing without the log is how a five-minute ticket becomes an afternoon.

> [!info] Service accounts are supposed to have no shell
> `www-data`, `postgres`, `redis`, `docker` … exist so a daemon can run **as a low-privilege identity**, not so a human can log in. If you need to run a command as them, do not give them a shell — use `sudo -u www-data -- command`, or `sudo -u postgres psql`. That is the pattern [[24 - Users and Groups in Linux]] formalises.

> [!success] Recap
> Login = six gates. The account **shell** (`nologin`) is a design decision, not a bug; the password **hash prefix** (`!`) is a lock; **`chage`** is the calendar; **`sshd -T`** is the real server policy; and **`/var/log/auth.log`** is the only witness that tells you which gate closed.

---

**Prev:** [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]] · **Index:** [[00 - Index]] · **Next:** [[10 - SSHTunnel and Sanctioned Software]]

#linux/access/login

