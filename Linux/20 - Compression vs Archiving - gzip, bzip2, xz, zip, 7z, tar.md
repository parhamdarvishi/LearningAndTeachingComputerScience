---
title: Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar
chapter: 20
section: Compression and Archiving
tags:
  - linux
  - tar
  - gzip
  - xz
  - zip
  - archive
created: 2026-11-27
---

> [!abstract] Chapter 20 — Compression and Archiving
> **Compression and archiving are two different jobs.** A compressor (`gzip`, `bzip2`, `xz`) takes **one stream** and makes it smaller; an archiver (`tar`, `zip`, `7z`) takes **many files** and packs them into one — optionally compressing that package. `tar` does **not** compress anything by itself: `tar -czf` = *archive, then pipe through gzip*. Mixing the two up is why people end up with `file.tar.gz` that is really just a gzipped file, and why `tar -zxf something.zip` fails.

# 20 — two different jobs

## 1. The two jobs, side by side

| | **Archiver** | **Compressor** |
| --- | --- | --- |
| Input | many files, directories, links, owners, modes | one byte stream |
| Output | one file that contains a **filesystem tree** | one smaller file, **no structure** |
| Keeps metadata | ✅ (tar, zip, 7z) | ❌ |
| Tools | `tar`, `zip`, `7z a`, `cpio` | `gzip`, `bzip2`, `xz`, `zstd`, `7z a x.7z` |
| Example | `tar -cf site.tar site/` | `gzip access.log` |

```text
  site/                       ┌───────────────────────────┐
   ├── index.html   tar  ───▶ │ site.tar                  │  ← many files → ONE file, no compression
   ├── style.css    gzip ───▶ │ site.tar.gz               │  ← …then that ONE file is compressed
   └── app.js       xz   ───▶ │ site.tar.xz               │
                              └───────────────────────────┘

  access.log        gzip ───▶ access.log.gz               ← compression only: one file in, one file out
```

> [!warning] The three confusions that cost hours
> 1. **`tar -czf x.tar.gz file.txt`** — works, but you are archiving *one* file: the result is a tarball, not "a gzipped text". If you only want compression, use `gzip file.txt`.
> 2. **`tar -xzf file.zip`** — `tar` cannot read zip. `tar: This does not look like a tar archive`. Use `unzip`.
> 3. **`gzip -d site.tar.xz`** — no. `gzip` reads gzip streams only; `.xz` needs `unxz`/`xz -d`. Match the tool to the **suffix**, and let `tar -xf` auto-detect where possible.

## 2. The compressors, measured

Real numbers from this chapter's test file — the log of `seq 1 200000` (1 288 895 bytes of very repetitive text), on Ubuntu 24.04:

```text
$ ls -l app.log app.log.gz app.log.bz2 app.log.xz | awk '{printf "%-12s %9s\n", $9, $5}'
app.log        1288895
app.log.bz2     255637
app.log.gz      428480
app.log.xz       47552
```

| Compression tool | Suffix | Size here | Ratio | Time | Memory | Best for |
| ---------------- | ------ | --------- | ----- | ---- | ------ | -------- |
| *(none)* | — | 1 288 895 | 1× | — | — | already-compressed data (`.jpg`, `.mp4`, `.zip`) |
| **`gzip`** | `.gz` | 428 480 | ~3× | fastest | tiny | logs, HTTP, `tar.gz`, "good enough, right now" |
| **`bzip2`** | `.bz2` | 255 637 | ~5× | slow | small | legacy; rarely the right answer today |
| **`xz`** | `.xz` | 47 552 | ~27× | slowest | ~100× the dict size | releases, `tar.xz`, "ship it once, download it 10⁶ times" |
| **`zstd`** | `.zst` | ~55–70 k | ~20× | ~as fast as gzip | configurable | modern default: `zstd -19`, `tar --zstd` |
| **`zip`** | `.zip` | similar to gzip | Windows/Explorer-friendly | needs the `zip` package | interop with Windows |
| **`7z`** | `.7z` | usually the smallest | LZMA2 | needs `p7zip-full` | "smallest possible", password + AES-256 |

