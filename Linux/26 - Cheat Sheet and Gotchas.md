---
title: Cheat Sheet and Gotchas
tags:
  - linux
  - cheatsheet
  - appendix
created: 2026-11-27
---

> [!abstract] Appendix — one page for the whole folder
> Every command from chapters 01–25, compressed into tables you can scan in a minute, followed by **the twelve traps** that the chapters keep referring back to. This note is not a chapter; it is the page you keep open while working.

# Cheat Sheet and Gotchas

## 1. Orientation

| Task | Command | Note |
| ---- | ------- | ---- |
| current hostname / FQDN | `hostname`, `hostname -f`, `hostnamectl` | fix `/etc/hosts` too — [[01 - Hostname and Static vs Dynamic IP]] |
| all IPs | `hostname -I`, `ip -br a` | `-i` is a `/etc/hosts` lookup |
| manual page | `man ls`, `man 5 passwd`, `man -k copy` | `/word` searches inside — [[02 - man and the Help System]] |
| quick examples | `tldr tar`, `cmd --help` | |
| watch a value | `watch -n1 -d 'df -h'`, `watch -g 'test -f done'` | quote the command — [[03 - watch and wc]] |
| count | `wc -l < f`, `… \| wc -l` | counts newlines — [[03 - watch and wc]] |
| memory / CPU | `free -h`, `awk '/MemTotal/' /proc/meminfo`, `lscpu`, `nproc` | watch `MemAvailable` — [[04 - proc - meminfo and cpuinfo]] |

## 2. Files

| Task | Command | Note |
| ---- | ------- | ---- |
| copy | `cp -a src dst`, `cp -t dir a b` | `-r` loses mode/owner/links — [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]] |
| move / rename | `mv -v a b`, `mv *.log dir/` | same inode on one fs — [[05 - cp, mv, rm - Moving Around Safely]] |
| delete | `rm -i`, `rm -I`, `rm -r dir` | `-f` beats `-i` — [[06 - rm, -i and -f - How Never to Delete by Accident]] |
| recoverable delete | `trash-put f`, `mv f ~/trash/` | |
| undeletable file | `chattr +i f`, `lsattr f` | ext4/xfs + root only |
| verify a copy | `diff -r a b`, `du -sb a b`, `find a -type f \| wc -l` | |
| big tree copy | `rsync -aHAX --info=progress2 src/ dst/` | dry run with `-n` first |
| package files | `dpkg -L pkg`, `dpkg -S /path` | [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]] |
| dependencies | `apt-cache depends pkg`, `apt-cache rdepends --installed pkg` | |
| tree | `tree -L 2 -d`, `pstree -p` | |

## 3. Streams

| Task | Syntax | Note |
| ---- | ------ | ---- |
| write / append | `cmd > f`, `cmd >> f` | `>` truncates **now** — [[11 - Input Output Streams and Redirection]] |
| errors | `cmd 2> err.log`, `cmd 2>&1`, `cmd &>` | order matters |
| discard | `cmd >/dev/null 2>&1` | |
| keep and show | `cmd 2>&1 \| tee -a log` | |
| write as root | `echo x \| sudo tee /etc/f` | |
| see what happened | `cp -v`, `rm -v`, `tar -v`, `ssh -v`, `bash -x` | `grep -v` ≠ verbose — [[12 - Verbose Mode - -v Everywhere, watch and pv]] |
| progress | `pv`, `rsync --info=progress2`, `dd status=progress` | |

## 4. Read and search

| Task | Command | Note |
| ---- | ------- | ---- |
| an incident log | `tail -n 200 -F app.log` | `-F`, not `-f` — [[13 - less, head and tail]] |
| follow + scroll back | `less +F app.log`, then `Ctrl-C`, `/word` | |
| first / last | `head -n 20`, `tail -n 20`, `tail -n +2` | |
| find by name/size/age | `find . -name '*.log' -size +10M -mtime +7` | quote patterns — [[14 - find - Searching and Acting on Files]] |
| find and act | `find … -print` → `-delete`, `-print0 \| xargs -0` | print first, then delete |
| change case | `tr 'a-z' 'A-Z'`, `tr '[:lower:]' '[:upper:]'` | stdin only — [[15 - tr - Translating and Deleting Characters]] |
| strip CR | `tr -d '\r'`, `sed -i 's/\r$//'`, `dos2unix f` | [[17 - dos2unix - CRLF, BOM and Line Endings]] |
| replace a word | `sed -i.bak 's/old/new/g' f` | anchor it — [[16 - sed - Stream Editing and Streams]] |
| a block of lines | `sed -n '/BEGIN/,/END/p' f` | |
| select lines | `grep -in -C2 'pat' f`, `grep -rl pat .` | exit 0/1/2 — [[18 - grep and Regular Expressions]] |
| code search | `rg -n pat --type cs` | |
| edit | `vim`, `:wq`, `:q!`, `:%s/a/b/gc`, `:earlier 10m` | [[19 - vi and vim]] |

## 5. Archive and download

