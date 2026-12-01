---
title: wget - Downloading Files
chapter: 21
section: Getting Software
tags:
  - linux
  - wget
  - download
  - http
created: 2026-11-27
---

> [!abstract] Chapter 21 — Getting Software
> `wget` downloads **files from URLs** with resumption, retries, recursion and no dependency on anything but libc (it is even on minimal images, unlike `curl`). It is the tool that fetched the Go tarball and the Docker GPG key, and the tool you leave running on a 3 % packet-loss link because of `-c` and `-t 0`. This chapter covers the flags worth knowing, `--spider` as a link checker, a mirror of a whole site, and the proxy route from chapter 10.

# 21 — `wget`

## 1. The shape

```text
wget [options] URL...
```

```bash
wget https://go.dev/dl/go1.23.4.linux-amd64.tar.gz
# --2026-11-27 13:10:02--  https://go.dev/dl/go1.23.4.linux-amd64.tar.gz
# Length: 68178442 (65M) [application/octet-stream]
# Saving to: 'go1.23.4.linux-amd64.tar.gz'
#
# go1.23.4.linux-amd64.tar.gz   100%[============================>]  65.02M  9.87MB/s   in 7.1s
#
# 2026-11-27 13:10:09 (9.87 MB/s) - 'go1.23.4.linux-amd64.tar.gz' saved [68178442/68178442]
```

| Flag | Meaning | Why you care |
| ---- | ------- | ------------ |
| `-O file` | save **as** this name (or `-O -` → stdout) | names that come from a redirect |
| `-c` | **continue** a partial download | the flag that saves a 3 GB download |
| `-P dir` | save **into** a directory | `-P /opt/src` |
| `-q` / `-nv` | quiet / less verbose | cron and scripts |
| `-t N` / `-t 0` | tries (`0` = forever) | unreliable links |
| `-T N` / `--timeout=N` | network timeout in seconds | anything behind a slow link |
| `-4` / `-6` | force IPv4 / IPv6 | a broken IPv6 route |
| `--no-check-certificate` | skip TLS verification | ⚠️ last resort only |
| `--spider` | check the URL exists, do not download | link checks, monitors |
| `-i file` | read URLs from a file | batch |
| `-r -l N -np` | recursive, depth, no parent | site mirroring |
| `-m` | mirror (`-r -N -l inf --no-remove-listing`) | backups of a static site |
| `-N` | timestamping: only newer | incremental syncs |
| `--limit-rate=500k` | cap the bandwidth | do not saturate the office |
| `--user=` / `--password=` | HTTP basic auth | ⚠️ visible in `ps` — use `.netrc` |
| `--header='…'` | add a header (e.g. a token) | APIs |
| `--post-data=` | POST instead of GET | simple form posts |
| `--progress=bar:force` | force a progress bar | when output is redirected |

> [!tip] The 4-flag combination for "download a big file on a bad link"
> ```bash
> wget -c -t 0 -T 30 --limit-rate=2m -P /opt/downloads \
>      https://example.com/big.iso
> ```
> `-c` resumes, `-t 0` retries forever, `-T 30` gives up on a dead socket instead of hanging, `--limit-rate` keeps the link usable for everything else. Ctrl-C and re-run the **same** command to resume.

## 2. Verify what you downloaded

A download that "finished" is not a file you can trust, and not even a file that is intact.

```bash
wget -q https://example.com/app.tar.gz
wget -q https://example.com/app.tar.gz.sha256
sha256sum -c app.tar.gz.sha256        # app.tar.gz: OK
sha256sum app.tar.gz | cut -d' ' -f1  # compare with the published value
file app.tar.gz                       # gzip compressed data / tar archive … — or HTML!
tar -tzf app.tar.gz > /dev/null && echo "archive is valid"
```

