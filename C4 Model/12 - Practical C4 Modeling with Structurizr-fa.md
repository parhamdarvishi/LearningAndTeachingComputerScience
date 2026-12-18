---
title: مدل‌سازی عملی C4 با Structurizr
lang: fa
dir: rtl
tags:
  - c4-model
  - structurizr
  - dsl
created: 2026-12-16
---

## ۱۲.۱ مقدمه

C4 model روشی برای توصیف software architecture در سطوح مختلف abstraction فراهم می‌کند. با این حال، ایجاد و نگهداری دستی چندین diagram می‌تواند دشوار شود، به‌ویژه وقتی همان افراد، software systemها، containerها و روابط در چند diagram ظاهر می‌شوند.

**Structurizr** ابزاری برای ساخت diagramهای software architecture بر پایهٔ C4 model است. به‌جای رسم مستقل هر diagram، یک بار architecture model را تعریف می‌کنیم و از آن model، viewهای مختلف می‌سازیم.

Structurizr یک زبان متنی به نام **Structurizr DSL (Domain-Specific Language)** ارائه می‌دهد. این زبان به ما اجازه می‌دهد عناصر architecture و روابطشان را در قالبی ساختاریافته و قابل نگهداری در version control توصیف کنیم.

وب‌سایت رسمی: [https://structurizr.com/](https://structurizr.com/)

## ۱۲.۲ چرا Structurizr؟

Structurizr مفید است چون architecture model را از نمایش بصری آن جدا می‌کند.

برای مثال، یک software system ممکن است شامل این‌ها باشد:

- افراد (People) که با آن تعامل دارند.
- سایر software systemها که با آن‌ها ارتباط برقرار می‌کند.
- containerهایی مثل web applicationها، APIها و databaseها.
- componentهای داخل آن containerها.
- روابط بین همهٔ این عناصر.

این عناصر و روابط را در یک model تعریف می‌کنیم. سپس viewهای مختلفی از آن model می‌سازیم.

این کار چند مزیت دارد:

1. **Consistency (یکپارچگی):** diagramهای مختلف از همان model زیربنایی تولید می‌شوند.
2. **Maintainability (قابلیت نگهداری):** به‌روزرسانی یک عنصر یا رابطه در model می‌تواند در چند view بازتاب پیدا کند.
3. **Version control:** فایل‌های DSL متنی هستند و می‌توانند در Git نگهداری شوند.
4. **Collaboration:** تغییرات architecture از طریق workflowهای معمول Git قابل review هستند.
5. **Automation:** diagramها می‌توانند تولید یا به قالب‌های دیگر export شوند.

Structurizr صرفاً یک ابزار رسم diagram نیست. ایدهٔ اصلی آن نگهداری یک architectural model یکپارچه و تولید viewها از آن است.

## ۱۲.۳ Structurizr و سایر ابزارهای Diagramming

ابزارهای مختلف اهداف مختلفی دارند.

| ابزار | هدف اصلی |
|---|---|
| Structurizr | مدل‌سازی software architecture با مفاهیم C4 و تولید چند view |
| draw.io | diagramming بصری عمومی |
| Mermaid | ساخت diagram از متن، به‌ویژه در مستندات Markdown |
| PlantUML | ساخت diagramهای UML و غیره از متن |
| Visual Paradigm | مدل‌سازی software systemها با UML و سایر notationهای مدل‌سازی |

Structurizr به‌ویژه زمانی مفید است که بخواهیم یک C4 architecture model یکپارچه را نگه داریم، نه این‌که diagramهای مستقل بسازیم.

این ابزارها لزوماً رقیب نیستند. برای مثال، Structurizr می‌تواند برای مدل‌سازی architecture با C4 استفاده شود، در حالی که PlantUML می‌تواند برای یک class diagram دقیق به کار رود.

## ۱۲.۴ شناخت Structurizr Workspace

یک Structurizr workspace، container اصلی برای یک architecture model و viewهای آن است.

یک workspace به‌طور کلی شامل دو بخش مهم است:

### Model

بخش `model` خودِ architecture را توصیف می‌کند.

این بخش شامل این‌هاست:
- افراد (People)
- software systemها
- containerها
- componentها
- روابط (Relationships)

### Views

بخش `views` تعریف می‌کند که model باید چگونه نمایش داده شود.

می‌تواند شامل این‌ها باشد:
- System Context viewها
- Container viewها
- Component viewها
- Dynamic viewها
- Deployment viewها
- سایر viewهای پشتیبانی‌شده

این تفکیک مهم است:

**Model معماری را توصیف می‌کند؛ viewها توصیف می‌کنند که ما می‌خواهیم آن را چطور ببینیم.**

یک workspace ساده‌شده به این شکل است:

```
workspace "My Architecture" "Architecture description" {

    model {
        // Define architectural elements and relationships here.
    }

    views {
        // Define architecture diagrams here.
    }
}
```

## ۱۲.۵ شروع کار با Structurizr

راه‌های مختلفی برای استفاده از Structurizr وجود دارد.

برای مبتدیان، Playground مبتنی بر مرورگر راهی راحت برای آزمایش DSL بدون نصب هیچ چیزی است.

## ۱۲.۶ نحو پایهٔ Structurizr DSL

پیش از مدل‌سازی یک سیستم واقعی، باید کلمات کلیدی اصلی DSL را بشناسیم.

### Workspace

workspace و توضیح آن را تعریف می‌کند.

```
workspace "Reservation Architecture" "C4 model of the Reservation platform." {
}
```

### Person

یک کاربر انسانی یا نقش (role) را نمایندگی می‌کند که با یک software system تعامل دارد.

```
patient = person "Patient" "Searches for doctors and books appointments."
```

### Software System

یک software system را نمایندگی می‌کند.

```
reservation = softwareSystem "Reservation" "A doctor appointment booking platform."
```

یک software system بیرونی هم می‌تواند با `softwareSystem` نمایش داده شود.

```
paymentGateway = softwareSystem "Payment Gateway" "Processes online payments."
```

### Container

یک application یا data store داخل یک software system را نمایندگی می‌کند.

```
backend = container "Backend API" "Provides application APIs." "ASP.NET Core Web API"
```

یک database هم یک container است:

```
database = container "Reservation Database" "Stores application data." "SQL Server"
```

یادتان باشد: در C4، یک container لزوماً یک Docker container نیست. یک application یا data store است که به‌صورت مستقل اجرا یا deploy می‌شود.

### Component

یک بلوک ساختمانی منطقی داخل یک container را نمایندگی می‌کند.

```
appointmentManagement = component "Appointment Management" "Manages appointment booking and cancellation." "ASP.NET Core"
```

یک component لزوماً یک application جداگانهٔ deployable نیست. componentها معمولاً داخل یک container قرار می‌گیرند.

### Relationships

روابط توصیف می‌کنند که عناصر architecture چگونه با هم تعامل دارند یا به هم وابسته‌اند.

نحو کلی چنین است:

```
source -> destination "Description" "Technology"
```

برای مثال:

```
patient -> webApp "Uses"
webApp -> backend "Sends API requests using HTTPS and REST/JSON"
```

توضیح باید هدف رابطه را بیان کند. فیلد اختیاری technology می‌تواند protocol یا technology مورد استفاده را توصیف کند.

## ۱۲.۷ مدل‌سازی پلتفرم Reservation

حالا Structurizr را روی یک مثال واقعی به کار می‌بریم: **Reservation**، یک پلتفرم رزرو نوبت پزشک.

این پلتفرم اجازه می‌دهد:

- بیماران پزشک جست‌وجو کنند و نوبت رزرو کنند.

- پزشکان پروفایل حرفه‌ای و برنامهٔ کاری خود را مدیریت کنند.

- پزشکان درخواست‌های نوبت را بپذیرند یا رد کنند.

- بیماران بابت نوبت‌ها پرداخت کنند.

- بیماران پس از نوبت‌های تکمیل‌شده نظر ثبت کنند.

- مدیران کاربران را مدیریت کنند و صلاحیت پزشکان را تأیید کنند.

این پلتفرم از این‌ها استفاده می‌کند:

- Next.js برای frontend.

- ASP.NET Core Web API برای backend.

- SQL Server برای ذخیرهٔ data.

- یک payment gateway بیرونی.

- یک SMS provider بیرونی.

از این مثال برای ساخت diagramهای C4 استفاده خواهیم کرد.

### گام ۱ — تعریف Workspace و Model

فایلی به نام `workspace.dsl` بسازید.

با workspace و model شروع کنید:

```
workspace "Reservation Architecture" "C4 architecture model for a doctor appointment booking platform." {

    model {
        patient = person "Patient" "Searches for doctors, books appointments and submits reviews."
        doctor = person "Doctor" "Manages professional information, working schedule and appointment requests."
        admin = person "Admin" "Manages users and verifies doctor qualifications."

        smsProvider = softwareSystem "SMS Provider" "External service for sending OTP codes and notification messages." {
            tags "External"
        }

        paymentGateway = softwareSystem "Payment Gateway" "External service for processing online payments." {
            tags "External"
        }

        reservation = softwareSystem "Reservation" "A platform that connects patients with doctors and manages appointment booking." {

            webApp = container "Web Application" "Provides the user interface for patients, doctors and administrators." "Next.js" {
                tags "Frontend"
            }

            backend = container "Backend API" "Provides REST API endpoints and coordinates the platform's business capabilities." "ASP.NET Core Web API" {

                identityManagement = component "Identity and Access Management" "Manages user identity, OTP authentication, account registration and access control." "ASP.NET Core"

                patientManagement = component "Patient Management" "Manages patient profiles and patient-specific information." "ASP.NET Core"

                doctorManagement = component "Doctor Management" "Manages doctor profiles, qualifications, specialties and working schedules." "ASP.NET Core"

                appointmentManagement = component "Appointment Management" "Manages appointment availability, temporary reservations, booking, approval, rejection and cancellation." "ASP.NET Core"

                paymentManagement = component "Payment Management" "Coordinates payment requests and tracks transaction results." "ASP.NET Core"

                reviewManagement = component "Review Management" "Manages patient reviews and ratings after completed appointments." "ASP.NET Core"

                notificationManagement = component "Notification Management" "Coordinates OTP, booking confirmation and other notification messages." "ASP.NET Core"
            }

            database = container "Reservation Database" "Stores accounts, patient and doctor profiles, schedules, appointments, payments and reviews." "SQL Server" {
                tags "Database"
            }
        }

        patient -> webApp "Searches for doctors, books appointments and submits reviews"
        doctor -> webApp "Manages profile, working schedule and appointment requests"
        admin -> webApp "Manages users and verifies doctor qualifications"

        webApp -> backend "Sends API requests using HTTPS and REST/JSON"

        identityManagement -> database "Reads and writes account data"
        identityManagement -> notificationManagement "Requests OTP delivery"

        patientManagement -> database "Reads and writes patient data"

        doctorManagement -> database "Reads and writes doctor profiles and schedules"

        appointmentManagement -> database "Reads and writes appointment data"
        appointmentManagement -> doctorManagement "Retrieves doctor profiles and working schedules"
        appointmentManagement -> paymentManagement "Initiates payment for an appointment"
        appointmentManagement -> notificationManagement "Requests appointment notifications"

        paymentManagement -> database "Reads and writes payment records"
        paymentManagement -> paymentGateway "Processes payment transactions"

        reviewManagement -> database "Reads and writes reviews and ratings"
        reviewManagement -> appointmentManagement "Checks appointment completion and review eligibility"

        notificationManagement -> smsProvider "Sends OTP and notification messages"
    }

    views {
        systemContext reservation "SystemContext" {
            include *
            autoLayout lr
        }

        container reservation "Containers" {
            include *
            autoLayout lr
        }

        component backend "BackendComponents" {
            include *
            autoLayout lr
        }
    }
}
```

این model عناصر اصلی architecture و روابطشان را تعریف می‌کند.

توجه کنید که componentها داخل container `Backend API` تعریف شده‌اند. این مهم است چون componentها متعلق به یک container هستند؛ آن‌ها containerها یا software systemهای مستقل نیستند.

همچنین توجه کنید که model شامل controllerها، serviceها و repositoryها به‌عنوان C4 componentهای جداگانه نیست. این‌ها ساختارهای فنی سطح پیاده‌سازی‌اند، نه لزوماً componentهای architecture.

### گام ۲ — ساخت System Context Diagram

System Context Diagram بالاترین سطح view از پلتفرم Reservation است.

این diagram به سؤال‌هایی مثل این‌ها پاسخ می‌دهد:

- چه کسی از Reservation استفاده می‌کند؟

- هدف system چیست؟

- با کدام systemهای بیرونی تعامل دارد؟

view متناظر چنین است:

```
systemContext reservation "SystemContext" {
    include *
    autoLayout lr
}
```

عبارت `include *` software system در scope و افراد و software systemهای بیرونی متصل به آن را شامل می‌شود. Structurizr همچنین می‌تواند از روابط بین عناصر تودرتو، روابط ضمنی (implied relationships) بسازد.
هدف درک مرز system و محیط آن است.

![[../Attachments/SystemContext-dark.png]]

### گام ۳ — ساخت Container Diagram

Container Diagram به Reservation زوم می‌کند و applicationها و data storeهایی که این system را می‌سازند نشان می‌دهد.

در مثال ما، این‌ها را داریم:

| Container | Technology | مسئولیت |
|---|---|---|
| Web Application | Next.js | رابط کاربری |
| Backend API | ASP.NET Core Web API | APIهای application و قابلیت‌های کسب‌وکاری |
| Reservation Database | SQL Server | data پایدار application |

view متناظر چنین است:

```
container reservation "Containers" {
    include *
    autoLayout lr
}
```

این diagram به ما کمک می‌کند بخش‌های اصلی اجرای application و روابطشان را بفهمیم.

![[../Attachments/Containers-dark.png]]

### گام ۴ — ساخت Component Diagram

Component Diagram به یک container مشخص زوم می‌کند.

برای Reservation، Backend API را انتخاب می‌کنیم:

```
component backend "BackendComponents" {
    include *
    autoLayout lr
}
```

backend شامل چند component منطقی است:

| Component | مسئولیت |
|---|---|
| Identity and Access Management | ثبت‌نام، احراز هویت و کنترل دسترسی |
| Patient Management | پروفایل بیماران |
| Doctor Management | پروفایل، صلاحیت‌ها و برنامهٔ کاری پزشکان |
| Appointment Management | دسترس‌پذیری، رزرو، تأیید، رد و لغو |
| Payment Management | هماهنگی پرداخت و پیگیری تراکنش‌ها |
| Review Management | نظرات و امتیازها |
| Notification Management | OTP و اعلان‌های نوبت |

این componentها بر اساس مسئولیت کسب‌وکاری گروه‌بندی شده‌اند.

برای مثال، Appointment Management مسئول چرخهٔ عمر نوبت است. با Doctor Management هماهنگ می‌شود تا برنامهٔ پزشکان را بگیرد و با Payment Management تا پرداخت‌ها را شروع کند.

Notification Management تحویل پیام‌ها را از طریق یک SMS provider بیرونی هماهنگ می‌کند.

Component diagram مسئولیت‌ها و وابستگی‌های architecture را توصیف می‌کند. لزوماً ترتیب دقیق گام‌های یک فرایند کسب‌وکاری را نشان نمی‌دهد.

![[../Attachments/BackendComponents-dark.png]]

### گام ۵ — افزودن Style به Diagramها

Structurizr از styleهایی پشتیبانی می‌کند که خوانایی diagramها را بهبود می‌بخشند.

برای مثال:

```
styles {
    element "Person" {
        shape Person
        background #08427B
        color #FFFFFF
    }

    element "Software System" {
        background #1168BD
        color #FFFFFF
    }

    element "Container" {
        background #438DD5
        color #FFFFFF
    }

    element "Component" {
        background #85BBF0
        color #000000
    }

    element "Frontend" {
        background #2D8659
        color #FFFFFF
    }

    element "Database" {
        shape Cylinder
        background #444444
        color #FFFFFF
    }

    element "External" {
        background #999999
        color #FFFFFF
    }
}
```

بلوک `styles` باید داخل بخش `views` قرار بگیرد.

tagها به ما اجازه می‌دهند styleها را روی عناصر انتخاب‌شده اعمال کنیم. برای مثال، tag `Database` می‌تواند برای نمایش database با شکل cylinder استفاده شود.

## ۱۲.۸ سطح ۴ — Code Diagramها

سطح چهارم C4 جزئیات پیاده‌سازی مثل classها، interfaceها، enumها و سایر ساختارهای code را توصیف می‌کند.

Structurizr DSL viewهای استاندارد C4 را برای System Context، Container و Component diagram ارائه می‌دهد. این DSL کلمهٔ کلیدی استانداردی به نام `code` برای view تعریف نمی‌کند.

برای یک code-level diagram می‌توانیم از ابزاری مکمل مثل PlantUML استفاده کنیم.

برای مثال، component مربوط به Appointment Management را در نظر بگیرید.

یک class diagram ساده‌شده می‌تواند چنین باشد:

```
@startuml
title Reservation - Appointment Management Code Diagram

interface IAppointmentService
interface IAppointmentRepository

class AppointmentService
class Appointment
class Doctor
class Patient
class Payment
enum AppointmentStatus

AppointmentService ..> IAppointmentRepository : uses
AppointmentService ..> Appointment : manages
AppointmentService ..> Payment : coordinates

Appointment "0..*" --> "1" Doctor : belongs to
Appointment "0..*" --> "1" Patient : booked by
Appointment --> AppointmentStatus : has status

@enduml
```

این مثال نشان می‌دهد classهای مرتبط با نوبت چگونه ممکن است با هم تعامل داشته باشند.

این یک ادعا دربارهٔ source code واقعی نیست. نام classها، interfaceها و روابط باید با پیاده‌سازی واقعی به‌روز شوند.

Code diagramها زمانی مفیدند که به یک سؤال مشخص پاسخ دهند، مثل:

- کدام classها یک مسئولیت خاص را پیاده‌سازی می‌کنند؟

- یک service به کدام interfaceها وابسته است؟

- objectهای مهم دامنه چطور با هم مرتبط‌اند؟

آن‌ها نباید صرفاً برای بازتولید کل ساختار source code ساخته شوند. code مکرراً تغییر می‌کند، بنابراین این diagramها می‌توانند از رده خارج (outdated) شوند.

---

**فهرست:** [[00 - Index]] · **قبلی:** [[11 - Style Snippet]]




