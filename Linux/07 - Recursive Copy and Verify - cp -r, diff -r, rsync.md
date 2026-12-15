---
title: Recursive Copy and Verify - cp -r, diff -r, rsync
chapter: 7
section: Files, Archives and the Tree
tags:
  - linux
  - cp
  - rsync
  - backup
created: 2026-11-27
---

> [!abstract] Chapter 07 — Files, Archives and the Tree
> Copying a **directory** is where `cp` starts to surprise people: `-r` alone is *not* a faithful copy (no timestamps, no owner, no links, no xattrs), the trailing slash changes *what* gets copied, and a 200 GB tree needs resumability that `cp` simply does not have. This chapter covers `cp -r` vs `cp -a`, `-t`, `-u`, `--reflink`, the trailing-slash rule, **verifying** with `diff -r`, and when to stop using `cp` and reach for `rsync` or `tar`.

# 07 — recursive copy, and how to know it worked

## 1. `cp -r` vs `cp -a` — not the same thing

```bash
cp -r project project-copy          # copies the tree…
cp -a project project-backup        # …and keeps it identical
```

| What is preserved | `cp -r` | `cp -a` (= `-dR --preserve=all`) |
| ----------------- | ------- | -------------------------------- |
| file contents | ✅ | ✅ |
| subdirectories | ✅ | ✅ |
| **mode / permissions** | ❌ new files get the **source mode masked by your `umask`** | ✅ exactly |
| **owner & group** | ❌ becomes *you* | ✅ (needs root for a foreign owner) |
| **timestamps** | ❌ "now" | ✅ mtime/atime |
| **symlinks** | ❌ **followed** — copied as real files | ✅ copied as links (`-d`) |
| **hard links** | ❌ duplicated as separate files | ✅ recreated (`--preserve=links`) |
| ACLs, xattrs, SELinux context | ❌ | ✅ (`--preserve=all`) |

> [!danger] `cp -r` follows symlinks — the two ways that hurts
> 1. **Size explosion**: a directory containing a symlink to `/` or to a huge tree copies *the whole target*, and `cp -r dirs/ backup/` can loop (`cp: cannot copy cyclic symbolic link`).
> 2. **Lost identity**: a copied web root whose owner is now **your** user silently becomes unreadable to `www-data` — the classic "the site worked before I moved it" bug ([[25 - Linux Permissions - chmod, chown, stat and Special Bits]]).
> Use `cp -a` (or `cp -rL` **only** when you really want links to become files), and `cp -rP` if you must stay recursive but keep links as links.

> [!example] Real difference, in four lines
> ```bash
> touch src.txt && chmod 640 src.txt
> mkdir -p d && cp src.txt d/
> cp -r d d-r && cp -a d d-a
> stat -c '%a %U %n' src.txt d/src.txt d-r/src.txt d-a/src.txt
> # 640 parham src.txt
> # 640 parham d/src.txt
> # 640 parham d-r/src.txt      ← same here only because umask is 022; a 755 file or a setgid dir differs
> ```
> The reliable test is on **timestamps** and **links**, not mode: `cp -r` stamps everything with *now* and turns a symlink into a copy; `cp -a` keeps both.

## 2. The trailing-slash rule

```text
cp -r project  backup/        →  backup/project/…          (copies the directory itself)
cp -r project/ backup/        →  backup/…                  (copies the *contents*)
cp -r project/. backup/       →  backup/…  + dotfiles      ✅
```

| You type | Result in `backup/` |
| -------- | ------------------- |
| `cp -r project backup/` | `backup/project/` |
| `cp -r project/. backup/` | the **contents** of `project`, including `.env`, `.git` |
| `cp -r project/* backup/` | the contents but **without dotfiles** ⚠️ |
| `cp -r project backup/sub` (does not exist) | `backup/sub/` *is* the copy of `project` (renamed!) |

> [!warning] The "renamed copy" trap
> `cp -r project dest` where `dest` does **not** exist creates `dest` as a copy of `project`. If you expected `dest/project`, you get `dest/`. Use `cp -rT project dest` to force "treat DEST as a *file* (the copy itself)" and fail loudly instead of guessing.

## 3. The flags that make `cp` usable for directories

| Flag | Why it matters for a tree |
| ---- | ------------------------- |
| `-a` | the only "faithful copy" flag |
| `-u` | copy **only what is newer** — a poor man's incremental backup |
| `-l` | hard-link files instead of duplicating → instant, space-free snapshots on the same disk |
| `--reflink=auto` | copy-on-write clone on btrfs/xfs — instant, space-free, independent afterwards |
| `-t DIR` | target directory first: `cp -a -t backup src1 src2` — safe inside `find -exec` |
| `-v` | list every file ([[12 - Verbose Mode - -v Everywhere, watch and pv]]) |
| `-x` / `--one-file-system` | do not wander into mounted disks |
| `--no-target-directory` (`-T`) | the "as this name" form |

