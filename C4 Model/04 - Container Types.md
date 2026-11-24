---
title: Container Types
chapter: 4
section: Containers
tags:
  - c4-model
  - container
  - container-types
created: 2026-11-15
---

> [!abstract] Chapter 4 — Containers
> The **catalogue of things that count as a C4 container**: server-side and client-side applications, desktop and mobile apps, consoles, serverless functions, databases, blob / content stores, file systems and shell scripts.

# 4 — Container Types

## The catalogue

| Type | Examples from the material |
| ---- | -------------------------- |
| **Server-side web application** | A Java EE web application running on **Apache Tomcat**, an **ASP.NET MVC** application running on **Microsoft IIS**, a **Ruby on Rails** application running on **WEBrick**, a **Node.js** application, etc. |
| **Client-side web application** | A JavaScript application running in a web browser using **Angular**, **Backbone.JS**, **jQuery**, etc. |
| **Client-side desktop application** | A Windows desktop application written using **WPF**, an OS X desktop application written using **Objective-C**, a cross-platform desktop application written using **JavaFX**, etc. |
| **Mobile app** | An **Apple iOS** app, an **Android** app, a **Microsoft Windows Phone** app, etc. |
| **Server-side console application** | A standalone (e.g. `public static void main`) application, a **batch process**, etc. |
| **Serverless function** | A single serverless function (e.g. **Amazon Lambda**, **Azure Function**, etc). |
| **Database** | A schema or database in a relational database management system, document store, graph database, etc — such as **MySQL**, **Microsoft SQL Server**, **Oracle Database**, **MongoDB**, **Riak**, **Cassandra**, **Neo4j**, etc. |
| **Blob or content store** | A blob store (e.g. **Amazon S3**, **Microsoft Azure Blob Storage**, etc) or content delivery network (e.g. **Akamai**, **Amazon CloudFront**, etc). |
| **File system** | A full local file system or a portion of a larger networked file system (e.g. **SAN**, **NAS**, etc). |
| **Shell script** | A single shell script written in **Bash**, etc. |

## Grouping them

```text
 Containers
 ├── Executable ─────────────── runs your logic
 │    ├── Server-side web application
 │    ├── Client-side web application
 │    ├── Client-side desktop application
 │    ├── Mobile app
 │    ├── Server-side console application
 │    ├── Serverless function
 │    └── Shell script
 └── Data store ─────────────── holds your state
      ├── Database
      ├── Blob or content store
      └── File system
```

> [!tip] The mental split
> Every container is either **where logic runs** or **where state lives**. That is enough to draw a container diagram: logic talks to logic, and logic talks to state.

> [!info] Serverless functions as containers
> A **single** serverless function is a container. A whole serverless platform with dozens of functions is better modelled as a **software system** or as several containers — otherwise the diagram becomes a wall of boxes.

> [!example] One system, many container types
> An internet banking system typically has: a **single-page web application** (client-side web app), a **mobile app**, an **API application** (server-side web app), a **database**, and it talks to an **e-mail system** and a **mainframe banking system** which are themselves *software systems*, not containers of yours.

> [!warning] Packages are not containers
> A **NuGet package**, a **DLL**, a **JAR** or a **class library** is not in this list, because it does not *run* — it is loaded by something that runs. That is the "container vs code" distinction again → [[06 - Component]].

> [!info] Next
> The questions everybody asks about containers → [[05 - Container - Questions and Answers]].

---

**Prev:** [[03 - Container]] · **Index:** [[00 - Index]] · **Next:** [[05 - Container - Questions and Answers]]

#c4-model/container-types
