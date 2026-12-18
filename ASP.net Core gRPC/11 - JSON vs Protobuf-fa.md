---
title: JSON در برابر Protobuf
lang: fa
dir: rtl
chapter: 11
section: Protocol Bufferها
tags:
  - grpc
  - protobuf
  - json
  - serialization
created: 2026-11-14
---

> [!abstract] فصل ۱۱ — Protocol Bufferها
> *ترجمه از منبع.* جابه‌جایی داده بین برنامه‌ها یک دغدغهٔ همیشگی در هر پروژه است. این فصل دو قالب رایج — **JSON** و **Protobuf** — را مقایسه می‌کند و **serialization**، **deserialization**، **compatibility** و **performance** را توضیح می‌دهد.

# ۱۱ — JSON در برابر Protobuf

## مسئله، به فارسی

> هر پروژه باید داده را جابه‌جا کند — یا **server-to-server** یا **client-to-server** — پس باید یک قالب و یک رویکرد انتخاب کنیم. حجم داده و بهینگی روش انتقال مهم‌اند، و **قالب داده** هم باید تصمیم‌گیری شود. دو قالب به‌مراتب رایج‌ترند: **JSON** (JavaScript Object Notation) و **XML** (Extensible Markup Language).

می‌دانیم این جابه‌جایی اطلاعات به **serialization** نیاز دارد، و سپس باید از **deserialization** مطمئن باشیم — اینکه گیرنده چطور بایت‌ها را به همان **type** در همان برنامه برمی‌گرداند. **Compatibility** هم مهم است: اگر قالب داده عوض شود، application نباید بشکند.

به همین دلیل مقایسه بین **Protobuf** و **JSON** است — JSON برای ترافیک **client–server** به‌شدت رایج است. مقایسهٔ آن دو، تصویری بسیار روشن‌تر از **performance** و اینکه **کِی از کدام استفاده کنیم** می‌دهد.

## آن اصطلاحات

| اصطلاح | معنا |
| ---- | ------- |
| **Serialization** | تبدیل یک object درون‌حافظه‌ای به یک **جریان بایت (byte stream)** |
| **Deserialization** | تبدیل همان **جریان بایت** به type اصلی |
| **Compatibility** | نسخه‌های قدیمی و جدید schema می‌توانند با هم حرف بزنند |
| **Payload size** | چند بایت روی شبکه سفر می‌کند |
| **Throughput / CPU** | serializer برای هر پیام چقدر هزینه دارد |

## موارد استفاده

> [!example] چه وقت JSON
> - برای **حجم‌های کم داده**.
> - وقتی payload باید توسط انسان یا ابزار **باز و بررسی** شود.
> - وقتی **محتوای پیام‌ها با هم متفاوت است** (آزاد، با شکل متغیر).

> [!example] چه وقت Protobuf
> - وقتی **حجم دادهٔ ارسالی زیاد است**.
> - وقتی پیام‌ها **ساختار مشابهی دارند اما مقادیرشان متفاوت است**.
> - وقتی **performance حیاتی است**.

| معیار | **JSON** | **Protobuf** |
| --------- | -------- | ------------ |
| قالب | متنی (UTF-8) | **دودویی** |
| خوانا برای انسان | ✅ بله | ❌ نیاز به decoder دارد |
| Schema | ندارد (یا OpenAPI، توصیفی) | **`.proto`، اجباری** |
| اندازهٔ payload | مبنا (≈ ۱۰۰٪) | **≈ ۳۰–۵۰٪** JSON |
| هزینهٔ parse | parse رشته، تخصیص حافظه | **بر اساس شمارهٔ فیلد، نزدیک به zero-copy** |
| تکامل schema | تحمل‌پذیر اما بدون type | **شمارهٔ فیلد + `reserved`** |
| پشتیبانی مرورگر | بومی | از طریق **gRPC-Web** |
| Debugging | بدیهی | نیاز به ابزار |

## همان پیام، هر دو شکل

```json
{
  "id": "3f0c2b8e-1d4a-4a1f-9a51-8f0c2b8e1d4a",
  "name": "Pen",
  "desc": "Blue ink",
  "price": 1.5
}
```

```text
Protobuf (conceptual wire layout)

  field 1 (id)    : tag 0A, length 24, bytes of the GUID
  field 2 (name)  : tag 12, length 03, "Pen"
  field 3 (desc)  : tag 1A, length 08, "Blue ink"
  field 4 (price) : tag 25, 4 bytes of the float
```

> [!info] چرا کوچک‌تر است
> Protobuf **شماره‌ها را می‌فرستد، نه نام‌ها را**. `"name"` در هر پیام ۴ بایت متن هزینه دارد؛ تگ `0x12` فقط **۱ بایت** هزینه دارد. در میلیون‌ها پیام ضرب کنید، صرفه‌جویی ساختاری است، نه اتفاقی.

## نمایش compatibility

> [!tip] Protobuf برای تغییر *طراحی شده*
> ```protobuf
> // v1
> message Product { string id = 1; string name = 2; }
>
> // v2 — new field, new number: old clients ignore it, new clients default it
> message Product { string id = 1; string name = 2; float price = 4; }
>
> // v3 — removing a field: reserve the number AND the name
> message Product {
>   reserved 3;
>   reserved "desc";
>   string id = 1; string name = 2; float price = 4;
> }
> ```
> JSON چنین تضمینی ندارد: یک کلید با نام تغییریافته بی‌صدا `undefined` / `null` می‌شود.

> [!warning] اما یک نکته
> compatibility در Protobuf از **wire** محافظت می‌کند، نه از **معنا**. تغییر `price` از `float` به `double` یا از `string` به `int32` **یک breaking change است** — ببینید [[17 - Data Type Notes]].

> [!note] بعدی
> بایت‌ها واقعاً کجا سفر می‌کنند: [[12 - Client Server Message Flow]].

---

**قبلی:** [[10 - Protocol Buffer File]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Client Server Message Flow]]

#grpc/serialization