> [!tip] `-l` and `--reflink=auto` are free snapshots — with a catch
> `cp -al current/ snapshots/2026-11-27/` makes a full-looking snapshot in milliseconds and uses almost no space. But it is **not** a backup: editing a file in place through the snapshot edits the *same inode*. Real copy-on-write snapshots need btrfs/xfs reflinks. Never point a hard-link "snapshot" at a process that edits files in place.

## 4. Verify the copy — `diff -r`, `stat`, checksums

A copy you did not verify is a hope, not a backup.

```bash
diff -r project project-copy            # nothing printed + exit 0  → identical content
diff -r project project-copy | head -20 # what differs, and where
```

| Check | Command | Catches |
| ----- | ------- | ------- |
| content | `diff -r a b` (exit **0** = same) | a truncated or skipped file |
| content + metadata summary | `diff -r --brief a b` | just the differing names |
| byte-exact | `diff -rq <(cd a && find . -type f -exec md5sum {} + \| sort) <(cd b && find . -type f -exec md5sum {} + \| sort)` | a file with the same size but different bytes |
| metadata | `stat -c '%n %a %U:%G %y' a/f b/f` | lost permissions/owner/timestamps (the `cp -r` failure) |
| total size | `du -sb a b` | a missing subtree |
| count | `find a -type f \| wc -l`, same for `b` | silently skipped files |

> [!example] A 30-second verification recipe
> ```bash
> diff -r src dst && echo "content OK"                  # 1. content
> du -sb src dst                                        # 2. same size (±block rounding)
> find src -type f | wc -l; find dst -type f | wc -l    # 3. same file count
> stat -c '%a %U:%G' src/x dst/x                        # 4. same mode/owner on a sample
> ```
> `diff -r` compares contents but **ignores** permissions and ownership — which is precisely why step 4 exists. That is the whole reason `cp -r` "works" and then the service fails to start.

> [!warning] `diff -r` will report timestamps you changed on purpose
> It compares *content*, so a `touch` alone does not show up; but if you edited files it prints unified diffs — pipe to `head` or `--brief` on big trees, and never run it on multi-GB binaries in a loop.

## 5. When `cp` is the wrong tool: `rsync` and `tar`

| Need | Tool | Why |
| ---- | ---- | --- |
| copy 200 GB and survive a dropped SSH connection | **`rsync`** | resumable, bandwidth-efficient, incremental |
| copy over SSH without mounting | `rsync -av -e ssh` | one command, no NFS needed |
| mirror a tree and delete what vanished | `rsync -a --delete` | `cp` has no concept of "remove the extra file" |
| a single point-in-time file for "copy to a USB stick" | `tar -C parent -czf tree.tgz tree` ([[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]]) | keeps owner, mode, links, and one file to verify |
| a snapshot of a running system | `rsync`/`btrfs snapshot`/LVM | `cp` on a live tree gives an inconsistent result |

```bash
# rsync is cp -a that can be interrupted and resumed
rsync -aHAX --info=progress2 src/ user@host:/srv/dst/
#    -a archive  -H hard links  -A ACLs  -X xattrs
#    --delete → make dst an exact mirror (⚠️ deletes! dry-run with -n first)

rsync -aHAX --delete --dry-run src/ dst/   # 1. look
rsync -aHAX --delete src/ dst/             # 2. commit
```

> [!danger] `rsync` and trailing slashes bite even harder than `cp`
> `rsync -a src dst/` creates `dst/src/…`; `rsync -a src/ dst/` fills `dst/` with the *contents*. And `--delete` deletes in the **destination** — point it at the wrong path with a `~` expansion and you have removed a home directory. Always `--dry-run` first; `--delete-delay` plus `--backup` gives you a second chance.

> [!success] Recap
> `cp -r` copies but does not preserve — **`cp -a` is the directory copy**. Mind the trailing slash and `-T`. Verify with `diff -r` + file count + `stat` on a sample. Past a few GB, over a network, or when you need "make it identical", switch to `rsync -aHAX` (dry run first) or a `tar` archive.

---

**Prev:** [[06 - rm, -i and -f - How Never to Delete by Accident]] · **Index:** [[00 - Index]] · **Next:** [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]]

#linux/files/recursive-copy

