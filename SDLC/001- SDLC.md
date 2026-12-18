The Software Development Life Cycle (SDLC) is a structured process used to plan, design, develop, test, deploy, and maintain software. It ensures a systematic workflow and helps align software development with business goals and user requirements.

- Provides a clear and organized framework for managing development phases
- Helps in early detection of defects, reducing overall cost and time
- Ensures high-quality software delivery that meets user expectations

## AI-SDLC

**

نیازمندی‌ها، برنامه‌ریزی و مدیریت پروژه (Planning & Requirements)

در این مرحله هدف، مدیریت تسک‌ها، بک‌لاگ، مستندسازی نیازمندی‌ها و هماهنگی تیمی است.

- مدیریت پروژه و اسپرینت: Jira, Linear, Trello, Asana, Azure Boards, ClickUp
    
- مستندسازی و پایگاه دانش: Confluence, Notion, Slite
    
- طراحی مفهومی، وایرفریم و دیاگرام: Miro, Lucidchart, FigJam, [Draw.io](http://draw.io)
    

۲. طراحی ساختار و واسط کاربری (UI/UX & Architecture Design)

تبدیل نیازمندی‌های بیزینس به پروتوتایپ‌های تعاملی و معماری سیستمی قبل از کدنویسی.

- طراحی رابط و تجربه کاربری (UI/UX): Figma, Adobe XD
    
- معماری نرم‌افزار و دیاگرام‌های C4/UML: PlantUML, Structurizr, Mermaid.js
    
- طراحی API (Design-First): Swagger Editor / OpenAPI, Postman, Stoplight
    

**

**

۳. توسعه و کدنویسی (Development & Coding)

محیط‌های پیاده‌سازی، ابزارهای مدیریت نسخه، و دستیارهای هوشمند کدنویسی.

- کنترل نسخه و میزبانی کد (VCS): Git, GitHub, GitLab, Bitbucket
    
- محیط‌های توسعه یکپارچه (IDEs): Visual Studio Code, IntelliJ IDEA, WebStorm, PyCharm, Neovim
    
- دستیارهای هوش مصنوعی توسعه‌دهنده: GitHub Copilot, Cursor, Tabnine
    

۴. ساخت و یکپارچه‌سازی مداوم (Build & CI)

کامپایل کد، بیلد پکیج‌ها، ایمیج‌های کانتینری و تست‌های خودکار در فرآیند ادغام.

- سیستم‌های بیلد بومی زبان‌ها: Maven/Gradle (جاوا), npm/pnpm/Vite (جاوااسکریپت), Cargo (راست)
    
- کانتینرسازی: Docker, Podman
    
- پلتفرم‌های CI/CD: GitHub Actions, GitLab CI/CD, Jenkins, CircleCI, TeamCity, Bitrise (موبایل)
    
- مدیریت آرتیفکت‌ها و پکیج‌ها: Sonatype Nexus, JFrog Artifactory, GitHub Packages
    

**
**

۵. تست و ارزیابی کیفیت (Testing & QA)

تست‌های خودکار در لایه‌های Unit، Integration، End-to-End، کارایی و امنیت استاتیک.

- تست واحد و ماژولار (Unit Testing): Jest, Vitest, JUnit, PyTest
    
- تست End-to-End و UI: Cypress, Playwright, Selenium
    
- تست عملکرد و بار (Load Testing): Apache JMeter, k6, Locust
    
- تست API: Postman, Newman, RestAssured
    
- تحلیل ایستای کد و امنیت (SAST/Linting): SonarQube, ESLint, Snyk, Semgrep
    

۶. استقرار و انتشار (Deployment & CD)

انتقال نرم‌افزار از محیط تست/استیجینگ به پروداکشن به شیوه خودکار و پایدار.

- مدیریت کانتینرها و ارکستراسیون: Kubernetes (K8s), Docker Swarm, Nomad
    
- زیرساخت به عنوان کد (IaC): Terraform, Ansible, Pulumi, OpenTofu
    
- مدیریت پکیج‌های کوبرنتیز: Helm, Kustomize
    
- متدولوژی GitOps: ArgoCD, Flux CD
    
- سرویس‌های ابری و هاستینگ مدرن: AWS / Azure / GCP، و پلتفرم‌های PaaS مانند Vercel, Netlify
    

  
**

**

۷. مانیتورینگ، مشاهده‌پذیری و نگهداری (Monitoring, Observability & Ops)

بررسی سلامت سرویس، ردیابی خطاها، ارزیابی رفتار کاربر و مدیریت حوادث.

- مانیتورینگ متریک‌ها: Prometheus, Grafana, Datadog
    
- مدیریت و لاگ‌برداری متمرکز: ELK Stack (Elasticsearch, Logstash, Kibana), Loki, Fluentd
    
- مدیریت خطا و کرش‌ها (APM & Error Tracking): Sentry, Open Telemetry, Dynatrace, New Relic
    
- اعلان، هشدار و مدیریت حوادث: PagerDuty, Opsgenie, VictorOps
    

۸. امنیت مداوم (DevSecOps)

ابزارهای حفظ امنیت در سراسر چرخه که باید در تمام مراحل بالا تنیده شوند:

- مدیریت سکرت‌ها و پسوردها: HashiCorp Vault, AWS Secrets Manager, Doppler
    
- بررسی آسیب‌پذیری ایمیج‌ها و وابستگی‌ها (SCA): Trivy, OWASP Dependency-Check, Grype
    

**