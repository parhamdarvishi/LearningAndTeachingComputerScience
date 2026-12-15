---
title: find - Searching and Acting on Files
chapter: 14
section: Reading Output
tags:
  - linux
  - find
  - search
  - xargs
created: 2026-11-27
---

> [!abstract] Chapter 14 — Reading Output
> `find` walks a directory tree and evaluates an **expression** per file. That single idea explains the whole tool: tests (`-name`, `-type`, `-size`, `-mtime`, `-perm`) are chained with `-a` (and, the default), `-o` (or) and `!` (not); actions (`-print`, `-ls`, `-delete`, `-exec`) fire on what matched. Learn the expression grammar once and "find files older than 7 days, bigger than 1M, that are not in `.git`, and delete them" becomes one readable line — with no `rm` in sight until you have printed the list.

# 14 — `find`

## 1. The grammar

```text
find <where> <expression>

find  .                       -name '*.log'   -mtime +7   -type f   -delete
      └ path(s)               └ test          └ test      └ test    └ action
```

| Concept | Default | Notes |
| ------- | ------- | ----- |
| chaining tests | **`-a`** (AND) | `-name '*.log' -mtime +7` = both must hold |
| OR | `-o` | needs parentheses: `\( -name '*.log' -o -name '*.tmp' \)` |
| NOT | `!` or `-not` | `! -path './.git/*'` |
| actions | `-print` | the implicit action if you give none |
| evaluation | short-circuit, **left to right** | an action returns true, so `-delete` stops the rest |

