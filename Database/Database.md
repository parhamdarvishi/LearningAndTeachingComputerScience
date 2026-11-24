





Database 

### Database Internal 

**:** :متن توضیح می‌دهد که قرار است در ادامه به چه موضوعاتی پرداخته شود **ساختار کتاب** . **:** ● بررسی اجزای سیستم و مسئولیت‌های آن‌ها **DBMS معماری** . **:** ● در مقابل دیسک )RAM( تفاوت پایگاه‌های داده مبتنی بر حافظه **نوع ذخیره‌سازی** .)Column-oriented( و ستونی  )Row-oriented( تفاوت ذخیره‌سازی سطری **:طرح‌بندی داده‌ها** ● **:** .۴ :متن به دسته‌بندی‌های سنتی سیستم‌ها اشاره می‌کند **طبقه‌بندی‌های رایج** .)مثل ثبت سفارش( برای تراکنش‌های سریع و پرتعداد **:OLTP** ● . **:OLAP** ● برای تحلیل‌های پیچیده و گزارش‌گیری‌های سنگین . **:HTAP** ● ل را دارند **ا** سیستم‌های ترکیبی که هر دو کارکرد ب 

## Architecture of DBMS 



**)از ورودی تا طرح اجرا( مرحله پردازش و بهینه‌سازی .۱** 

ابتدا کوئری را دریافت کرده، آن را تجزیه **:)پردازشگر( Query Processor** ● در همین .می‌کند تا بفهمد چه می‌گوید، و سپس اعتبار آن را می‌سنجد )Parse( انجام می‌شود تا مشخص شود آیا )Access Control( مرحله بررسی‌های امنیتی .کاربر اجازه اجرای این دستور را دارد یا خیر ابتدا .دیتابیس است »مغز متفکر« این بخش **:)بهینه‌ساز( Query Optimizer** ● سپس بر اساس .بخش‌های بیهوده یا غیرممکن کوئری را حذف می‌کند و محل قرارگیری داده‌ها  )مثل تعداد رکوردها در ایندکس‌ها( آماره‌های سیستم هدف .را می‌سازد **)Execution Plan( »طرح اجرا«** )،کدام سرور داده را دارد( این بخش، پیدا کردن سریع‌ترین و کم‌هزینه‌ترین راه برای رسیدن به نتیجه .است 

**)Execution Engine( مرحله اجرا .۲** 

تهیه‌شده توسط بهینه‌ساز را دریافتVطرِح **:)موتور اجرا( Execution Engine** ● روی( این موتور مسئول هماهنگی کارهای محلی .کرده و آن را اجرا می‌کند ارتباط با سایر سرورهای کالستر برای( و کارهای راه دور  )همین سرور .است )Replication/نوشتن داده یا همانندسازی/خواندن 

## Architecture of DBMS 



**)Storage Engine( مرحله ذخیره‌سازی .۳** 

فیزیکی داده‌هاست و شامل اجزای حیاتیVاین بخش قلب تپنده دیتابیس برای مدیریت :زیر است تضمین می‌کند که تراکنش‌ها **:)مدیریت تراکنش( Transaction Manager** ● یا خراب  »ناسازگار« اجرا شوند و دیتابیس در وضعیت )ACID^طبق اصولمثال( .قرار نگیرد ^از تداخل همزمان جلوگیری می‌کندمثال . **:)مدیریت قفل‌ها( Lock Manager** ● اگر دو نفر بخواهند همزمان یک رکورد را تغییر دهند، قفل‌ها تضمین می‌کنند .)یکپارچگی فیزیکی( که داده‌ها دچار تداخل نشوند کنترل« باعث می‌شود Lock Manager و Transaction Manager همکاری _:_ نکته ● .به درستی انجام شود )Concurrency Control( »همزمانی مسئول نحوه ذخیره و **:)روش‌های دسترسی( Access Methods** ● B-Tree استفاده از ساختار درختی<sup>^</sup> مثال( سازماندهی داده‌ها روی دیسک هستند .)LSM-Tree یا ساختار چون دسترسی به دیسک کند است، این **:)مدیریت بافر( Buffer Manager** ● نگه می‌دارد تا سرعت سیستم )RAM( بخش داده‌های پرکاربرد را در حافظه .ل برودب **ا** مثل قطع( در صورت بروز خرابی **:)مدیریت بازیابی( Recovery Manager** ● سیستم، پایگاه داده را به آخرین وضعیت )Log( »الگ«  برق ، با استفاده از  ) .سالم برمی‌گرداند 

### Memory- Versus Disk-Based DBMS 

**» « ۱ محل ذخیره‌سازی اصلی تفاوت در .** دیسک .نگه می‌دارد **RAM** دیتای اصلی را در **:)In-Memory DBMS( پایگاه داده مبتنی بر حافظه** ● جهت جلوگیری از دست رفتن داده‌ها )Logging( و ثبت وقایع  »بازیابی« در این سیستم‌ها فقط برای . استفاده می‌شود هستند **)SSD/HDD( دیسک** اکثر داده‌ها روی **:)Disk-Based DBMS( پایگاه داده مبتنی بر دیسک** ● برای سرعت بخشیدن به دسترسی‌ها یا )Caching( »بافر« به عنوان یک<sup>^</sup> صرفا )RAM( و حافظه . فضای ذخیره‌سازی موقت عمل می‌کند **)مزایا(  ؟ RAM چرا .۲** 

. ● چندین مرتبه سریع‌تر از دیسک است RAM دسترسی به **:سرعت :** ● مدیریت حافظه توسط سیستم‌عامل تا حد زیادی انتزاعی شده است **سادگی برنامه‌نویسی** .)اختصاص دادن و آزاد کردن حافظه ساده است( **:** ● مدیریت داده‌ها روی دیسک بسیار سخت‌تر است؛ چون برنامه‌نویس باید **پیچیدگی دیسک** » « تکه‌تکه‌شدنVمدیریتVخودش درگیرارجاعات، فرمت‌های سریال‌سازی، فضای آزاد و .داده‌ها شود )Fragmentation( 

### Memory- Versus Disk-Based DBMS 

**)محدودیت‌ها( نیستند؟ In-Memory چرا هنوز همه دیتابیس‌ها .۳** با قطع برق یا کرش کردن سیستم، اطالعاتش را از دست می‌دهد RAM **:)Volatility( ار بودنDفر** ● .)Durability عدم دوام یا( . RAM ● بسیار گران‌تر از دیسک است **:هزینه** ،برای جلوگیری از پاک شدن رم وجود دارد )UPS( راهکارهایی مثل باتری‌های پشتیبان **:نگهداری** ● . به همین دلیل دیسک‌ها هنوز به صرفه‌تر و اما هزینه‌بر هستند و نیاز به تخصص عملیاتی دارند . نگهداری‌شان آسان‌تر است 

**: ۴ NVM آینده و تکنولوژی نوظهور .** . **)NVM یا Non-Volatile Memory( ارDحافظه غیرفر** تکنولوژی . ● بین رم و دیسک باشدVاین تکنولوژی قرار است پل و قابلیت دسترسی  )اطالعات با قطع برق پاک نمی‌شوند( ل، پایداری **ا** سرعت بسیار ب **:ویژگی‌ها** ● .)مانند رم( در سطح بایت ● این تکنولوژی در حال کمرنگ کردن تفاوت‌های فعلی بین سرعت خواندن و نوشتن در سیستم‌های . امروزی است 

# Durability 

**In-Memory در سیستم‌های )Durability( تضمین پایداری .۱** با قطع برق پاک می‌شود، این سیستم‌ها از دو تکنیک اصلی برای حفظ امنیت داده‌ها استفاده RAM از آنجا که :می‌کنند 

روی دیسک نوشته می‌شود »الگ« شود، در یک فایل )Commit( هر عملیات قبل از اینکه نهایی **:)الگ( Log** ● .)Write-ahead log( .دیتابیس یک کپی پشتیبان از وضعیت خود را به صورت مرتب روی دیسک ذخیره می‌کند **:)بک‌آپ( Backup** ● **)نقطه‌بازیابی( Checkpointing فرآیند .۲** 

: این یکی از مفاهیم کلیدی برای سرعت بخشیدن به سیستم است که خیلی طول( ل آمدن سیستم، تمام الگ‌های حجیم را از اول تا آخر بخوانیم **ا** به جای اینکه هر بار هنگام ب ● به‌روز از وضعیتVیا همان بک‌آِپ **)Snapshot( »اسنپ‌شات«** ، سیستم به صورت دوره‌ای یک )می‌کشد . دیتابیس تهیه می‌کند 

. ● بعد از تهیه این اسنپ‌شات، الگ‌های قدیمی که تا آن لحظه اعمال شده‌اند، دور ریخته می‌شوند « ● بسیار کوتاه شود و سیستم )Recovery( »بازیابی این کار باعث می‌شود در صورت خرابی، زمان **:مزیت** .کند )Block( مجبور نباشد برای به‌روزرسانی بک‌آِپ، درخواست‌های کالینت‌ها را مسدود 

# Durability 

**» « ۳ فرق دارد؟Vبا کشVروی دیسکVبا یک دیتابیسبزرگ** ae OS oe **In-Memory چرا .** روی دیسک داشته باشید کهVاین یک نکته بسیار مهم استنویسنده هشدار می‌دهد که فکر نکنید اگر یک دیتابیس oe ! **تفاوت در ساختار داده** .است »In-Memory Database« جا داده است، همان )RAM( تمام داده‌هایش را در کش **:است** 

**:** ● دیتابیس‌های روی دیسک، داده‌ها را به شکلی ذخیره می‌کنند که برای **دیسکVمخصوِصVساختار** ve برای - Wide and Short Trees - درخت‌های بسیار پهن و کوتاه<sup>^</sup> مثال( بهینه شده است »خواندن از دیسک« .)کاهش تعداد دفعات مراجعه به دیسک به‌ویژه دسترسی( ، چون دسترسی به حافظهIn-Memory در دیتابیس‌های **:حافظهVمخصوِصVساختار** ve ● بسیار سریع است، می‌توان از ساختارهای داده‌ای استفاده کرد که روی دیسک )Random Access تصادفی یا .)ها Pointer مثل استفاده زیاد از( فاجعه‌بار عمل می‌کنند )Serialization( در دیتابیس‌های روی دیسک، شما باید مدام داده‌ها را سریال‌سازی **:)Overhead( سربار** ● کار )Pointer( با آدرس حافظه<sup>^</sup> { ، شما مستقیماIn-Memory قرار بگیرند، اما در )Page( »صفحه« کنید تا در . می‌کنید که بسیار سریع‌تر است 

**منطقی است؟ In-Memory چه زمانی .۴** 

زمانی معقول است که کل داده‌های شما در حافظه جا In-Memory نویسنده اشاره می‌کند که استفاده از دیتابیس چک شگاه ک ک ف ا دی ان ج ا کت ک ش ان شت ک دانشگاه ان د دانشج ک ثل ثالها د ش 

### Column- Versus Row-Oriented DBMS (Data Layout) 

وقتی می‌خواهیم داده‌ها را روی دیسک بنویسیم، آیا آن‌ها را سطر به سطر بنویسیم یا ستون به ستون؟ :سوال اصلی این است **:)Row-Oriented( ذخیره‌سازی سطری** ● .را پشت سر هم در دیسک می‌نویسد  »یک سطر« تمام داده‌های مربوط به **:نحوه کار** ● . **PostgreSQL** و **MySQL** دیتابیس‌های سنتی مثل **:نمونه‌ها** ● را بخوانید، دیسک یک‌جا به سراغ  »کاربر شماره۱۲۳« وقتی می‌خواهید مشخصات کامل<sup>^</sup> مثال .)تراکنشی( **OLTP** سیستم‌های **:مناسب برای** ● .آن سطر می‌رود و تمام داده‌هایش را می‌خواند **:)Column-Oriented( ذخیره‌سازی ستونی** ● … »و تاریخ‌های تولد« ، بعد تمام »نام‌ها« ابتدا تمام<sup>^</sup> یعنی مثال .را پشت سر هم می‌نویسد  »یک ستون« تمام داده‌های مربوط به **:نحوه کار** ● .)است **Vertica** که نسخه پیشرفته‌ترش همان( **C-Store** و **MonetDB :نمونه‌ها** ● شامل( را حساب کنید، الزم نیست کل سطرها  »میانگین سن تمام کاربران« اگر بخواهید<sup>^</sup> مثال .)تحلیلی( **OLAP** سیستم‌های **:مناسب برای** ● چون داده‌های این ستون کنار هم روی دیسک هستند، سرعت .را بخوانید  »سن« فقط کافی است ستون .را بخوانید  )… نام، آدرس، ایمیل و .ل می‌رودخواندن به شدت ب **ا** 



Column- Versus Row-Oriented DBMS (Data Layout) 

- **:را انتخاب کنید اگر )Row-oriented( مدل سطری** ● 



- اطالعات« :<sup>^</sup> مثال( می‌خواهید »رکورد کامل« داده‌ها را به صورت ● .)»را به من بده کامل کاربر شماره۵۰۰ 

- <sup>یا اسکن</sup> V )Point Queries( نوع عملیات شما، جستجوهای نقطه‌ای ● .است )Range Scans( بازه‌های کوچک 

- .یک رکورد نیاز دارید »تمام ستون‌های« در اکثر درخواست‌ها، به ● 

   - **:را انتخاب کنید اگر )Column-oriented( مدل ستونی** ● 

      - . » « ● استVعملیات شما شاملتعداد زیادی سطر اسکن 



<!-- Start of picture text -->
 :مثال^هستیدمثال(<br><!-- End of picture text -->

- :مثال^هستیدمثال( )Aggregations( »محاسبات تجمعی« بیشتر به دنبال ● .)»میانگین حقوق تمام کارمندان شرکت را حساب کن« 

   - فقط ستون<sup>^</sup> مثال( فقط با زیرمجموعه‌ای از ستون‌ها کار دارید ● 

   - حقوق و بخش را می‌خوانید و به ستون آدرس یا شماره تماس .)نیازی ندارید 

# Wide Column Stores VS Column Store 

Column-oriented databases should not be mixed up with wide column stores, such as BigTable or HBase, where data is represented as a multidimensional map, columns are grouped into column families )usually storing data of the same type(, and inside each column family, data is stored row-wise. This layout is best for storing data retrieved by a key or a sequence of keys. 



**چرا از دیتابیس استفاده می‌کنیم و نه فقط فایل‌های متنی؟ .۱** 

:هدف این کار سه چیز است .)Implementation-specific formats( آن فایل‌ها را خودشان تعیین می‌کنندVنویسنده می‌گوید دیتابیس‌ها هم از فایل استفاده می‌کنند، اما ساختار 

.)Overhead کاهش فضای پرت یا( اشغال کمترین فضای ممکن **:ذخیره‌سازیVبهینگی** ● .)کمترین مراجعه به دیسک( پیدا کردن رکورد مورد نظر با کمترین تعداد عملیات **:دسترسیVبهینگی** ● .بزرگ دوباره بازنویسی شودVفایلVداده‌ها بدون اینکه نیاز باشد کلVتغییر دادن **:به‌روزرسانیVبهینگی** ● 

**)Data vs. Index Files( »ایندکس« از »داده« جدا کردن .۲** 

:یکی از مهم‌ترین مفاهیم این بخش، تفکیک است 

.رکوردها و فیلدهاVمحل اصلی نگهداری **:)Data Files( فایل‌های داده** ● کوچک‌تر از فایل‌های اصلی هستند و به دیتابیس کمک می‌کنند تا بدون اینکه کل جدول را از اول تا .را دارند  »فهرست«  »یا نقشه« نقش **:)Index Files( فایل‌های ایندکس** ● .رکورد مورد نظر برودV، مستقیمابه سراغ آدرس<sup>^</sup> )Full Table Scan( آخر بگردد 

**)Page( »صفحه« مفهوم .۳** 

سیستم‌عامل و سخت‌افزار دیسک، داده‌ها .دیسک است »بالک« برابر با اندازه یک یا چند<sup>^</sup> اندازه صفحه معموال .دسته‌بندی می‌کنند )صفحه( **Page** دیتابیس‌ها داده‌ها را در واحدهایی به نام .را به صورت بالک‌بالک می‌خوانند، بنابراین دیتابیس با این کار هماهنگی کاملی با سخت‌افزار ایجاد می‌کند تا سرعت به حداکثر برسد **)Tombstones مفهوم( چطور رکوردها را پاک می‌کنند؟ .۴** 

:)چون خیلی کند است( پاک نمی‌کنند »مستقیم و فیزیکی«  امروزه اکثر سیستم‌های ذخیره‌سازی، داده‌ها را .این بخش بسیار جالب و فنی است 

این عالمت را .»این رکورد حذف شده است« کنار آن می‌گذارد که )Marker( وقتی رکوردی را حذف می‌کنید، دیتابیس فقط یک عالمت **:)سنگ مزار( Tombstones** ● .می‌نامند **Tombstone** این فرآیند تمام رکوردها را چک می‌کند، رکوردهای سالم را به یک .در زمان‌های خلوت سیستم، یک فرآیند خودکار شروع به کار می‌کند **:)زباله‌روبی( Garbage Collection** ● .دارند یا قدیمی شده‌اند را برای همیشه از دیسک پاک می‌کند تا فضا آزاد شود )Tombstone( »سنگ مزار« جای جدید منتقل می‌کند و رکوردهایی که 



موضوعی یاVکتابدار کتاب‌ها را دقیقاکتاب‌ها هیچ نظم .به همان ترتیبی که از ناشر می‌رسند، در اولین قفسه‌ای که خالی است می‌چیند<sup>^</sup> **:تصور کنید** ● .الفبایی ندارند .کتابدار وقتش را برای پیدا کردن جای دقیق تلف نمی‌کند !خیلی سریع است **:مزیت** ● .را پیدا کنید، باید کل قفسه‌ها را یکی‌یکی بگردید  »داستان دو شهر« اگر بخواهید کتاب **:مشکل** ● داستان دو« :جداگانه در ورودی کتابخانه داشته باشید که روی آن نوشته شده باشد **)Index( فهرست** برای اینکه این سیستم کار کند، باید یک **:راه‌حل** ● .پس ایندکس نقش نقشه را دارد .»، ردیف۵شهر۳قفسه >- 

**)»کدگذاری« روش( Hash-Organized .۲** 

»باکت« می‌داند که کتاب باید در کدام<sup>^</sup> کتابدار نام نویسنده را به یک عدد تبدیل می‌کند و بر اساس آن عدد، دقیقا<sup>^</sup> مثال .یک فرمول ریاضی دارید **:تصور کنید** ● .قرار بگیرد )یا قفسه خاص ( بدون نیاز به جستجوVبرای پیدا کردن یک کتاب( خاص فوق‌العاده سریع است؛ چون با محاسبه یک فرمول، می‌فهمید مستقیم به کدام قفسه بروید **:مزیت** ● .)در کل کتابخانه چون کتاب‌های تاریخی بر اساس فرمول، ممکن است در همه جای !را پیدا کنید، این روش افتضاِح است  »همه کتاب‌های تاریخی« اگر بخواهید **:مشکل** ● .کتابخانه پخش شده باشند 

**)»کتابخانه مرتب« روش( Index-Organized Tables / IOT .۳** 

هستند و همVکتاب‌ها مستقیما »فهرست« قفسه‌ها هم اینجاست که خود .)الفبایی<sup>^</sup> مثال( در قفسه‌ها چیده شده‌اند »نام نویسنده« بر اساس<sup>^</sup> **:تصور کنید** ● .» نگهداری کتابVمحل« اما در اینجا، وقتی در .رفتن به قفسه اصلی .،خواندن فهرست۲ .در روش‌های قبلی، باید دو بار به دیسک سر می‌زدید۱ : **:)Disk Seek کاهش( مزیت** ● .حذف می‌شود »رفتن به قفسه دیگر« یک مرحله . **کتاب همان‌جا استVخود** ،فهرست جلو می‌روید و به نام نویسنده می‌رسید است را پیدا کنید، کافیست از ابتدای D و A چون داده‌ها مرتب چیده شده‌اند، اگر بخواهید کتاب‌هایی که نام نویسنده‌شان بین **:Range Scan مزیت برای** ● .جلو بروید D قفسه‌ها شروع کنید و تا 

#### Index مفهوم 

.عمل می‌کند **فهرست کتاب** در دیتابیس مثل Index :اگر بخواهی یک صفحه خاص را پیدا کنی )کند( باید کل کتاب را بخوانی → index بدون ● )سریع( مستقیم به صفحه مربوط می‌رسی → index با ● .کمک می‌کند رکوردها سریع‌تر پیدا شوند Index :در دیتابیس هم همین است **Index .2 چگونه کار می‌کند؟** :یک ساختار جداگانه روی دیسک است که Index )email یا id^را نگه می‌داردمثال( **)key( کلید** ● اشاره می‌کند **محل رکورد در داده اصلی** و به ● :یعنی key → pointer → data record 

#### Index مفهوم 

**چیست؟ Primary Index .3** 

.ساخته می‌شود **Primary Key** یعنی ایندکسی که روی Primary index :ویژگی‌ها 

)unique( وجود دارد **یک بار** هر مقدار فقط ● ● یا کلید اصلی جدول است id روی<sup>^</sup> معموال اغلب مهم‌ترین مسیر دسترسی به داده است ● **چیست؟ Secondary Index .4** .primary دیگری غیر از index یعنی هر Secondary index :مثال 

email روی index ● username روی index ● city روی index ● :ویژگی مهم 

**تکراری باشد** ممکن است ● )چند نفر در یک شهر زندگی کنند<sup>^</sup> مثال( 

Index مفهوم **چیست؟ Clustered Index .6** .می‌گوییم clustered index به آن : **مرتب شده باشند index بر اساس ترتیب** اگر داده‌ها روی دیسک :ویژگی‌ها 

داده‌ها فیزیکی مرتب هستند ● می‌توان داشت **clustered index یک** فقط ● ها range query دسترسی سریع‌تر برای ● 

**چیست؟ Non-Clustered Index .7** non-clustered index:جدا باشد index ولی **مرتب نباشند** اگر داده‌ها :ویژگی‌ها 

داده‌ها جای تصادفی دارند ● جداست index ● را بخوانیم، بعد برویم سراغ داده index باید اول ● 

### Storage Engine 

**جمع می‌شوند یا نه؟ RAM آیا داده‌ها قبل از نوشتن روی دیسک در :)بافرینگ( Buffering )1** 

**:چون دیسک کند است، پس بهتر است** 

**چند تغییر را جمع کنیم** ● **یک‌جا بنویسیم** ● 

**)قابل تغییر بودن( Mutability )2 )مرتب بودن داده‌ها( Ordering )3** 