```bash
xz -l app.log.xz
# Strms  Blocks   Compressed Uncompressed  Ratio  Check   Filename
#     1       1     46.4 KiB   1258.7 KiB  0.037  CRC64   app.log.xz

gzip -l app.log.gz
#          compressed        uncompressed  ratio uncompressed_name
#              428480             1288895  66.8% app.log
```

> [!info] Read those ratios with care
> The test file is *mathematically repetitive* (`1\n2\n3\n…`), so `xz`'s 27× is the best case, not the average. On mixed real-world text expect gzip ≈ 3–4×, xz ≈ 5–8×, and on already-compressed data (`.png`, `.zip`, `.gz`, `.mp4`) expect **≈ 1×** — the compressor will spend CPU and gain nothing. Never `gzip` a `.jpg`.
> The trade-off is the classic triangle: **size ↔ speed ↔ CPU/RAM**. `xz` wins size, `zstd` wins speed/size, `gzip` wins ubiquity.

> [!tip] `gzip` deletes the original — `-k` keeps it
> ```bash
> gzip access.log          # → access.log.gz, and access.log is GONE
> gzip -k access.log       # → keeps access.log too (the flag every tutorial forgets)
> gzip -d access.log.gz    # decompress; = gunzip
> gunzip -c x.gz > y       # decompress to a different name
> zcat x.gz | less         # read a .gz without unpacking it
> gzip -9 file             # max compression (default is -6), -1 is fastest
> ```
> Files are conventionally named `file.gz`, and the name + timestamp stored inside the stream is how `gunzip` restores the name.

## 3. `bzip2`, `xz`, `zstd` — the same idea, different trade-offs

```bash
bzip2 -k app.log            # .bz2   (rarely worth it today)
bunzip2 app.log.bz2
bzcat app.log.bz2 | head

xz -k app.log               # .xz    (the smallest)
xz -9e -k app.log           # extreme preset: slowest and best
unxz app.log.xz
xzcat app.log.xz | tail

zstd -19 -k app.log         # .zst   (modern: fast AND small)
unzstd app.log.zst
```

| Task | Command |
| ---- | ------- |
| compress, keep the original | `xz -k f`, `gzip -k f`, `zstd -k f` |
| decompress | `gunzip f.gz`, `bunzip2 f.bz2`, `unxz f.xz`, `unzstd f.zst` |
| read without unpacking | `zcat`, `bzcat`, `xzcat`, `zstdcat` |
| test integrity | `gzip -t f.gz`, `bzip2 -t f.bz2`, `xz -t f.xz` |
| list the ratio | `gzip -l`, `xz -l`, `zstd -l` |
| compress a **stream** | `… \| gzip > f.gz` (then there is no original to delete) |
| max / fast | `-9` / `-1` (gzip), `-9e` (xz), `-19` / `-1` (zstd) |

> [!warning] Never pipe a file into its own name
> `gzip < f > f.gz` is fine. `gzip < f > f` destroys `f` (chapter 11: the shell truncates first). And `gzip` on a **directory** fails with *"is a directory — ignored"* — that is the moment you need `tar`.

## 4. `zip` and `7z` — archives that also compress

`zip` is the one format every Windows machine opens out of the box, and it *is* an archiver + compressor in a single command.

```bash
sudo apt install zip unzip p7zip-full
zip -r site.zip site/                  # -r = recursive (without it: "zip error: Nothing to do")
unzip -l site.zip                      # list contents
unzip site.zip                         # extract here
unzip site.zip -d /tmp/site            # extract there
zip -e secure.zip secret.txt           # password (ZipCrypto — weak!)
zip -r -s 100m big.zip folder/         # split into 100 MB parts
zip -T site.zip                        # test the archive's CRC
```

