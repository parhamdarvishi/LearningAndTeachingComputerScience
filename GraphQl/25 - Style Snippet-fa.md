---
title: Style Snippet
lang: fa
dir: rtl
chapter: 25
section: پیوست
tags:
  - graphql
  - meta
  - styling
created: 2026-11-15
---

> [!abstract] پیوست — Style Snippet
> استایل‌دهی **اختیاری** برای پوشهٔ `GraphQl`. همه چیز این‌جا **بدون**
> CSS هم خوب رندر می‌شود — تم پیش‌فرض Obsidian به‌همراه calloutها از قبل خوب است. این را فقط اگر رنگ اضافه می‌خواهید استفاده کنید.

# ۲۵ — Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا پوشهٔ snippetها (`.obsidian/snippets`) باز شود.
3. فایل از قبل در این vault به‌عنوان **`graphql-notes.css`** گنجانده شده است.
4. آن را در فهرست **فعال** کنید (تاگل روشن).

> [!info] محدود به پوشه — نمی‌تواند نشت کند
> کل stylesheet با `[data-path^="GraphQl"]` محدود شده، پس **نمی‌تواند روی** پوشه‌های دیگر vault (`REST API with ASP.NET Core`، `ASP.net Core gRPC`، `Database`، `CSharp`، …) اثر بگذارد.

## ۲. snippet چه می‌کند

| عنصر | استایل |
| ------- | ------- |
| **H1** | زیرخط magenta + فاصلهٔ حروف فشرده‌تر |
| **H2** | spine بنفش سمت چپ |
| **H3** | spine teal سمت چپ |
| **جدول‌ها** | حاشیه‌های جمع‌شده، زیرخط سرصفحهٔ magenta، سطرهای زبرا، hover سطر |
| **کد inline** | pill نرم magenta، رنگ متن accent |
| **Code blockها** | نوار بنفش سمت چپ؛ `graphql` / `csharp` / `json` / `sql` / `powershell` / `text` نوار teal روی پس‌زمینهٔ ثانویه می‌گیرند |
| **Calloutها** | یک رنگ به ازای هر نوع (ببینید پایین) |
| **Tagها** | pillهای گرد |
| **Print** | code blockها و جدول‌ها هرگز از صفحه می‌شکنند |

## ۳. palette رنگی

| متغیر | رنگ | استفاده برای |
| -------- | ------ | -------- |
| `--gql-magenta` | `#d63384` | برند GraphQL، H1، سرصفحهٔ جدول‌ها |
| `--gql-indigo` | `#4263eb` | schema / typeها، H2، نوار code |
| `--gql-teal` | `#0f8b8d` | SDL، فرمت wire، H3، code blockها |
| `--gql-green` | `#2d9d78` | مثال‌ها، success |
| `--gql-purple` | `#7c5cbf` | tipها، todoها |
| `--gql-amber` | `#d29922` | warningها |
| `--gql-red` | `#c0392b` | dangerها |
| `--gql-orange` | `#d97706` | quoteهای منبع |

## ۴. CSS

stylesheet کامل در **`.obsidian/snippets/graphql-notes.css`** است. اگر می‌خواهید این یادداشت‌ها را به vault دیگری منتقل کنید، کپی‌اش کنید:

```css
/* ── Scope: only notes inside the GraphQl folder ──────────── */
.workspace-leaf-content[data-path^="GraphQl"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--gql-magenta);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="GraphQl"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--gql-indigo);
}

.workspace-leaf-content[data-path^="GraphQl"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--gql-magenta);
}

.workspace-leaf-content[data-path^="GraphQl"] .markdown-rendered code:not(pre code) {
  background: var(--gql-magenta-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
}
```

> [!tip] راحت حذفش کنید
> هر یادداشت طوری نوشته شده که با **Markdown ساده** هم درست به نظر برسد — جدول‌ها، calloutها و دیاگرام‌های ASCII معنا را حمل می‌کنند. CSS تزئین است، نه ساختار.

## ۵. نوع Calloutهای استفاده‌شده در این پوشه

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | متن عیناً (یا ترجمه‌شده) از منبع |
| `> [!info]` | یک تعریف، یا توضیح «چطور کار می‌کند» |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!example]` | یک نمونهٔ query، پاسخ، C# یا CLI |
| `> [!todo]` | یک چک‌لیست |
| `> [!success]` | خلاصهٔ سه‌خطی |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک امنیتی یا یک **breaking change** |

## ۶. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Aliases              # note title
chapter: 13                 # numeric position in the material
section: Operations in Practice
tags: [graphql, aliases, query]
created: 2026-11-15
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "GraphQl"
> WHERE chapter AND chapter <= 24
> SORT chapter ASC
> ```

---

**قبلی:** [[24 - Checklist and Recap]] · **فهرست:** [[00 - Index]]

#graphql/meta
