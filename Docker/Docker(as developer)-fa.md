---
title: Docker (به‌عنوان توسعه‌دهنده)
lang: fa
dir: rtl
tags:
  - docker
  - source
created: 2026-11-15
---

# Docker (به‌عنوان توسعه‌دهنده)

> [!note] دربارهٔ این فایل
> این فایل ترجمهٔ فارسی مطالب منبع اصلی (`Docker(as developer).md`) است. متن اصلی ترکیبی از انگلیسی و فارسی است (و بخشی از آن دوبار encode شده بود)؛ در این نسخه **هر جمله به فارسی روان ترجمه شده** و **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند**. بلوک‌های code و جدول‌ها همان‌طور که هستند آمده‌اند.

**Docker چیست؟** Docker یک پلتفرم باز برای **توسعه، توزیع و اجرای** اپلیکیشن‌ها است. Docker به شما اجازه می‌دهد اپلیکیشن‌هایتان را از زیرساخت جدا کنید تا بتوانید نرم‌افزار را سریع تحویل دهید.

داکر به صورت کلی روی دو قابلیت `namespace` و `cgroup` به وجود آمده است. بخش `namespace` به ما در مدیریت (isolation) کمک می‌کند، و بخش `cgroup` به ما در بحث منابع کمک می‌کند.

**Build Once, Run Anywhere**

# Container چیست؟

یک واحد on-demand که ممکن است برای deploy کردن یک اپلیکیشن یا environment مشخص توسعه داده شود، **«Docker Container»** نامیده می‌شود. برای برآورده کردن کامل معیارها از دید یک operating system، می‌تواند یک Ubuntu container، CentOS container و غیره باشد.

به بیان دیگر، می‌خواهم راهی پیدا کنم که تضمین کنم وقتی اپلیکیشنم build شد، هر کسی بتواند از آن استفاده کند — فارغ از OSای که دارد، نسخهٔ dependencyای که دارد، یا حتی اینکه آن را دارد یا ندارد.

#### تاریخچه‌ی کوتاه Container Technology

<!-- Start of picture text -->
FreeBSD Jails Solaris Zones RedHat adds user Docker provides:<br>expand on bring the namespaces, simple user tools<br>Unix chroot to 2001 concept of 2006 limiting root access 2008 and images.<br>isolate files: snapshots in containers: containers go<br>So. oS. ~~<br>bid, a<br>} ——*—_7 —<br>2 rarjs Google M@redna F=R= lp<br>A solaris g Bredhat. 2. = 55. z<br>S- =<br>2000 Linux-W Server 2004 Google introduces 2008 IBM creates LXC 2013<br>ports kernal Process. providing user tools:<br>isolation, but 'Containers, merged for cgroups and<br>requires a as cgroups namespaces &<br><!-- End of picture text -->

<!-- Start of picture text -->
&<br><!-- End of picture text -->

<!-- Start of picture text -->
Scale Up — yp—r—“(<'é‘CN<br>= = = ooo<br><!-- End of picture text -->

Scale Out @+@+2+2

<!-- Start of picture text -->
Simplifying Code Pipeline<br>Configuration Management<br>aA Developer Productivity App Isolation<br>8 Docker<br>Use Cases<br>rane] = u<br>Gimp Server Consolidation Debugging Capabilities rT 3<br>=i) Multi-tenancy; DeploymentRapid >><br><!-- End of picture text -->

<!-- Start of picture text -->
App 1 App2<br>VM Appi<br>Bins/Libs Bins/Libs App2 Container<br>Hypervisor yntainer Engine<br>Host OS Host OS<br>Hardware Hardware<br>Virtual Machine Containers<br>Virtual Machine vs Containers<br><!-- End of picture text -->

<!-- Start of picture text -->
manages manages<br>Client<br>docker CLI<br>| en | le<br>Server<br>manages docker daemon manages<br>a<br>eoShe ee te<br><!-- End of picture text -->

Docker Components

