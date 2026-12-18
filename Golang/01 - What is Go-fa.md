---
title: Go چیست
lang: fa
dir: rtl
chapter: 1
section: مقدمه‌ای بر Go
tags:
  - golang
  - go
  - history
  - introduction
created: 2026-11-15
---

> [!abstract] فصل ۰۱ — مقدمه‌ای بر Go
> **Go** (یا **Golang**) یک زبان برنامه‌نویسی مدرن، کامپایل‌شده و statically typed است که در **Google** در سال **۲۰۰۷** ساخته و در **۲۰۰۹** به‌عموم منتشر شد. برای **توسعهٔ نرم‌افزار در مقیاس بزرگ** طراحی شد و **کارایی** را با **سادگی** ترکیب می‌کند — و امروز پشت بخش بزرگی از دنیای cloud، DevOps و distributed systems ایستاده است.

# ۰۱ — Go چیست

## منابع

> [!quote] منابع منبع
> - [go.dev](https://go.dev/) — سایت رسمی
> - [GeeksforGeeks — Go Language](https://www.geeksforgeeks.org/go-language/go/)
> - [Go for DevOps (Packt)](https://github.com/PacktPublishing/Go-for-DevOps)
> - [refactoring.guru](https://refactoring.guru/)
> - [goinaction (سورس‌کد Manning)](https://github.com/goinaction)
> - [golangbot.com](https://golangbot.com)
> - [roadmap.sh/golang](https://roadmap.sh/golang)

## تعریف

> [!quote] از منبع
> Go (یا **Golang**) یک زبان برنامه‌نویسی مدرن است که توسط **Google** توسعه یافته، طراحی‌شده برای ساختن اپلیکیشن‌های **سریع** و **قابل‌اعتماد**، به‌ویژه در **cloud**، **DevOps** و **distributed systems**.

## تاریخچه

| سال | نقطهٔ عطف |
| :--: | --------- |
| **2007** | ساخته شد در **Google** توسط **Robert Griesemer**، **Rob Pike** و **Ken Thompson** |
| **2009** | اعلام عمومی |
| **2012** | انتشار **Go 1.0** |
| **2014** | پذیرش Docker — containerها به Go نوشته شدند |
| **2016** | ظهور Kubernetes — orchestration ابری به Go نوشته شد |
| **Go 1.11** | معرفی **Moduleها** (`go.mod`) |
| **Go 1.18** | معرفی **Generics** |
| **امروز** | استاندارد de-facto برای ابزارهای cloud-native |

```text
2007 ──── 2009 ──────── 2012 ────────── 2014 ─────── 2016 ────────── 2018 ────── 2022 ────►
born at   public         Go 1.0         Docker       Kubernetes       modules      generics
Google    announcement   released        adoption     dominates        (Go 1.11)    (Go 1.18)
```

> [!info] طراحی‌شده برای نرم‌افزار در مقیاس بزرگ
> Go صریحاً ساخته شد تا مشکلات Google را در **build time**، **dependency management** و **خوانایی** در codebaseهای بسیار بزرگ حل کند. هر تصمیم طراحی (بدون inheritance، بدون exception، یک راه واضح برای format کردن کد) نتیجهٔ همان هدف است.

## خط زمانی

> [!example] خط زمانی Go — تاریخچه و رشد
> | سال | رویداد |
> | :--: | ----- |
> | 2009 | ساخته‌شد توسط Google / اعلام عمومی |
> | 2012 | **GO 1.0** — انتشار عمومی |
> | 2014 | پذیرش **Docker** |
> | 2016 | ظهور **Kubernetes** |
> | امروز | **استاندارد cloud-native** |

## چه کسانی از Go استفاده می‌کنند

> [!example] شرکت‌های بزرگ فناوری که بر Go تکیه دارند
> - **Google** — از Go برای سرویس‌های **پشت YouTube و Google Cloud** استفاده می‌کند.
> - **Uber** — بخش‌هایی از **سامانه‌های ride لحظه‌ای** خود را برای سرعت به Go برد.
> - **Netflix** — برای سرویس‌های سمت سرور که به پاسخ سریع نیاز دارند از آن استفاده می‌کند.
> - **Dropbox** — زیرساخت کلیدی را در Go بازنویسی کرد تا **میلیون‌ها file sync در ثانیه** را مدیریت کند، و بیشتر.

## چرا Go وجود دارد — در یک تصویر

```text
   ┌───────────────────────────────┐
   │  Compiled & Fast              │
   │  Statically Typed             │
   │  Readable Syntax              │
   │  Strong open-source ecosystem │
   └───────────────────────────────┘
```

> [!tip] چهار وعده
> Go دقیقاً چهار چیز وعده می‌دهد و هر چهار را عملی می‌کند: **سرعت یک زبان کامپایل‌شده**، **ایمنی یک static type system**، **syntaxای که یک تازه‌کار در یک روز می‌خواند**، و **یک standard library + module ecosystem که برای بهره‌وری به هیچ framework نیاز ندارد**.

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Why Learn Go]]

#go/introduction/history