<!-- Start of picture text -->
format (e.g,, rows structure markers, or hierarchy)<br>& columns)<br>Storage Stored in relational Stored in data lakes, NoSQL databases,<br>databases, spreadsheets _ cloud storage, and NoSQL_| XML, and JSON files<br>databases<br>Ease of Easy to enter, search, Needs to be cleaned first, | Requires specialized<br>Processing and analyze using and may require advanced | parsers or lightweight<br>traditional tools tools (Al, ML, NLP) for processing<br>analysis<br>Data Types Numbers, dates, strings | Text, images, audio, video, | Emails with headers,<br>emails, social media posts | XML, JSON, CSY, with<br>iregular structure<br>Volume Generally smaller and Typically large volumes Medium to large;<br>more manageable and continuously growing | moderate complexity<br>Examples CRM records, sales data, | Emails, videos, customer | XML documents, JSON<br>and financial reports reviews, and social media | APIs, system logs<br>content<br>Insight Depth Limited to available Rich in insights but requires | Offers structured insight<br>fields and formats advanced processing with some customization<br><!-- End of picture text -->

Type of Data 



<!-- Start of picture text -->
* Tabular data + Unstructured .<br>structure data + Stores data as + For time- * Uses flexible, * Main memory<br>nodes, edges, stamped data JSON-like storage for<br>« Uses SQL + Flexible schema properties documents speed<br>+ Ideal for « Optimized for<br>* ACID properties * Scalable for big complex insertion and * Supports + For real-time<br>data relationship retrieval dynamic analytics,<br>« Suitable for queries schemas caching<br>structured data, + Types: + Uses high-level + Suitable for loT<br>complex queries, document, key- query and monitoring * Suitable for + Examples:<br>transactions value, columnar, languages like content Redis, Apache<br>graph Cypher + Examples: management, Ignite<br>* Examples: + Examples: one e-commerce<br>MySQL, + Examples: Neodj, Amazon Prometheus<br>PostgreSQL, MongoDB, Neptune + Examples:<br>Oracle Database Cassandra, MongoDB,<br>Redis, Neo4j Couchbase<br><!-- End of picture text -->