> [!warning] `find` is not `ls`
> `ls *.log` is expanded **by the shell in the current directory only**. `find` walks the tree, ignores shell globs (patterns are `find`'s own, and must be **quoted** so your shell does not expand them), and can search *by metadata* — which is what makes it a different tool, not a replacement.

## 2. The tests you will actually use

| Test | Meaning | Example |
| ---- | ------- | ------- |
| `-name 'pat'` | filename, case-sensitive, `*?[]` glob | `-name '*.go'` |
| `-iname 'pat'` | case-**in**sensitive | `-iname 'readme*'` |
| `-path 'pat'` | the whole path, `*` matches `/` | `-path '*/.git/*'` |
| `-regex 're'` | an **emacs** regex over the whole path | `-regex '.*\.\(go\|cs\)'` |
| `-type f` | regular file (`d` dir, `l` link, `s` socket, `p` fifo) | `-type l` |
| `-size +10M` | **bigger** than 10 MiB (`-10M` smaller, `10M` exact) | `-size +1G` |
| `-mtime -7` | modified in the **last** 7 days (`+7` = older) | `-mtime +30` |
| `-mmin -15` | modified in the last 15 **minutes** | incident triage |
| `-newer ref.txt` | modified **after** a reference file | incremental work |
| `-user u` / `-group g` | owned by | find leftovers after an offboarding |
| `-perm -u+x` | **at least** these bits | `-perm -4000` (setuid) |
| `-perm 644` | **exactly** these bits | audit |
| `-empty` | empty file or directory | cleanup |
| `-maxdepth N` / `-mindepth N` | limit the walk (**must come before** the tests) | `-maxdepth 1` = "like ls" |
| `-xdev` | do not cross filesystems | never walk into `/proc` or a mount |
| `-links +1` | more than one hard link | find duplicated inodes |

> [!tip] The size gotcha
> `-size` counts **512-byte blocks rounded up** unless you add a unit. `-size +10` means "more than 10×512 B"; `-size +10M` means what you think. And `+`/`-` apply to the *rounded* size, so `-size -1k` matches only nearly-empty files.

## 3. The actions: `-print`, `-ls`, `-exec`, `-delete`

| Action | What it does | Notes |
| ------ | ------------ | ----- |
| `-print` | print the path (default) | add `-print` explicitly when you use `-o` |
| `-print0` | print with a `NUL` separator | **required** for `xargs -0` with odd filenames |
| `-ls` | the `ls -dils` line for each hit | size, inode, mode, date — great for audits |
| `-exec cmd {} \;` | run `cmd` **once per file** | `{}` = the path; `;` must be escaped |
| `-exec cmd {} +` | run `cmd` with **many paths at once** | much faster; `{}` must be last |
| `-delete` | delete the matched entries | implies `-depth`; **test with `-print` first** |
| `-quit` | stop after the first match | `find . -name x -print -quit` |
| `-printf` | custom output (`%p %s %TY-%Tm-%Td\n`) | for reports and CSV |

```bash
find /var/log -name '*.gz' -ls                        # an audit listing
find . -type f -name '*.go' -exec wc -l {} + | tail -1   # one wc call for all files
find . -type f -name '*.tmp' -exec rm -v {} \;        # one rm per file (slow but explicit)
find . -type f -name '*.tmp' -print0 | xargs -0 rm -v # null-safe + batched
find . -type f -newer last-run.txt -printf '%TY-%Tm-%Td %p\n' | sort
```

> [!danger] `-exec rm {} \;` vs `-exec rm {} +`
> `{} +` passes **many** paths to one `rm` — fast, and correct with `--` in front. `{} \;` spawns one process per file — slower, but each call is independent, so you see exactly which file failed. In both cases put `--` before `{}` if paths could start with `-`, and *always* run the same expression with `-print` first.

> [!example] `-delete` is the most dangerous action — earn it
> ```bash
> # 1. look
> find /tmp -maxdepth 1 -type f -name '*.log' -mtime +7 -print
> # 2. count
> find /tmp -maxdepth 1 -type f -name '*.log' -mtime +7 -print | wc -l
> # 3. delete — same expression, `-print` swapped for `-delete`
> find /tmp -maxdepth 1 -type f -name '*.log' -mtime +7 -delete
> ```
> A forgotten `-name` turns step 3 into "delete every file older than 7 days". `-delete` also refuses to delete non-empty directories unless `-depth` is satisfied — that is a feature.

## 4. Practical searches

```bash
# code search, ignoring VCS and build output
find . -type f \( -name '*.cs' -o -name '*.csproj' \) \
       -not -path '*/bin/*' -not -path '*/obj/*' -not -path './.git/*' -print

# everything big on the disk (the first thing to run when df is full)
sudo find / -xdev -type f -size +200M -printf '%s\t%p\n' 2>/dev/null | sort -rn | head

# setuid/setgid binaries — a standard security audit
sudo find / -xdev -type f -perm -4000 -ls 2>/dev/null

# world-writable files (another audit; see chapter 25)
sudo find /var/www -type f -perm -o+w -ls 2>/dev/null

# modified in the last 15 minutes (what did the deploy touch?)
find /etc -type f -mmin -15 -ls

# empty directories (after a messy rm)
find . -type d -empty -print

# follow symlinks (careful: can leave the tree / loop)
find -L . -samefile /etc/passwd 2>/dev/null
```

> [!info] `find` vs `ls -R` vs `grep -r` vs `ripgrep` vs `locate`
> | Tool | Searches | Speed |
> | ---- | -------- | ----- |
> | `find` | **names + metadata** over a tree | walks the whole tree |
> | `ls -R` | names, for humans | walks the tree, no filtering |
> | `grep -r` | **contents** | walks + reads every file |
> | `rg` (ripgrep) | contents, VCS-aware | much faster, ignores `.gitignore` |
> | `locate` / `plocate` | names, from a pre-built **database** | instant, but stale until `updatedb` |
> Best combo: `locate` to guess, `find` to confirm, `rg` to read.

> [!warning] Three things that go wrong
> 1. **Unquoted patterns**: `find . -name *.log` lets the shell expand `*.log` in the *current* directory first → `find: paths must precede expression`. Always quote: `-name '*.log'`.
> 2. **`-maxdepth` after tests**: `find . -name x -maxdepth 1` warns and behaves oddly — options go **before** the tests.
> 3. **`find /` without `-xdev`**: walks `/proc`, `/sys` and every mount, producing permission errors and taking forever. `-xdev` plus `-prune` for what you do not want:
>    ```bash
>    find / -xdev \( -path /proc -o -path /sys \) -prune -o -type f -name '*.conf' -print
>    ```

> [!success] Recap
> `find <where> <expression>`; tests AND (`-a`) by default, OR with `-o`, invert with `!`, all quoted. `-maxdepth`/`-xdev` **before** tests, `-print0` + `xargs -0` for actions, `-exec {} +` when batching, and the `-print → wc -l → -delete` ritual before anything destructive.

---

**Prev:** [[13 - less, head and tail]] · **Index:** [[00 - Index]] · **Next:** [[15 - tr - Translating and Deleting Characters]]

#linux/text/find