|C:\Users\Asus>docker<br>|version|
|---|---|
|Client:||
|Cloud integration:|v1.0.35+desktop.13|
|Version:<br><br>|Zope|
|API<br>version:|1.45|
|Go version:|go1.21.9|
|Git<br>commit:|Ucf5afa|
|Built:|Tue Apr 30 11:48:43 2024|
|0S/Arch:<br>|windows/amd64|
|Context:|default|
|Server:<br>Docker Deskt<br>|op 4.30.0<br>(149282)|
|Engine:||
|Version:<br>|26.1.1<br><br><br>|
|API version:|1.45<br>(minimum version<br>1.24)|
|Go version:<br>|go1.21.9|
|Git commit:|ac2de55|
|Built:|Tue Apr 30 11:48:28 2024|
|0S/Arch:<br>|Linux/amd64|
|Experimental:<br>|false|
|containerd:||
|Version:|1.6.31|
|GitCommit:|â‚¬377cd56a71523140ca6ae87e30244719194a521|
|runc:||
|Version:<br>|i111)<br>|
|GitCommit:<br>docker-init:<br>Version:|v1.1.12-0-g51d5e94<br>0.19.0|

Create Image or container by REST Docker

<!-- Start of picture text -->
Dockerfile Docker Image<br>Bm,<br>Build Run *<br>=> a â€œ> F<br><!-- End of picture text -->

DockerFile چیست؟ &#9679; با استفاده از یک syntax یکتا، یک فایل config متنی به نام Dockerfile ساخته می‌شود. &#9679; این فایل دستورهای گام‌به‌گام را برای تمام کارهایی که باید انجام دهید تا یک Docker Image بسازید فراهم می‌کند. &#9679; این فایل توسط دستور docker build پردازش می‌شود و یک Docker Image می‌سازد که می‌تواند با دستور docker run اجرا شود یا به یک image repository منتقل شود.

<!-- Start of picture text -->
mer .microsoft.com/dotnet/sdk:8.0 AS build<br>/source<br>dotnet publish-o /app<br>mcr.microsoft.com/dotnet/aspnet:8.<br>/app<br>--from=build /app .<br>&<br>$APP_UID<br>["./aspnetapp"]<br><!-- End of picture text -->

<u>htps://ray.so/X01w8Ftt</u>


## DockerFile syntax

|Add|فایل‌ها و پوشه‌های محلی یا راه دور را اضافه می‌کند.|
|---|---|
|ARG|از متغیرهای زمان build استفاده می‌کند.|
|CMD|دستورهای پیش‌فرض را مشخص می‌کند.|
|COPY|فایل‌ها و پوشه‌ها را کپی می‌کند.|
|ENTRYPOINT|فایل اجرایی پیش‌فرض را مشخص می‌کند.|
|ENV|environment variableها را تنظیم می‌کند.|
|EXPOSE|مشخص می‌کند اپلیکیشن شما روی کدام portها گوش می‌دهد.|
|FROM|یک مرحلهٔ build جدید از یک image پایه می‌سازد.|
|HEALTHCH<br>ECK|سلامت یک container را هنگام startup بررسی می‌کند.|
|LABEL|metadata به یک image اضافه می‌کند.|

|MAINTAINER|نویسندهٔ یک image را مشخص می‌کند.|
|---|---|
|ONBUILD|instructionهایی برای زمانی که image در یک build استفاده می‌شود مشخص می‌کند.|
|BUILD|دستورهای build را اجرا می‌کند.|
|SHEL|shell پیش‌فرض یک image را تنظیم می‌کند.|
|STOPSIGNAL|signal مربوط به system call برای خروج container را مشخص می‌کند.|
|ENV|environment variableها را تنظیم می‌کند.|
|USER|user و group ID را تنظیم می‌کند.|
|VOLUME|volume mountها را می‌سازد.|
|WORKDIR|پوشهٔ کاری را تغییر می‌دهد.|

# چطور یک اپلیکیشن .NET را dockerize کنیم

- پروژهٔ .NET را بسازید

- &#9679; Docker Desktop را اجرا کنید &#9679; دستور را هر جایی که dockerfile وجود دارد اجرا کنید.

   - docker build -t my-image-name:tag .

