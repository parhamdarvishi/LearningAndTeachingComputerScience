---
title: The this Keyword and JSON
chapter: 21
section: Classes and Members
tags:
  - csharp
  - this
  - json
  - data
created: 2026-11-14
---

> [!abstract] Chapter 21 — Classes and Members
> What **`this`** refers to — and then a short, practical introduction to **JSON** and the three shapes of data.

# 21 — The this Keyword and JSON

## `this` — three uses

Translated from the Persian source:

- Accessing the members **defined in the class**.
- Accessing the members **inherited** into the class.
- **Distinguishing** class members from other (local or parameter) variables with the same name.

```csharp
public class Customer
{
    private string name;

    public Customer(string name)
    {
        this.name = name;      // parameter vs field — this removes the ambiguity
    }

    public string Name
    {
        get => this.name;
        set => this.name = value;
    }

    public void Print() => Console.WriteLine(this.ToString());   // inherited member
}
```

| Use of `this` | Example |
| ------------- | ------- |
| Disambiguate | `this.name = name;` |
| Pass the current object | `_validator.Validate(this);` |
| Constructor chaining | `public C() : this(default)` |
| Extension methods | the first parameter `this Customer c` (see [[24 - Extension Methods]]) |

> [!warning] `this` is unavailable in static members
> A static method has no instance — see [[16 - Static]].

## JSON

> [!info] What JSON is
> - **JSON** stands for **JavaScript Object Notation**.
> - JSON is a **lightweight format** for **storing and transporting data**.
> - JSON is often used when data is sent **from a server to a web page**.
> - JSON is **"self-describing"** and easy to understand.
> - JSON is **semi-structured data**.

```json
{
  "firstName": "Frodo",
  "lastName": "Baggins",
  "age": 50,
  "address": { "city": "Hobbiton", "country": "Shire" },
  "orders": [
    { "id": 1, "total": 12.5 },
    { "id": 2, "total": 99.0 }
  ]
}
```

## JSON rules

| Rule | Example |
| ---- | ------- |
| Data is in **name/value pairs** | `"name": "Frodo"` |
| Data is separated by **commas** | `"a": 1, "b": 2` |
| **Curly braces** hold **objects** | `{ ... }` |
| **Square brackets** hold **arrays** | `[ ... ]` |

> [!tip] In C#
> Use `System.Text.Json` (built in) or `Newtonsoft.Json`:
> ```csharp
> string json = JsonSerializer.Serialize(customer);
> var customer = JsonSerializer.Deserialize<Customer>(json);
> ```

## Structured, semi-structured and unstructured data

| Aspect | **Structured** | **Semi-structured** | **Unstructured** |
| ------ | -------------- | ------------------- | ---------------- |
| **Format** | fixed rows & columns | has structure markers / hierarchy | no format |
| **Storage** | relational databases, spreadsheets | data lakes, NoSQL, cloud storage, XML/JSON files | NoSQL databases, XML/JSON files, blobs |
| **Ease of processing** | easy to enter, search and analyse with traditional tools | needs cleaning first, may need advanced tools (AI, ML, NLP) | needs **specialised parsers** |
| **Data types** | numbers, dates, strings | text, images, audio, video, emails, social posts, XML/JSON/CSV | emails with headers, XML/JSON/CSV with irregular structure |
| **Volume** | generally smaller, manageable | typically large, continuously growing | medium to large, moderate complexity |
| **Examples** | CRM records, sales data, financial reports | emails, videos, customer reviews, social media content | XML documents, JSON APIs, system logs |
| **Insight depth** | limited to available fields | rich, but requires advanced processing | structured insight with some customisation |

> [!warning] Formatting caveat
> In the source, the *"Format"* row of the **unstructured** column shows `structure markers, or hierarchy` — that value belongs to the **semi-structured** column. The corrected table is above.

> [!question] Where does JSON sit?
> JSON is **semi-structured**: it has a schema-like shape (names, nesting) but the schema is not enforced — that is why it needs validation and (usually) a typed model in C#.

---

**Prev:** [[20 - Expression-Bodied Members and const]] · **Next:** [[22 - Classes and Abstract Classes]]

#csharp/json
