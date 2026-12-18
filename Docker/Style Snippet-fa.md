---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - docker
  - meta
created: 2026-11-15
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet اختیاری را مستند می‌کند که **palette مربوط به Docker** (آبی نهنگ + آبی آسمانی)، calloutهای رنگی، headingهای کارت‌مانند و پالتی آرام‌تر برای code را به این پوشه اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. snippet

> [!tip] از قبل راه‌اندازی شده
> stylesheet همراه پوشه در **`Docker/_css/docker-notes.css`** قرار دارد و در `.obsidian/snippets/` به نام **`docker-notes.css`** ثبت شده است. در *Settings → Appearance → CSS snippets* فعال است.
> رنگ‌های همین صفحه‌ای که می‌خوانید از همین snippet می‌آید، پس اگر صفحه تخت به نظر می‌رسد، snippet خاموش است.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. فایل **`docker-notes.css`** از قبل آنجاست (یا از `Docker/_css/` کپی کنید).
4. snippet را در فهرست فعال کنید.

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید — وگرنه code blockها، دیاگرام‌های ASCII و جدول‌ها آینه‌ای (mirrored) به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟦 Docker blue `#1d63ed` | مبانی / index | عنوان‌ها، فهرست، سرآیند فصل‌ها |
| 🩵 Sky `#0db7ed` | تاریخ Container و scaling | نهنگ، `h2` spineها، mermaid cardها |
| 🟩 Green `#2d9d78` | Shell، `Dockerfile`، بلوک‌های YAML | هر code blockی که «دستور» است |
| 🟪 Purple `#7c5cbf` | Imageها و Dockerfile | `h4`، tipها |
| 🟧 Orange `#d97706` | Virtual machineها در برابر containerها | quoteهای منبع |
| 🟨 Amber `#d29922` | Components و CLI | warningها، نکات دشوار |
| 🟫 Brown `#8a5a2b` | Compose و environmentهای توسعه | یادداشت‌های مخصوص compose |
| 🟥 Red `#c0392b` | Compose و data volumeها | danger: state، امنیت |
| ⬛ Slate `#4c566a` | پیوست | این صفحه، terminology meta |

## ۳. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | متن، جدول یا دستوری عیناً از منبع |
| `> [!info]` | یک مفهوم، یا توضیح «چطور کار می‌کند» |
| `> [!example]` | یک دنبالهٔ دستور `docker` |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک امنیتی یا از دست رفتن داده |
| `> [!success]` | مرور پایانی فصل |

## ۴. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Bases / Dataview کار کنند:

```yaml
---
title: Docker on Linux          # note title
chapter: 11                     # numeric position in the material
section: Docker on Linux        # grouping used by the index
tags: [docker, linux, install]  # folder tag first
created: 2026-11-15
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Docker"
> WHERE chapter
> SORT chapter ASC
> ```

## ۵. snippet چه کاری انجام می‌دهد

| Selector | اثر |
| -------- | ------ |
| `h1` | خط آبی Docker زیر عنوان یادداشت |
| `h2` / `h3` / `h4` | spineهای رنگی سمت چپ: sky، teal، purple |
| `thead th` | پس‌زمینهٔ ثانویه با حاشیهٔ آبی پایین |
| `code` | pill مربوط به inline code با ته‌رنگ آبی |
| `pre` | spine آبی سمت چپ؛ بلوک‌های `dockerfile` / `bash` / `shell` / `yaml` / `json` / `text` spine سبز می‌گیرند |
| `.callout[...]` | یک رنگ به ازای هر نوع callout (abstract = آبی، tip = بنفش، danger = قرمز، …) |
| `.mermaid` | کارت نرم با spine آبی آسمانی برای دیاگرام‌ها |
| `a.tag` | pillهای گرد مربوط به tag |
| `p:last-of-type a.internal-link` | لینک‌های **Prev / Index / Next** به‌صورت پررنگ |

> [!info] Scope
> همه چیز با `.workspace-leaf-content[data-path^="Docker"]` پیشوند شده است، پس این snippet **فقط** روی یادداشت‌های داخل پوشهٔ `Docker` اثر می‌گذارد و نمی‌تواند به `Redis`، `Golang` یا هر پوشهٔ دیگری سرریز کند.

## ۶. ساختار پوشه

```text
Docker/
├── 00 - Index.md
├── 01 - What is Docker.md
├── 02 - What is a Container.md
├── 03 - Brief History of Container Technology.md
├── 04 - Scale Up and Scale Out.md
├── 05 - Docker Use Cases.md
├── 06 - Virtual Machines vs Containers.md
├── 07 - Docker Components and CLI.md
├── 08 - Dockerfile and Docker Image.md
├── 09 - Docker Compose and DevPod Devcontainer.md
├── 10 - Docker Terminology and Taxonomy.md
├── 11 - Docker on Linux.md
├── Style Snippet.md
├── Docker(as developer).md        ← original source material (unchanged)
└── _css/
    └── docker-notes.css           ← source copy of the Obsidian snippet
```

## ۷. هر سرآیند منبع کجا رفت

| سرآیند منبع در `Docker(as developer).md` | یادداشت |
| ------------------------------------------- | ---- |
| What is Docker? / namespaces & cgroups / Build Once, Run Anywhere | [[01 - What is Docker]] |
| What is Container? | [[02 - What is a Container]] |
| Brief History of Container Technology | [[03 - Brief History of Container Technology]] |
| Scale Up / Scale Out | [[04 - Scale Up and Scale Out]] |
| Docker Use Cases | [[05 - Docker Use Cases]] |
| Virtual Machine vs Containers | [[06 - Virtual Machines vs Containers]] |
| Docker Components / `docker version` | [[07 - Docker Components and CLI]] |
| Create Image or container / DockerFile syntax | [[08 - Dockerfile and Docker Image]] |
| How to dockerize app in .NET / Docker Compose / Devpod & Devcontainer | [[09 - Docker Compose and DevPod Devcontainer]] |
| Docker terminology / Basic taxonomy / managing state and data | [[10 - Docker Terminology and Taxonomy]] |
| Docker on linux | [[11 - Docker on Linux]] |

> [!note] متن‌های فارسی منبع
> منبع جمله‌های فارسی را در میان متن انگلیسی دارد (مثلاً پاراگراف `namespace` / `cgroup`). آن‌ها **به انگلیسی ترجمه** شده‌اند و به‌شکل بلوک‌های `[!quote]` با علامت *«از منبع — … ترجمه‌شده»* نگه داشته شده‌اند، تا چیزی از دست نرود و یادداشت‌ها چپ‌به‌راست بمانند.
>
> در نسخهٔ فارسی (`-fa`) همان ایده برعکس اعمال می‌شود: جملات منبع به فارسی روان نوشته شده‌اند و **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند**.

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[11 - Docker on Linux]]

#docker/meta