- برای Docker Compose:

   - docker-compose up --build

# Docker Compose

**Docker Compose** یک **ابزار** است که برای **تعریف و اجرای اپلیکیشن‌های Docker چند-کانتینری** استفاده می‌شود.

Docker Compose به شما اجازه می‌دهد:

- تمام سرویس‌های اپلیکیشن شما (مثل **دیتابیس‌ها**، **APIها**، **frontendها** و غیره) را در یک **فایل YAML** واحد (`dockercompose.yml`) تعریف کنید

- این سرویس‌ها را با **یک دستور** شروع، متوقف و مدیریت کنید

- مطمئن شوید که سرویس‌ها می‌توانند از طریق یک **network مشترک** با هم **ارتباط** برقرار کنند

- سرویس‌ها را در زمان توسعه یا تست سریع **build**، **configure** و **scale** کنید

## Docker Compose

**۱. فایل docker-compose.yml**

یک فایل YAML که توصیف می‌کند:

- **Services**: containerهایی که اجرا می‌شوند (مثلاً api، db)

- **Volumes**: ذخیره‌سازی پایدار داده

- **Networks**: ارتباط بین سرویس‌ها

**Multi-stage Build:** یک قابلیت، از Docker 17.05 به بعد، که به کاهش اندازهٔ imageهای نهایی کمک می‌کند. مثلاً یک image پایهٔ بزرگ که SDK را دارد می‌تواند برای compile و publish استفاده شود و سپس یک image پایهٔ کوچک فقط runtime برای میزبانی اپلیکیشن به کار رود.

**Repository (repo):** مجموعه‌ای از Docker imageهای مرتبط، با برچسبی که نسخهٔ image را نشان می‌دهد. بعضی repoها چند variant از یک image خاص را دارند، مثل یک image شامل SDKها (سنگین‌تر)، یک image شامل فقط runtimeها (سبک‌تر) و غیره. آن variantها را می‌توان با tag علامت‌گذاری کرد. یک repo می‌تواند شامل variantهای پلتفرم باشد، مثل یک Linux image و یک Windows image.

**Registry:** سرویسی که دسترسی به repositoryها را فراهم می‌کند. registry پیش‌فرض برای بیشتر imageهای عمومی Docker Hub است (متعلق به Docker به‌عنوان یک سازمان). یک registry معمولاً از چند تیم repository دارد. شرکت‌ها اغلب registry خصوصی دارند تا imageهای ساخته‌شده توسط خودشان را ذخیره و مدیریت کنند. Azure Container Registry نمونهٔ دیگری است.

**Multi-arch image:** برای چند-architecture (یا چند-پلتفرم)، یک قابلیت Docker است که انتخاب image مناسب را بر اساس پلتفرمی که Docker روی آن اجرا می‌شود ساده می‌کند. مثلاً وقتی یک Dockerfile یک image پایه `FROM mcr.microsoft.com/dotnet/sdk:7.0` را از registry درخواست می‌کند، در واقع بسته به operating system و نسخه‌ای که Docker روی آن اجرا می‌شود، `7.0-nanoserver-ltsc2022`، `7.0-nanoserver-1809` یا `7.0-bullseye-slim` را می‌گیرد.

**Docker Hub:** یک registry عمومی برای آپلود imageها و کار با آن‌ها. Docker Hub میزبانی image، registryهای عمومی یا خصوصی، build triggerها و web hookها، و یکپارچگی با GitHub و Bitbucket را ارائه می‌دهد.

**Compose:** یک ابزار خط فرمان و یک فرمت فایل YAML با metadata برای تعریف و اجرای اپلیکیشن‌های چند-کانتینری. شما یک اپلیکیشن واحد را بر پایهٔ چند image با یک یا چند فایل `.yml` تعریف می‌کنید که می‌توانند مقادیر را بسته به environment override کنند. پس از اینکه تعریف‌ها را ساختید،

