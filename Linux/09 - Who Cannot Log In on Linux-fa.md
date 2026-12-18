---
title: چه کسی روی Linux نمی‌تواند login کند
lang: fa
dir: rtl
chapter: 9
section: دسترسی و شبکهٔ پیرامونش
tags:
  - linux
  - ssh
  - passwd
  - security
  - users
created: 2026-11-27
---

> [!abstract] فصل ۰۹ — دسترسی و شبکهٔ پیرامونش
> «کاربر وجود دارد، `passwd` هم تنظیم شد، و باز login شکست می‌خورد.» دقیقاً **شش** دروازهٔ مستقل بین یک انسان و یک shell وجود دارد: hash گذرواژه (`/etc/shadow`)، *aging* و *expiry* حساب، فیلد shell (`/etc/passwd`)، فهرست‌های allow/deny سرور SSH (`sshd_config`)، لایهٔ شبکه (`AllowUsers`/firewall/`fail2ban`)، و پشتهٔ PAM. این فصل هر شش دروازه را به همان ترتیبی که login واقعاً از آن‌ها می‌گذرد طی می‌کند، با همان یک دستوری که هر دروازه را بررسی می‌کند.

# ۰۹ — حساب‌های سیستم، حساب‌های قفل، loginهای ردشده

## ۱. شش دروازه، به ترتیب login

```text
 [ you ] → sshd (port 22, firewall) → sshd_config policy → PAM stack → shadow hash
        → account aging / expiry → passwd shell field → your shell
```

| # | دروازه | فایل / مکانیزم | نشانه وقتی مسدود می‌کند |
| -: | ---- | ---------------- | ---------------------- |
| ۱ | شبکه | firewall، `PermitRootLogin`، `ListenAddress` | connection refused / timeout |
| ۲ | سیاست `sshd` | `AllowUsers`، `DenyUsers`، `AllowGroups`، `DenyGroups`، `Match` | `Permission denied (publickey)` |
| ۳ | hash گذرواژه | فیلد ۲ `/etc/shadow`: `!`، `!!`، `*`، `$y$…` | `Authentication failed` |
| ۴ | aging / expiry | فیلدهای ۳–۸ `/etc/shadow` (`chage -l`) | login **موفق می‌شود سپس بسته می‌شود**، یا «account expired» |
| ۵ | shell به‌صورت `nologin` | فیلد ۷ `/etc/passwd` | «This account is currently not available.» |
| ۶ | PAM | `/etc/pam.d/sshd` (`pam_nologin`، `pam_access`، `pam_time`) | پیام‌های عجیب و خاص سیاست |

> [!quote] قاعده‌ای که ۹۰٪ این تیکت‌ها را حل می‌کند
> **فیلد shell** کاربر تعیین می‌کند آیا PAM اصلاً اجازهٔ ورود می‌دهد. هر چیزی که به `nologin` (یا `/bin/false`) ختم شود یعنی *«این هویت برای سرویس‌ها وجود دارد، نه برای انسان‌ها»* — و این **عمدی** است، نه یک حساب خراب.

## ۲. حساب‌هایی که نمی‌توانند login کنند، به تفکیک دسته

| دسته | مثال‌ها | چرا نمی‌توانند login کنند | فیلد shell |
| -------- | -------- | ---------------------- | ----------- |
| **کاربران سیستم / سرویس** | `www-data`، `syslog`، `_apt`، `redis`، `postgres`، `docker`(?) | با `--system --shell /usr/sbin/nologin` ساخته شده‌اند | `/usr/sbin/nologin` |
| **aliasهای daemon** | `daemon`، `bin`، `sync`، `games` | تاریخی، `nologin` یا `/bin/false` | `/usr/sbin/nologin` |
| **حساب انسانی قفل‌شده** | `usermod -L alice` | گذرواژه در `/etc/shadow` با `!` شروع می‌شود | shell عادی، ولی hash قفل است |
| **حساب منقضی‌شده** | `chage -E 2025-01-01 alice` | تاریخ expiry حساب در گذشته | shell عادی |
| **گذرواژهٔ منقضی** | `chage -M 90 alice` + گذرواژهٔ قدیمی | PAM تغییر را اجبار می‌کند، و از طریق SSH بدون TTY فقط شکست می‌خورد | shell عادی |
| **`root` (مستقیم)** | — | `PermitRootLogin no` / `prohibit-password` | `/bin/bash` |
| **`nobody`** | — | `nologin`، برای فرایندهای `setuid`-dropped | `/usr/sbin/nologin` |
| **`sshd` جدا‌شده** | کاربر `sshd` | sandbox جداسازی دسترسی | `/usr/sbin/nologin` |
| **کاربران فهرست‌شده روی کنسول** | `/etc/nologin` موجود است | `pam_nologin` **همه به‌جز root** را رد می‌کند | — |
| **بدون هیچ گذرواژه‌ای** | با `useradd` ساخته شده و هرگز `passwd` نشده | فیلد hash `!` یا `*` | shell عادی |

```bash
grep -E 'nologin|false' /etc/passwd | head
# daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
# bin:x:2:2:bin:/bin:/usr/sbin/nologin
# www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
# sshd:x:105:65534::/run/sshd:/usr/sbin/nologin
```

