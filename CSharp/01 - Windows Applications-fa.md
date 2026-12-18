---
title: Applicationهای Windows
lang: fa
dir: rtl
chapter: 1
section: پلتفرم و Paradigmها
tags:
  - csharp
  - platform
  - winforms
created: 2026-11-14
---

> [!abstract] فصل ۰۱ — پلتفرم و Paradigmها
> ساختن یک **رابط کاربری گرافیکی** با Windows Forms: خود **فرم**، **خانوادهٔ کنترل‌ها**، و **رویدادهای چرخهٔ حیات** یک پنجره.

# ۰۱ — Applicationهای Windows

## ساخت رابط گرافیکی

یک application دسکتاپ Windows، console را با یک **پنجره** عوض می‌کند: کاربر به‌جای تایپ دستور، کلیک می‌کند، تایپ می‌کند و drag می‌کند. چهار موضوع اول (فهرست اصلی به فارسی بود):

- **آشنایی با Form** — خود پنجره.
- **آشنایی با خانواده‌های کنترل‌ها**
  - **کنترل‌های ساده** — دکمه‌ها، labelها، text boxها، check boxها.
  - **کنترل‌های گروه‌بندی** — panelها، group boxها، tab control: داخل خود کنترل‌های دیگر دارند.
  - **کنترل‌های گسترش‌دهنده** — منوها و tool barهایی که دستورها را به application اضافه می‌کنند.

## آناتومی فرم

| قطعه | چیست |
| ----- | ---------- |
| **کلاس Form** | نوع `System.Windows.Forms.Form` — پنجرهٔ شما یک **کلاس است که از `Form` ارث می‌برد**. |
| **کلاس Form Designer** | کلاس partial تولیدشده توسط designer (`Form1.Designer.cs`) که کنترل‌ها را اعلام و جای‌گذاری می‌کند. |
| **Resourceها** | تصاویر، iconها، رشته‌ها و دارایی‌های دیگر که در فایل‌های `.resx` ذخیره و در زمان اجرا بارگذاری می‌شوند. |

> [!info] فرم فقط یک کلاس است
> هر چیزی که دربارهٔ کلاس‌ها، ارث‌بری و رویدادها یاد گرفتید اینجا هم برقرار است. یک فرم یک کلاس است که از `Form` ارث می‌برد، و هر کنترل بصری یک **field** از آن کلاس است.

## نمایش فرم

دو راه برای نمایش یک فرم از کد وجود دارد:

| متد | رفتار |
| ------ | --------- |
| `Show()` | **Modeless** — caller همچنان اجرا می‌شود؛ چند پنجره می‌توانند هم‌زمان باز باشند. |
| `ShowDialog()` | **Modal** — caller تا بسته‌شدن پنجره block می‌شود؛ یک `DialogResult` برمی‌گرداند. |

```csharp
var details = new DetailsForm();

details.Show();          // modeless: code continues immediately

if (details.ShowDialog() == DialogResult.OK)   // modal: blocks until closed
{
    ReloadGrid();
}
```

## رویدادهای مهم

> [!example] چرخهٔ حیات رویدادهای یک فرم
> - **`Load`** — فرم در حال ساخته‌شدن است و کنترل‌هایش در دسترس‌اند.
> - **`Activated`** — فرم focus می‌گیرد (پنجرهٔ فعال می‌شود).
> - **`Deactivate`** *(در منبع به‌شکل `Disactivated` نوشته شده)* — فرم focus را از دست می‌دهد.
> - **`FormClosing`** *(در منبع `FromClosing`)* — فرم در حال بسته‌شدن است؛ آخرین فرصت برای لغو.
> - **`KeyDown`** *(در منبع `KeDown`)* — کلیدی فشرده شد در حالی که فرم focus دارد.
> - **`KeyUp`** — کلید رها شد.
> - **`KeyPress`** — یک کلید **کاراکتری** فشرده شد (ارقام و حروف، نه کلیدهای function).
> - **`MouseEvent`** — خانوادهٔ رویدادهای ماوس: `MouseDown`، `MouseUp`، `MouseMove`، `MouseEnter`، `MouseLeave`.

> [!tip] Load در برابر constructor
> از **constructor** برای fieldها و وابستگی‌ها استفاده کنید؛ از **`Load`** وقتی کد به وجود پنجره نیاز دارد (مثلاً bind کردن داده به gridی که handle آن ساخته شده).

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Programming Paradigms]]

#csharp/platform