| Task | Command | Note |
| ---- | ------- | ---- |
| compress one file | `gzip -k f`, `xz -9e -k f`, `zstd -19 -k f` | keeps original with `-k` — [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]] |
| archive a tree | `tar -czf x.tar.gz -C parent dir/` | |
| look inside | `tar -tzf x.tar.gz`, `unzip -l x.zip`, `7z l x.7z` | always before extracting |
| extract | `tar -xzf x.tar.gz -C dir/`, `unzip -d dir x.zip` | |
| Windows-friendly | `zip -r x.zip dir/` | |
| secret archive | `7z a -p -mhe=on x.7z f` | not `zip -e` |
| download | `wget -c -t0 -T30 -O f URL` | `-c` resumes — [[21 - wget - Downloading Files]] |
| verify | `sha256sum -c f.sha256`, `file f` | |

## 6. Packages

| Task | Command | Note |
| ---- | ------- | ---- |
| install a .deb | `apt install ./x.deb` (preferred) / `dpkg -i` | then `apt -f install` — [[22 - dpkg - The Low-level Package Manager]] |
| inspect | `dpkg -l`, `-s`, `-L`, `-S`, `-I`, `-c` | |
| fix | `dpkg --configure -a`, `apt -f install` | |
| refresh indexes | `apt update` | fills `/var/lib/apt/lists` (~209 MB) — [[23 - apt - Advanced Package Tool and Disk Hygiene]] |
| free space | `apt autoremove && apt autoclean && apt clean` | order matters |
| pin a version | `apt-mark hold pkg`, `apt-mark showhold` | |
| which version wins | `apt-cache policy pkg` | |
| sources | `/etc/apt/sources.list.d/*.sources` (deb822) | `Signed-By:` keyring |
| docker | `docker-ce` (official repo) / `docker.io` (distro) / EE | never two on one host |

## 7. Users and permissions

| Task | Command | Note |
| ---- | ------- | ---- |
| who am I | `id`, `groups`, `sudo -l` | [[24 - Users and Groups in Linux]] |
| create a user | `useradd -m -s /bin/bash -g devs -G sudo alice` + `passwd alice` | do not forget `-m` |
| add to a group | `usermod -aG docker alice`, `gpasswd -a alice devs` | **`-a`**, or the list is replaced |
| lock / expire | `usermod -L`, `usermod -e 1`, `passwd -S` | [[09 - Who Cannot Log In on Linux]] |
| delete | `userdel -r alice`, then `find / -xdev -uid N` | |
| permissions | `chmod 644`, `chmod 755`, `chmod -R g+rX` | [[25 - Linux Permissions - chmod, chown, stat and Special Bits]] |
| ownership | `chown -R user:group path` | clears setuid |
| inspect | `stat -c '%a %A %U:%G %n' f`, `lsattr f` | |
| defaults | `umask`, `umask -S` | `022` → 644 / 755 |
| special bits | `1777` sticky, `2775` setgid dir, `4755` setuid | |
| audits | `find / -xdev -perm -4000 -ls`, `find / -xdev -perm -o+w -ls` | |
| upload from Windows | WinSCP over SFTP, then `chown` / `chmod` / `dos2unix` | |

## 8. The twelve traps

| # | Trap | One-line defence |
| -: | ---- | ---------------- |
| 1 | `cp a b` silently overwrites `b` | `alias cp='cp -i'`, `cp -n` |
| 2 | `rm -f` beats `rm -i`; `-i` is useless inside a directory | `rm -I`, `trash-put`, `${VAR:?}` in scripts |
| 3 | `alias rm='rm -r -f'` | never; move to `~/trash` instead |
| 4 | `rm -rf $DIR/*` with an empty `$DIR` | `rm -rf -- "${DIR:?}"` |
| 5 | `cmd > f` truncates before the command reads `f` | temp file + `mv`, or `truncate -s 0 f` |
| 6 | `cmd 2>&1 > f` sends errors to the screen | `cmd > f 2>&1` |
| 7 | `grep -v` is *invert*, not verbose | `man grep` before adding a flag |
| 8 | `tail -f` goes blind after logrotate | `tail -F` |
| 9 | `cp -r` loses owner/mode and follows symlinks | `cp -a`; verify with `diff -r` + `stat` |
| 10 | `usermod -G` **replaces** the group list | `-aG`, then `id user` |
| 11 | CRLF / BOM from Windows breaks scripts | `dos2unix`, `.gitattributes` with `eol=lf` |
| 12 | `sudo` drops the environment (proxy, aliases, `$PATH`) | `sudo -E`, config files, `sudo tee` |

> [!danger] The three that end a day
> `mkdir /backup && rm -rf /backup/*` where `mkdir` failed (no `set -e`) — the same line with `$HOME/*` deletes a home directory. `chmod -R 777 /` and `chown -R me:me /` both break `sudo` and `ssh` beyond a simple reverse.
> **Print destructive paths first, and type them twice.**

> [!success] Where to go next
> - Deploy what you learned: [[Docker/11 - Docker on Linux]] installs from the same `apt` mechanics as [[23 - apt - Advanced Package Tool and Disk Hygiene]].
> - The kernel behind `/proc`, load and memory: [[OS/00 - Index]].
> - A service to run on the box you just secured: [[Golang/00 - Index]].

---

**Back to:** [[00 - Index]]

#linux/appendix/cheatsheet