> [!info] `nologin` در برابر `/bin/false` در برابر گذرواژهٔ قفل
> - **`/usr/sbin/nologin`** — یک باینری واقعی که چاپ می‌کند *«This account is currently not available.»* و با 1 خارج می‌شود. دوستانه، استاندارد، و اجازه می‌دهد `su -s /bin/bash user` **به‌عنوان root** وقتی لازم است چیزی را با آن هویت اجرا کنید.
> - **`/bin/false`** — بی‌صدا با 1 خارج می‌شود، بدون پیام.
> - **`!` در `/etc/shadow`** — حساب هنوز یک *shell معتبر* دارد؛ فقط گذرواژه بی‌استفاده است. `sudo su - user` کار می‌کند، `ssh` نه. این تفاوت بین «قفل‌شده» و «بدون shell» است.

## ۳. بررسی و تعمیر هر دروازه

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

> [!warning] «قفلش کردم، پس راه‌حل `passwd` است»
> `passwd alice` روی یک حساب **قفل‌شده** یک hash جدید می‌گذارد ولی پیشوند `!` را رها می‌کند، پس حساب قفل می‌ماند. `usermod -U alice` (یا `passwd -u`) را *هم* اجرا کنید. برعکس، `usermod -U` فقط یک `!` **تک** را برمی‌دارد — حسابی که دو بار قفل شده (یا با `!!` ساخته شده) به `passwd` نیاز دارد تا hash را بازنویسی کند.

> [!danger] دروازه‌های ۱–۲ `sshd`: سرور، نه حساب
> ```bash
> sudo sshd -T | grep -E 'permitrootlogin|allowusers|allowgroups|denygroups|passwordauthentication'
> # permitrootlogin prohibit-password
> # passwordauthentication yes
> sudo grep -RIn -E 'AllowUsers|AllowGroups|DenyUsers|DenyGroups|PermitRootLogin' /etc/ssh/sshd_config /etc/ssh/sshd_config.d/
> sudo sshd -t && sudo systemctl reload ssh     # validate BEFORE reloading
> ```
> یک `DenyUsers alice` در *هر* `sshd_config.d/*.conf` شامل‌شده (ایمیج‌های cloud یکی دارند!) همان `Permission denied` را می‌دهد که یک گذرواژهٔ اشتباه می‌دهد. `sshd -T` پیکربندی **مؤثر** را پس از همهٔ includeها چاپ می‌کند — تنها فایلی که ارزش باور دارد.

## ۴. فهرست علت‌های دنیای واقعی

| نشانه | محتمل‌ترین علت | بررسی |
| ------- | ----------------- | ----- |
| `Permission denied (publickey)` | کلید پذیرفته نشد / `AuthorizedKeysFile` / مجوزهای home اشتباه (پوشه `700`، فایل `600`) | `ssh -v`، `/var/log/auth.log` |
| `Permission denied (password)` | hash `!`/`!!`/`*`، یا `PasswordAuthentication no` | `passwd -S`، `sshd -T` |
| login می‌شود، سپس **بلافاصله** قطع می‌شود | shell‌اش `nologin`/`false` است، یا shell در `/etc/shells` نیست | `getent passwd u \| cut -d: -f7` |
| «Your account has expired» | تاریخ `chage -E` گذشته | `chage -l` |
| «You are required to change your password immediately» | `chage -d 0` / `-M` رسیده | `chage -l` |
| `Account locked due to N failed logins` | `pam_tally2` / `pam_faillock` | `faillock --user alice` |
| برای **هر کاربری هنگام boot** رد می‌شود | `/etc/nologin` موجود است (نگهداری) | `ls -l /etc/nologin` |
| هیچ login root از طریق SSH | `PermitRootLogin no` | `sshd -T` |
| اصلاً connection refused | `ssh` در حال اجرا نیست، firewall، پورت اشتباه | `systemctl status ssh`، `ss -tlnp \| grep :22` |

> [!example] triage ۶۰ثانیه‌ای
> ```bash
> sudo -l -U alice                                    # can the account even sudo?
> sudo passwd -S alice                                # locked? no password? OK?
> sudo chage -l alice                                 # expired?
> getent passwd alice | awk -F: '{print $7}'          # shell?
> sudo sshd -T | grep -Ei 'permitroot|allow|deny|passwordauth'   # server policy?
> sudo tail -n 30 /var/log/auth.log                   # what did sshd actually say?
> ```
> log را **آخر بخوانید اما همیشه**: `sshd` دلیل دقیق را می‌نویسد (`invalid user`، `Failed password`، `User alice not allowed because not listed in AllowUsers`، `This account is currently not available`). حدس‌زدن بدون log همان‌جوری است که یک تیکت پنج‌دقیقه‌ای به یک بعدازظهر تبدیل می‌شود.

> [!info] حساب‌های سرویس عمداً نباید shell داشته باشند
> `www-data`، `postgres`، `redis`، `docker` … وجود دارند تا یک daemon **به‌عنوان یک هویت کم‌دسترسی** اجرا شود، نه تا یک انسان login کند. اگر باید دستوری را با آن‌ها اجرا کنید، به آن‌ها shell ندهید — از `sudo -u www-data -- command` یا `sudo -u postgres psql` استفاده کنید. این همان الگویی است که [[24 - Users and Groups in Linux]] رسمی‌اش می‌کند.

> [!success] مرور
> Login = شش دروازه. **shell** حساب (`nologin`) یک تصمیم طراحی است، نه باگ؛ **پیشوند hash** گذرواژه (`!`) یک قفل است؛ **`chage`** تقویم است؛ **`sshd -T`** سیاست واقعی سرور است؛ و **`/var/log/auth.log`** تنها شاهدی است که می‌گوید کدام دروازه بسته شد.

---

**قبلی:** [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - SSHTunnel and Sanctioned Software]]

#linux/access/login