**Cluster:** مجموعه‌ای از Docker hostها که به‌شکلی ارائه می‌شوند که گویی یک Docker host مجازی واحد است، تا اپلیکیشن بتواند به چند نمونه از سرویس‌ها که روی چند host در کلاستر پخش شده‌اند scale شود. کلاسترهای Docker را می‌توان با Kubernetes، Azure Service Fabric، Docker Swarm و Mesosphere DC/OS ساخت.

**Orchestrator:** ابزاری که مدیریت کلاسترها و Docker hostها را ساده می‌کند. orchestratorها به شما اجازه می‌دهند imageها، containerها و hostها را از طریق یک command-line interface (CLI) یا یک UI گرافیکی مدیریت کنید. می‌توانید container networking، configurationها، load balancing، service discovery، high availability، config مربوط به Docker host و بیشتر را مدیریت کنید. یک orchestrator مسئول اجرا، توزیع، scale و healing بارها در مجموعه‌ای از nodeهاست. معمولاً محصولات orchestrator همان محصولاتی هستند که زیرساخت کلاستر را فراهم می‌کنند، مثل Kubernetes و Azure Service Fabric، و سایر عرضه‌ها در بازار.

<!-- Start of picture text -->
Basic taxonomy in Docker vost Docker<br>= Registry .<br>PCE cr On-premises<br>Registry a Docker Trusted (â€کnâ€™ private organizations)<br><= B Registry on-prem.<br>aa= A Registry DockerRegistry Hub<br>3 Stores many<br>=â€” Ya : static images DockerRegistry Trusted on-cloud<br>= | I mages Azure Container-<br>Static, persisted container image Registry<br>Z AWSRegistry Container (specificPublic Cloud vendors)<br>| App Google<br>g @ Container<br>Ee Container Registry<br>><br>ccc, â€کan anImage-instanceapp process (service/web)running Quay<br>Sf y Registry<br>Other Cloud<br><!-- End of picture text -->

<mark>_</mark> Dotnet history

Containerizing monolithic applications

- مدیریت state و داده در Docker applications: در بیشتر موارد، می‌توانید یک container را به‌شکل یک نمونه از یک process در نظر بگیرید. راه‌حل‌های زیر برای مدیریت داده در اپلیکیشن‌های Docker استفاده می‌شوند: از Docker host، به‌شکل Docker Volumes: â€¢ Volumes در ناحیه‌ای از filesystem مربوط به host ذخیره می‌شوند که توسط Docker مدیریت می‌شود. â€¢ Bind mounts می‌توانند به هر پوشه‌ای در filesystem مربوط به host نگاشت شوند، پس دسترسی نمی‌تواند از سمت process مربوط به Docker کنترل شود و می‌تواند ریسک امنیتی داشته باشد چون یک container می‌تواند به پوشه‌های حساس OS دسترسی پیدا کند. â€¢ tmpfs mounts مثل پوشه‌های مجازی هستند که فقط در حافظهٔ host وجود دارند و هرگز در filesystem نوشته نمی‌شوند. از ذخیره‌سازی راه دور: â€¢ Azure Storage، که ذخیره‌سازی geo-distributable ارائه می‌دهد و راه‌حل خوبی برای persistence بلندمدت containerهاست. â€¢ دیتابیس‌های relational راه دور مثل Azure SQL Database یا دیتابیس‌های NoSQL مثل Azure Cosmos

- <mark>_</mark> DB، یا سرویس‌های cache مثل Redis.

Docker روی linux

- پس از ورود به سرور:

   - Pwd (Print Working Directory)

   - df -h (Disk Free)

   - Whoami (Who am I)

- docker --version

   - نصب با docker.io

   - نصب با Docker Engine

