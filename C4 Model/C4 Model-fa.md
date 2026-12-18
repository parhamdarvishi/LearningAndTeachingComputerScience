---
title: C4 Model — متن اصلی
lang: fa
dir: rtl
tags:
  - c4-model
  - source
created: 2026-11-15
---

C4 Model

### C4 model چیست؟

- مجموعه‌ای از abstractionهای سلسله‌مراتبی (software systems، containers، components و code).

- مجموعه‌ای از diagramهای سلسله‌مراتبی (system context، containers، components و code).

- <u>Notation independent.</u>

- <u>Tooling independent.</u>

C4 model یک رویکرد «abstraction-first» برای diagramming software architecture است که بر abstractionهایی بنا شده که بازتاب نحوهٔ فکر کردن software architectها و developerها به software و نحوهٔ ساختن آن است. مجموعهٔ کوچک abstractionها و diagram typeها یادگیری و استفاده از C4 model را آسان می‌کند.

<!-- Start of picture text -->
متن تصویر: C4 model برای visualise کردن software architecture — c4model.com — Level 1 Context، Level 2 Containers، Level 3 Components، Level 4 Code — Zoom in
<!-- End of picture text -->

کاربرد و مزیت: **C4 model هست:** ● یادگیری آسان ● دوستانه برای developer ● رویکردی برای **software architecture diagramming**

diagramهای خوبِ software architecture: ● کمک به communication در داخل و خارج از تیم‌های development/product ● onboarding کارآمد نیروهای جدید ● architecture review/evaluation ● risk identification

Abstraction: یک <u>software system از یک یا چند container (applicationها و data storeها) تشکیل شده است</u>، که هر کدام شامل یک یا چند component است، و آن componentها به نوبهٔ خود با یک یا چند code element (classها، interfaceها، objectها، functionها و غیره) پیاده‌سازی می‌شوند.

## Container

Docker نیست! در C4 model، یک container نمایندهٔ یک application یا یک data store است. یک container چیزی است که باید در حال اجرا باشد تا کل software system کار کند.

## انواع Container

- **Server-side web application:** یک Java EE web application که روی Apache Tomcat اجرا می‌شود، یک application ASP.NET MVC روی Microsoft IIS، یک application Ruby on Rails روی WEBrick، یک application Node.js و غیره.

- **Client-side web application:** یک JavaScript application که در web browser و با Angular، Backbone.JS، jQuery و غیره اجرا می‌شود.

- **Client-side desktop application:** یک Windows desktop application نوشته‌شده با WPF، یک OS X desktop application نوشته‌شده با Objective-C، یک cross-platform desktop application نوشته‌شده با JavaFX و غیره.

- **Mobile app:** یک Apple iOS app، یک Android app، یک Microsoft Windows Phone app و غیره.

- **Server-side console application:** یک application standalone (مثلاً «public static void main»)، یک batch process و غیره.

- **Serverless function:** یک serverless function واحد (مثلاً Amazon Lambda، Azure Function و غیره).

- **Database:** یک schema یا database در یک relational database management system، document store، graph database و غیره — مثل MySQL، Microsoft SQL Server، Oracle Database، MongoDB، Riak، Cassandra، Neo4j و غیره.

- ● **Blob or content store:** یک blob store (مثلاً Amazon S3، Microsoft Azure Blob Storage و غیره) یا یک content delivery network (مثلاً Akamai، Amazon CloudFront و غیره).

- **File system:** یک file system کامل محلی یا بخشی از یک networked file system بزرگ‌تر (مثلاً SAN، NAS و غیره).

- **Shell script:** یک shell script واحد نوشته‌شده با Bash و غیره.

چرا Container؟ اصطلاحاتی مثل «process»، «application»، «app»، «server»، «deployable unit» و غیره هر کدام معنای ضمنی خاص خودشان را دارند، بنابراین نام «container» **به‌عنوان یک روش عمومی برای توصیف** چیزی انتخاب شد که componentها در آن زندگی می‌کنند. در حالی که بسیاری از تیم‌ها C4 model را همان‌طور که هست با موفقیت استفاده می‌کنند، اگر لازم بود **با خیال راحت اصطلاحات را تغییر دهید**.

## سؤال؟

**web applicationها؛ یک container یا دو تا؟**

دو container است.

**آیا یک Java JAR، C# assembly، DLL، module و غیره یک container است؟**

معمولاً نه. یک container یک runtime construct است، مثل یک application؛ در حالی که فایل‌های Java JAR، assemblyهای C#، DLLها، moduleها و غیره برای سازمان‌دهی code در داخل آن applicationها استفاده می‌شوند.

**آیا data storage serviceها باید به‌عنوان software system نمایش داده شوند یا container؟**