```bash
7z a site.7z site/                     # create (a = add)
7z l site.7z                           # list
7z x site.7z                           # extract, keeping the paths (x)
7z e site.7z                           # extract "flat", ignoring folders (e)
7z a -p -mhe=on secure.7z secret.txt   # password + ENCRYPTED headers (AES-256)
```

| Feature | `zip` | `7z` | `tar.gz` |
| ------- | ----- | ---- | -------- |
| Windows Explorer opens it | ✅ | ❌ (needs 7-Zip) | ❌ |
| keeps Unix owner/mode/symlinks | ⚠️ partial | ✅ | ✅ |
| strong encryption | ❌ | ✅ AES-256 | ❌ (use `gpg`) |
| size | gzip-like | usually the smallest | gzip-like |
| streaming to `stdout` | ❌ | ⚠️ limited | ✅ |

> [!danger] `zip -e` is not real encryption
> Classic `zip -e` uses **ZipCrypto**, which is broken — a known-plaintext attack recovers it in minutes. If the archive crosses an untrusted network, use `7z a -p -mhe=on` (AES-256, and `-mhe=on` hides the *names* too) or encrypt the tarball with `gpg --symmetric` / `age`. Never put the password on the command line where `ps` and your shell history can see it.
> To a Windows colleague hand over a **`.zip`**; to a server hand over a **`.tar.gz`**.

## 5. `tar` — the archiver

`tar` = **T**ape **Ar**chive. It packs a tree into one stream and never compresses unless you ask it to.

```text
tar [operation][options] archive [files…]

tar -c   -z   -f  site.tar.gz   site/
    │    │    │   │              └ what to archive
    │    │    │   └ the archive name (must be right after -f)
    │    │    └ gzip the result
    │    └ ──── create
    └ operation
```

| Operation | Meaning |
| --------- | ------- |
| `-c` / `--create` | **c**reate a new archive |
| `-x` / `--extract` | e**x**tract |
| `-t` / `--list` | lis**t** contents (change nothing) |
| `-r` / `--append` | append files to a **plain** `.tar` |
| `-u` / `--update` | append only newer files |
| `-d` / `--diff` | compare archive vs filesystem |

| Compression option | Suffix | Note |
| ------------------ | ------ | ---- |
| *(none)* | `.tar` | fastest, and you can `-r`/`-u` into it |
| `-z` / `--gzip` | `.tar.gz`, `.tgz` | the universal default |
| `-j` / `--bzip2` | `.tar.bz2`, `.tbz2` | slower than gzip, better ratio |
| `-J` / `--xz` | `.tar.xz`, `.txz` | slowest, smallest (use for releases) |
| `--zstd` | `.tar.zst` | fastest modern option |
| `-a` / `--auto-compress` | from the **name** | `tar -caf x.tar.zst dir/` picks zstd by suffix |

| Useful option | Meaning |
| ------------- | ------- |
| `-v` | verbose: list every file (goes to **stderr**, chapter 12) |
| `-f file` | the archive file (always use it, and always **last in the flag group**) |
| `-C dir` | `chdir` before acting — `tar -xf a.tar -C /opt` |
| `-p` | preserve permissions when extracting (root default) |
| `--numeric-owner` | store/restore numeric uid/gid — for containers and cross-machine restores |
| `--exclude='*.log'` | skip patterns (use it **before** the file list) |
| `--exclude-from=file` | skip a list of patterns |
| `-T filelist` | take the file list from a file (or `-T -` from stdin) |
| `-X file` | exclude-list file |
| `--strip-components=N` | drop N leading path parts while extracting |
| `--overwrite` / `-k` | overwrite / **keep** existing files |
| `--totals` | print the size processed |
| `--checkpoint=.1000` | print a dot every 1000 records — a progress bar |
| `-P` | allow absolute paths (⚠️ only when you mean it) |

