---
title: کاربردهای Docker
lang: fa
dir: rtl
chapter: 5
section: Scaling و کاربردها
tags:
  - docker
  - use-cases
  - workflow
created: 2026-11-15
---

> [!abstract] فصل ۰۵ — Scaling و کاربردها
> اسلاید منبع، دلایل پذیرش Docker را در یک «چرخ» جمع می‌کند: **ساده‌سازی code pipeline**، **configuration management**، **developer productivity**، **app isolation**، **server consolidation**، **debugging capabilities**، **multi-tenancy** و **rapid deployment**.

# ۰۵ — کاربردهای Docker

> [!quote] از منبع — چرخ دور «Docker Use Cases»
> Simplifying Code Pipeline · Configuration Management · Developer Productivity · App Isolation · Server Consolidation · Debugging Capabilities · Multi-tenancy · Rapid Deployment

## 🟪 هشت کاربرد

### ۱. ساده‌سازی code pipeline
Build → test → ship برای هر مرحله از **یک artifact** استفاده می‌کند. CI یک‌بار image را build می‌کند؛ هر مرحلهٔ بعدی دقیقاً همان digest را *pull* می‌کند به‌جای اینکه dependencyها را دوباره نصب کند.

```bash
docker build -t registry.local/shop-api:1.4.2 .
docker push registry.local/shop-api:1.4.2      # done once, by CI
```

### ۲. Configuration management
Configuration به داخل **image** (`ENV`، فایل‌ها) و **runtime** (فایل‌های env، secretها، volumeها) منتقل می‌شود. دیگر «کدام سرور کدام نسخهٔ `node` را نصب دارد؟» باقی نمی‌ماند.

```yaml
# compose.yaml — the configuration is versioned next to the code
services:
  api:
    image: shop-api:1.4.2
    environment:
      ASPNETCORE_ENVIRONMENT: Production
```

### ۳. Developer productivity
یک عضو تازهٔ تیم `docker compose up` را اجرا می‌کند و اپلیکیشن **به‌همراه** دیتابیس، cache و message brokerش را در همان روز اول می‌گیرد — بدون سند راه‌اندازی ۲۰ مرحله‌ای.

### ۴. App isolation
هر سرویس با dependencyهای خودش اجرا می‌شود. سرویس A روی .NET 8 و سرویس B روی .NET 9 روی یک ماشین کنار هم زندگی می‌کنند بدون اینکه به هم دست بزنند ([[01 - What is Docker]] — namespaces).

### ۵. Server consolidation
بسیاری از containerهای کوچک یک kernel از host را به اشتراک می‌گذارند به‌جای بسیاری از virtual machineها که هر کدام یک guest OS کامل حمل می‌کنند — چگالی بهتر به ازای هر ماشین ([[06 - Virtual Machines vs Containers]]).

### ۶. Debugging capabilities
image **دقیقاً همان environmentی است که باگ در آن رخ داده**. آن را با همان digest به‌صورت محلی بازتولید کنید، سپس بررسی‌اش کنید:

```bash
docker run --rm -it shop-api:1.4.2 sh
docker logs --tail 100 shop-api
docker exec -it shop-api sh
```

### ۷. Multi-tenancy
همان image یک‌بار **به ازای هر tenant** deploy می‌شود، با volumeها، network و محدودیت‌های جدا — مرز isolation از پلتفرم می‌آید، نه از کد.

### ۸. Rapid deployment
start/stop/replace در حد **milliseconds**؛ یک rollback یعنی «تگ قبلی را اجرا کن»:

```bash
docker run -d --name shop-api -p 8080:8080 shop-api:1.4.1   # rollback
```

> [!tip] کدام‌یک از این‌ها واقعاً مجانی به دست می‌آید؟
> موارد **۱، ۳، ۴، ۶، ۸** فقط از image + runtime می‌آیند. **۵** به یک host با kernel مشترک نیاز دارد، **۲** به نظم نیاز دارد (هیچ configای که با environment عوض می‌شود را پخته نکنید)، و **۷** به پلتفرمی نیاز دارد که بتواند محدودیت‌ها را اجرا کند (`cgroups`، [[01 - What is Docker]]).

> [!warning] anti-pattern کلاسیک
> پختن **secretها** و **config مخصوص environment** داخل image کاربردهای **۲** و **۷** را نابود می‌کند: یک image باید بدون rebuild از تست به production قابل ارتقا باشد.

> [!success] خلاصه
> Docker اول برای **ساده‌سازی pipeline** و دوم برای **چگالی و سرعت** پذیرفته می‌شود. هر چیزی روی این چرخ نتیجه‌ی همان سه خاصیت است: image تغییرناپذیر، process ایزوله، راه‌اندازی در حد millisecond.

---

**قبلی:** [[04 - Scale Up and Scale Out]] · **بعدی:** [[06 - Virtual Machines vs Containers]]

#docker/use-cases