Scaling Up Increase server capacity to improve performance. 



<!-- Start of picture text -->
re<br>=<br>Tem) (Ce) (CCC)<br><!-- End of picture text -->

Scaling Out Add additional servers to improve performance. 



<!-- Start of picture text -->
] (Cc<br><!-- End of picture text -->

# Schema & SchemaLess 

A **schema** in a database is a well-defined structure that dictates how data is organized. It describes: 

- **Tables/Collections** 

- **Columns/Fields** 

- **Data types** (integer, string, datetime, etc.) 

- **Relationships** (foreign keys, constraints) 

- **Indexes** 

Think of it as a **blueprint** of the database. 

# Schema & SchemaLess 

A **schema-less** database does not require a predefined structure. Data can have varying fields, and the structure is flexible. 

- Mostly found in **NoSQL databases** like **MongoDB, CouchDB, Cassandra, DynamoDB** . 

- Instead of tables, they use **collections** (for documents) or **key-value pairs** . 

- Each record/document can have different fields. 

## Schema in SQL Server 

A schema in SQL Server is a container that groups database objects such as tables, views, and procedures, helping organize and manage permissions. Schemas allow you to apply security at a higher level by granting or denying access to entire schemas. 



- Indexing **1. Access Types:** This refers to the type of access such as value-based search, range access, etc. 

- **2. Access Time:** It refers to the time needed to find a particular data element or set of 

- elements. 

- **3. Insertion Time:** It refers to the time taken to find the appropriate space and insert new 

- data. 

- **4. Deletion Time:** Time taken to find an item and delete it as well as update the index 

- structure. 

- **5. Space Overhead:** It refers to the additional space required by the index. 

- **Note:** Indexing should be applied based on the columns frequently used in ‘WHERE‘, ‘JOIN‘, and 

- <mark>_</mark> ‘ORDER BY‘ clauses. 

# System databases in SQL Server 

SQL Server has four main system databases: ‘master‘, ‘msdb‘, ‘model‘, and ‘tempdb‘. 

- master: Contains server-wide configuration, such as login information and system-level 

- ● metadata. 

- msdb: Stores information for scheduling jobs and backups. 

- model: Serves as a template for creating new databases. 

- tempdb: Used for temporary storage of objects, temporary tables, and session-related data. ○ Performanceconsiderations include using fast storage (SSD) and ensuring sufficient space, as heavy use of ‘tempdb‘ can cause bottlenecks. 



# SQL constraints 

- NOT NULL: Ensures that a column cannot have a ‘NULL‘ value. 

- UNIQUE: Ensures that all values in a column are different. 

- PRIMARY KEY: Uniquely identifies each record in a table and combines ‘NOT NULL‘ and ‘UNIQUE‘. 

- FOREIGN KEY: Ensures referential integrity by linking two tables. 

- CHECK: Ensures that all values in a column satisfy a specific condition. 

- DEFAULT: Sets a default value for a column when no value is specified. 

# Table-valued functions in T-SQL 

Table-valued functions return a table as their result and can be used like a regular table in ‘SELECT‘ statements. They are useful when you need to encapsulate a reusable query that returns multiple rows. 



CTE (Common Table Expression) in T-SQL 

A CTE is a temporary result set that you can reference within a ‘SELECT‘, ‘INSERT‘, ‘UPDATE‘, or ‘DELETE‘ statement. Unlike a subquery, a CTE can be self-referencing (recursive), making it useful for hierarchical queries. 



### ROW_NUMBER() 

‘ROW_NUMBER()‘ is a window function that assigns a unique row number to rows in a result set, starting from 1 for each partition or set. It is commonly used for pagination or when needing to return a specific subset of data from a large result set. 



What is the difference between a table and a view in SQL Server? 

A table is a physical storage of data in a database, whereas a view is a virtual table based on a SELECT query. Views do not store data themselves; they display data from underlying tables and can simplify complex queries or restrict access to specific data. 



# SQL Server Jobs Usecases: 

SQL Server Jobs are automated tasks, managed through SQL Server Agent, that can run at specified times or intervals. They can include tasks like backups, data imports/exports, or report generation. 



How do you optimize a table for faster querying in SQL Server? 

You can optimize a table by: 

- adding appropriate indexes, 

- partitioning large tables, 

- denormalizing data where necessary, 

- ensuring that queries are optimized to avoid table scans. 

What is a stored procedure, and how is it different from a view in SQL Server? A stored procedure is a compiled group of SQL statements that can accept input parameters, perform operations, and return results. Unlike views, stored procedures can include logic like loops, conditional statements, and error handling. 



What is a clustered index, and how does it differ from a non-clustered index? A clustered index determines the physical order of data in the table and is usually created on the primary key. A table can have only one clustered index. A non-clustered index, on the other hand, maintains a separate structure from the data and allows for multiple non-clustered indexes on a table. 



What is the difference between a stored procedure (SProc) and a function in T-SQL? 

Stored procedures (SProcs) can perform actions such as inserting, updating, or deleting data and can return multiple result sets. Functions, however, are used for computations and must return a value or a table. Functions cannot modify data (e.g., INSERT, UPDATE, DELETE) except for certain table-valued functions. 



How do you implement paging in T-SQL using the ‘OFFSET‘ and ‘FETCH‘ keywords? Paging allows you to return a subset of results by specifying the number of rows to skip (‘OFFSET‘) and the number of rows to return (‘FETCH‘). It is commonly used in applications to display data in chunks. 



# TRUNCATE and DELETE 

- Operation Type: TRUNCATE: Removes all rows from a table without logging individual row deletions, making it a DDL (Data Definition Language) operation. DELETE: Removes rows based on a condition or all rows if no condition is provided. It is a DML (Data Manipulation Language) operation. 

- Performance: TRUNCATE: Faster because it does not generate individual row deletion logs and resets the table’s identity seed. DELETE: Slower as it logs each deleted row and maintains transaction logs for rollback. 

- Conditions: TRUNCATE: Does not allow filtering; it always removes all rows from the table. DELETE: Allows filtering with a ‘WHERE‘ clause to remove specific rows. 

- Triggers: TRUNCATE: Does not activate ‘AFTER DELETE‘ triggers. DELETE: Activates ‘AFTER DELETE‘ triggers if defined. 

- Rollback: TRUNCATE: Can be rolled back if used within a transaction. DELETE: Always supports rollback as it is fully logged. 

- Usage Restrictions: TRUNCATE: Cannot be used on tables with foreign key constraints. 

DELETE: Can be used on tables with foreign keys but requires proper cascading or constrainthandling. 