> [!warning] The HTML-that-looks-like-a-download
> A 404 page, a login redirect or a captive portal will happily save as `app.tar.gz` — `wget` "succeeded", the file is 2 KB of HTML. `file`, the size in the last line of `wget`'s output, and the checksum are the three checks. `tar -tzf` failing with *"not in gzip format"* is the usual symptom.
> Since TLS URLs are also the norm in the source material's machine setup (Go, Docker key), the pattern is always: **download → checksum → `file` → extract** (`tar -C /usr/local -xzf …`, chapter 20).

## 3. `wget` vs `curl`

| | **`wget`** | **`curl`** |
| --- | --- | --- |
| Installed on a minimal image | often ✅ | often ❌ |
| Default action | saves to a file | writes to **stdout** |
| Recursive / mirror | ✅ `-m`, `-r` | ❌ |
| Resume a download | ✅ `-c` | ✅ `-C -` |
| Retry forever | ✅ `-t 0` | `--retry` (no infinite) |
| HTTP methods, headers, JSON body | ⚠️ basic | ✅ first-class |
| Send to another tool | `-O -` | native (stdout) |
| Speed | same | same |

```bash
# the same job, both ways
wget -O app.json https://api.example.com/apps/42
curl -sS -o app.json https://api.example.com/apps/42

# the checksum of the Docker installer script, then run it (chapter 10/23)
curl -fsSL https://get.docker.com -o get-docker.sh
sh ./get-docker.sh --dry-run          # read it before you run it
```

> [!danger] `wget … | sh` and `curl … | bash`
> Running whatever the server returns, as your user or root, is a remote-code-execution channel with no integrity check. The safer ritual: **download**, read it (`less get-docker.sh`), verify a checksum/signature if the project publishes one, then run. On a sanctioned/mirrored network (chapter 10) this matters even more, because the mirror is an extra party you did not choose.

## 4. `--spider` and mirrors

```bash
# is the URL alive? (HEAD only, no body)
wget --spider -S https://archive.ubuntu.com/ubuntu/ 2>&1 | head -5

# a tiny link checker
while read -r url; do
    wget -q --spider --timeout=5 "$url" && echo "OK   $url" || echo "DEAD $url"
done < urls.txt

# mirror a static documentation site (respect the site's robots.txt and terms!)
wget -m -np -nH --cut-dirs=2 --limit-rate=1m \
     https://docs.example.com/guide/ -P /srv/docs
```

| Mirror flag | Effect |
| ----------- | ------ |
| `-m` | mirror = `-r -N -l inf --no-remove-listing` |
| `-np` | no-parent: never climb above the start URL |
| `-nH` | no host directory (do not create `docs.example.com/`) |
| `--cut-dirs=2` | drop the first two path components |
| `-k` | convert links for local viewing |
| `-p` | download page requisites (images, CSS) |

> [!info] `wget` and the tunnel from chapter 10
> `wget` understands `http_proxy` / `https_proxy` **HTTP** proxies, not SOCKS:
> ```bash
> export https_proxy=http://127.0.0.1:3128
> wget -q -O go.tgz https://go.dev/dl/go1.23.4.linux-amd64.tar.gz
> # or inline, without touching the environment
> wget -e use_proxy=yes -e https_proxy=127.0.0.1:3128 -O go.tgz https://go.dev/dl/go1.23.4.linux-amd64.tar.gz
> ```
> For a SOCKS-only setup, forward an HTTP proxy port with `ssh -L` (chapter 10, §3) and give `wget` that.

> [!success] Recap
> `wget URL` to save, `-O` to name, `-c -t 0 -T` for bad links, `-P` for a place, `--spider` to check, `-m -np -nH` to mirror, `--limit-rate` to be polite. Then **verify** (`file`, size, `sha256sum -c`) before extracting — and never `| sh` a download you have not read.

---

**Prev:** [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]] · **Index:** [[00 - Index]] · **Next:** [[22 - dpkg - The Low-level Package Manager]]

#linux/packages/wget