> [!example] The eight `tar` commands you will actually type
> ```bash
> tar -czf site-2026-11-27.tar.gz site/                 # 1. archive + gzip
> tar -tzf site-2026-11-27.tar.gz | head                # 2. list, before extracting!
> tar -tzf site-2026-11-27.tar.gz | wc -l               # 3. how many entries
> tar -xzf site-2026-11-27.tar.gz -C /var/www/          # 4. extract into a directory
> tar -xzf site.tar.gz --strip-components=1 -C /var/www # 5. extract WITHOUT the "site/" prefix
> tar -czf backup.tgz --exclude='node_modules' --exclude='*.log' src/   # 6. with exclusions
> tar -czf - src/ | ssh user@host 'cat > /srv/backup.tgz'               # 7. stream over SSH
> tar -cJf release.tar.xz --numeric-owner release/      # 8. smallest, container-safe
> ```

```text
$ tar -tzvf site.tar.gz
drwxr-xr-x parham/parham       0 2026-11-27 13:09 site/
-rw-r--r-- parham/parham    1024 2026-11-27 13:09 site/index.html
-rw-r--r-- parham/parham     512 2026-11-27 13:09 site/app.js
#  mode    owner/group   size date             name
```

> [!tip] `-f` must be last, and the others may merge
> `tar czf x.tgz dir/` (no dashes) is the old-style form and works on GNU **and** BSD tar. `tar -cfz x.tgz dir/` is a bug: `-f` greedily takes `z` as the *archive name*. Keep the habit `tar -czf <name> <what>` and you will never hit it.
> `tar -cvf` writes its file list to **stderr** (chapter 12), so `tar -cvf a.tar d/ > log` gives an empty log — use `2> log` or `2>&1`.

## 6. Extracting safely — `tar` is the classic zip-slip

> [!danger] `sudo tar -xzf something.tar.gz -C /` unpacks **whatever is inside**, as root
> A tarball can contain `../../etc/shadow`, absolute paths (`/etc/cron.d/x`), or a directory named `..`. GNU tar strips leading `/` and refuses `..` by default in modern versions — but not every tar does, and not for every path. The ritual:
> ```bash
> mkdir -p /tmp/unpack && cd /tmp/unpack
> tar -tzf /path/archive.tar.gz | head -30          # 1. LOOK at the paths
> tar -tzf /path/archive.tar.gz | grep -E '^/|\.\./'  # 2. any absolute or parent paths? STOP
> tar -xzf /path/archive.tar.gz                     # 3. extract inside /tmp/unpack
> sudo cp -a /tmp/unpack/release/. /opt/release/    # 4. copy only what you reviewed
> ```
> `tar -xzf` of an archive you downloaded from "a forum" is the same trust decision as running `curl … | bash` (chapter 21).

## 7. Choosing a format

| Situation | Format / command |
| --------- | ---------------- |
| a server backup, restored by a sysadmin | `tar -czf backup-$(date +%F).tar.gz -C /var/www site/` |
| a release artifact for thousands of downloads | `tar -cJf release.tar.xz` (size matters, downloaded rarely) |
| a file for a Windows user | `zip -r site.zip site/` (chapter 25, WinSCP) |
| an archive that needs a password | `7z a -p -mhe=on` |
| a log kept for 6 months | `gzip -9` (compression only, no tree) |
| a one-off copy to a USB stick with permissions intact | `tar -caf /media/usb/site.tgz site/` |
| a stream to another machine | `tar -czf - src/ \| ssh host 'cat > backup.tgz'` |
| something to `-r` (append) into later | plain `.tar` |

> [!success] Recap
> **Archive ≠ compress.** `tar` packs a tree (owner, mode, links) and only compresses with `-z/-j/-J/--zstd`; `gzip/bzip2/xz/zstd` compress **one stream**; `zip/7z` do both and speak Windows. Measured: gzip ≈ 3×, bzip2 ≈ 5×, xz ≈ 27× on the test log — at very different CPU/RAM costs. `tar -tzf` before `-xzf`, `-f` last, `--exclude` before the file list, `-k` on `gzip`, and never `zip -e` for real secrets.

---

**Prev:** [[19 - vi and vim]] · **Index:** [[00 - Index]] · **Next:** [[21 - wget - Downloading Files]]

#linux/archive/compression