یک سؤال پرتکرار این است که آیا سرویس‌هایی مثل Amazon S3، Amazon RDS، Azure SQL Database و غیره باید به‌عنوان software system نمایش داده شوند یا container. بعد از همه، این‌ها سرویس‌های بیرونی‌اند که بیشتر ما مالکشان نیستیم و خودمان اجرایشان نمی‌کنیم. اگر در حال ساختن یک software system هستید که از Amazon S3 برای ذخیرهٔ data استفاده می‌کند، درست است که خودتان S3 را اجرا نمی‌کنید، ولی مالکیت و مسئولیت bucketهایی که استفاده می‌کنید با شماست. به همین دلیل با آن‌ها مثل container رفتار کنید، چون بخش جدایی‌ناپذیری از software architecture شما هستند، هرچند در جای دیگری hosted شده‌اند.

## Component

واژهٔ «component» اصطلاحی بسیار چندمعنا در صنعت توسعهٔ software است، اما در C4 model، یک component یک **گروه‌بندی از functionality مرتبط** است که پشت یک interface خوش‌تعریف کپسوله شده است. **اگر از زبانی مثل Java یا C# استفاده می‌کنید، ساده‌ترین راه فکر کردن به component این است که مجموعه‌ای از classهای پیاده‌سازی پشت یک interface است.**

**هشدار:** در C4 model، componentها _<u>نه</u>_ <u>واحدهای deploy جداگانه هستند. در عوض این container است</u> که واحد deploy است. به بیان دیگر، همهٔ componentهای داخل یک container در همان process space اجرا می‌شوند. جنبه‌هایی مثل نحوهٔ packaging componentها (مثلاً یک component در برابر چند component به ازای هر JAR file، DLL، shared library و غیره) یک دغدغهٔ orthogonal (نگرانی متعامد) است.

- **Component در برابر Code:** یک component راهی است برای یک پله بالا رفتن از abstraction از بلوک‌های ساختمانی سطح code که در زبان برنامه‌نویسی مورد استفاده‌تان دارید. ● **زبان‌های object-oriented (مثلاً Java، C#، C++ و غیره):** یک component از classها و interfaceها ساخته می‌شود.

- ● **زبان‌های procedural (مثلاً C):** یک component می‌تواند از تعدادی فایل C در یک directory مشخص ساخته شده باشد.

- ● **JavaScript:** یک component می‌تواند یک JavaScript module باشد که از تعدادی object و function ساخته شده است.

- ● **زبان‌های functional:** یک component می‌تواند یک module باشد (مفهومی که زبان‌هایی مثل F#، Haskell و غیره پشتیبانی می‌کنند)، که یک گروه‌بندی منطقی از functionها، typeها و غیره است.

## Code

در نهایت، componentها از یک یا چند code element ساخته شده‌اند که با بلوک‌های ساختمانی پایهٔ زبان برنامه‌نویسی مورد استفاده‌تان — classها، interfaceها، enumها، functionها، objectها و غیره — تشکیل می‌شوند.

# Diagramها ● System context diagram ● Container diagram ● Component diagram ● Code diagram

## System Diagram

جزئیات اینجا مهم نیست، چون این نمای zoom-out شدهٔ شما از تصویر بزرگ system landscape است.

**تمرکز باید روی افراد (actorها، نقش‌ها، personaها و غیره) و software systemها باشد**، نه technologyها، protocolها و سایر جزئیات سطح پایین. این نوع diagramی است که می‌توانید به افراد غیرفنی نشان دهید.

<!-- Start of picture text -->
متن تصویر: Personal Banking Customer — views account balances, makes payments — Single-Page Application — Mobile App — E-mail System — makes API calls to — sends e-mails — Mainframe Banking System — gets account data and makes payments — Internet Banking System [Container]
<!-- End of picture text -->

Container Diagram

## یادداشتی دربارهٔ Container Diagram

این diagram هیچ چیزی دربارهٔ clustering، load balancerها، replication، failover و غیره نمی‌گوید، چون احتمالاً در محیط‌های مختلف متفاوت است (مثلاً production، staging، development و غیره). این اطلاعات بهتر است از طریق یک یا چند deployment diagram ثبت شود.

<!-- Start of picture text -->
متن تصویر: makes API calls to — uses — reads from — sends e-mail — API Application — Database — E-mail system — Mainframe Banking System — Internet Banking System - API Application [Component]
<!-- End of picture text -->

Component Diagram

## یادداشتی دربارهٔ Component Diagram

نه، فقط زمانی component diagram بسازید که حس کنید ارزش افزوده دارند، و برای مستندسازی طولانی‌مدت تولید خودکار آن‌ها را در نظر بگیرید.

Code Diagram

---

**فهرست:** [[00 - Index]] · **بعدی:** [[01 - What is the C4 Model]]
