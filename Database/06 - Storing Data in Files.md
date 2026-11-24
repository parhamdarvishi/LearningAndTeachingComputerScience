---
title: Storing Data in Files
chapter: 6
section: Data Layout and Files
tags:
  - database
  - internals
  - data-files
  - pages
  - tombstones
created: 2026-11-14
---

> [!abstract] Chapter 06 — Storing data in files
> Why a database is not just *a text file*: the goals of storage, the separation of **data files** from **index files**, the concept of a **page**, and how rows are deleted without deleting them — **tombstones** and **garbage collection**.

# 06 — Storing Data in Files

## 1. Why use a database instead of plain text files?

Databases also use files — but the author points out that they define their own **implementation-specific formats**, and this serves three goals:

| Goal | Meaning |
| ---- | ------- |
| **Storage efficiency** | Occupy the **smallest possible space** — i.e. the least wasted space (overhead). |
| **Access efficiency** | Find the desired record with the **fewest disk operations** — i.e. the least disk traffic. |
| **Update efficiency** | Change the data **without rewriting the whole file**. |

## 2. Separating the *data* from the *index*

This is one of the most important ideas of this chapter:

> [!info] Data files
> The **main place** where records and fields are kept.

> [!info] Index files
> Smaller than the main files; they play the role of a **"table of contents"** or **"map"** and help the database go **straight to the address of the desired record** instead of scanning the whole table from top to bottom (a **full table scan**).

## 3. The concept of a *page*

> [!quote] Page
> The database groups data into units called **pages**. A page is usually the size of **one or more disk blocks**. The operating system and the disk hardware read data **block by block**, so by working in pages the database is perfectly aligned with the hardware and speed is maximised.

## 4. Tombstones — how are records deleted?

> [!tip] Nothing is deleted immediately
> Most storage systems today do **not** physically delete data *immediately and directly* (that would be too slow). This part is quite technical but very interesting.

> [!example] Tombstones
> When you delete a record, the database simply puts a **marker** next to it meaning *"this record has been deleted"*. This marker is called a **tombstone**.

> [!example] Garbage collection
> When the system is idle, an automatic process starts:
> - it checks every record,
> - it moves the **healthy** records to a new place,
> - and it permanently removes the records that carry a **tombstone** (or that have become stale) from disk, freeing up space.

---

**Prev:** [[05 - Column vs Row-Oriented DBMS]] · **Index:** [[00 - Index]] · **Next:** [[07 - Storage Engine Building Blocks]]

#database/data-files