- قبل از نصب:

   - sudo apt update

   - sudo apt install ca-certificates curl

   - sudo install -m 0755 -d /etc/apt/keyrings

   - بررسی اتصال شبکه (آیا این دستگاه می‌تواند به Docker Hub برسد؟)

      ```bash
      curl -I --connect-timeout 10 \
      "https://auth.docker.io/token?service=registry.docker.io"
      ```

      - مورد انتظار: `HTTP/2 401` (Unauthorized) — خبر خوب، درخواست به Docker Hub رسید؛ کد `401` فقط یعنی «tokenی در درخواست نیست».
      - `curl: (28) Connection timed out` / پاسخ خالی → DNS، proxy یا firewall مانع `auth.docker.io` / `registry.docker.io` است.

   - sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc

   - sudo chmod a+r /etc/apt/keyrings/docker.asc

- پس از نصب

sudo tee /etc/apt/sources.list.d/docker.sources <<EOF Types: deb URIs: https://download.docker.com/linux/ubuntu Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}") Components: stable Architectures: $(dpkg --print-architecture) Signed-By: /etc/apt/keyrings/docker.asc EOF

پس از دانلود:

- sudo apt update

- sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-composeplugin

پس از نصب:

- sudo systemctl status docker

- &#9679; sudo docker --version

- sudo docker run hello-world

<mark>_</mark>


- **Environment variables**، portها، وابستگی‌ها و غیره

### **چه زمانی باید از Docker Compose استفاده کنید؟**

- در **توسعهٔ محلی** اپلیکیشن‌های چندسرویسی

- هنگام نوشتن **integration test** برای اپلیکیشن‌هایی که از سرویس‌های واقعی استفاده می‌کنند

- برای **environmentهای demo** یا ساختارهای staging.

# Devpod و Devcontainer

DevPod ابزاری است برای ساخت environmentهای قابل بازتولید توسعه‌دهنده. هر environment توسعه‌دهنده در یک container جدا اجرا می‌شود و از طریق یک `devcontainer.json` مشخص می‌شود. providerهای DevPod می‌توانند این containerها را روی کامپیوتر محلی، هر ماشین راه دور قابل‌دسترس، یا در یک ابر عمومی یا خصوصی بسازند. همچنین می‌توان DevPod را گسترش داد و providerهای سفارشی خودتان را نوشت.

Docker terminology

# Image

یک بسته با تمام dependencyها و اطلاعات لازم برای ساختن یک container.

یک image شامل این‌هاست:

- تمام dependencyها (مثل frameworkها)

- &#9679; config مربوط به deployment

- &#9679; config مربوط به اجرا

معمولاً یک image از چند image پایه مشتق می‌شود که لایه‌های روی هم انباشته هستند تا filesystem مربوط به container را بسازند. یک image پس از ساخته‌شدن تغییرناپذیر (immutable) است.

**Container:** یک نمونه از یک Docker image. یک container نمایان‌گر اجرای یک اپلیکیشن، process یا سرویس واحد است. از محتویات یک Docker image، یک environment اجرا و یک مجموعهٔ استاندارد از instructionها تشکیل می‌شود. هنگام scale کردن یک سرویس، چند نمونه از یک container از همان image می‌سازید. یا یک batch job می‌تواند چند container از همان image بسازد و به هر نمونه پارامترهای متفاوتی بدهد.

https://learn.microsoft.com/en-us/dotnet/core/docker/build-container?tabs=windows&pivots=dotnet-8-0

**Volumes:** یک filesystem قابل نوشتن ارائه می‌دهند که container می‌تواند از آن استفاده کند. چون imageها read-only هستند اما بیشتر برنامه‌ها باید در filesystem بنویسند، volumeها یک لایهٔ writable روی image container اضافه می‌کنند تا برنامه‌ها به یک filesystem قابل نوشتن دسترسی داشته باشند.

**Tag:** یک نشان یا برچسب که می‌توانید روی imageها بگذارید تا imageهای متفاوت یا نسخه‌های متفاوت همان image (بسته به شمارهٔ نسخه یا environment هدف) قابل تشخیص باشند.


<!-- Start of picture text -->
docker push<br>docker tag S| docker pull<br>. docker run decker build .<br>conrainert Image Dockerfile<br>Docker Engine. COPYFROM<br>RUN<br>decker ps dacke Images CHO<br>Operating List of List of<br>System containers images<br><!-- End of picture text -->
