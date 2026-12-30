> [!abstract] هدف این یادداشت
> در این یادداشت یاد می‌گیریم چگونه با `IReadOnlyCollection<T>` یک Collection را برای مصرف‌کنندگان فقط‌خواندنی ارائه دهیم. همچنین تفاوت این ابزارها با `init`، `readonly` و Collectionهای واقعاً Immutable را بررسی می‌کنیم.
##  1.1 ابتدا Collection چیست؟

Collection ساختاری برای نگهداری چند عنصر است. برای مثال:

```csharp
List<string> names = new()
{
    "Ali",
    "Reza",
    "Sara"
};
```

`List<T>` یک Collection قابل‌تغییر (Mutable Collection) است. بنابراین می‌توانیم عناصر آن را اضافه، حذف یا پاک کنیم:

```csharp
names.Add("Amir");
names.Remove("Ali");
names.Clear();
```

`T` در `List<T>` یک Generic Type Parameter است؛ یعنی نوع عناصری که List نگهداری می‌کند. در `List<string>`، نوع عناصر `string` است.

##  1.2 مشکل Public List

فرض کن کلاس `Order` اقلام سفارش را نگهداری می‌کند:

```csharp
public class Order
{
    public List<OrderItem> Items { get; set; } = new();
}
```

هر مصرف‌کننده‌ای که به `Order` دسترسی دارد می‌تواند مستقیماً اقلام سفارش را تغییر دهد:

```csharp
order.Items.Add(new OrderItem());
order.Items.RemoveAt(0);
order.Items.Clear();
```

اما شاید قوانین سیستم بگویند:

- سفارش پرداخت‌شده نباید تغییر کند.
- تعداد هر قلم سفارش باید مثبت باشد.
- اضافه یا حذف کردن قلم باید از طریق عملیات مشخصی انجام شود.

ارائه مستقیم یک `List<T>` عمومی، کنترل کلاس روی Collection داخلی‌اش را ضعیف می‌کند.

##  1.3 IReadOnlyCollection<T> چیست؟

`IReadOnlyCollection<T>` یک Interface در .NET است که یک مجموعه را با قابلیت پیمایش و خواندن تعداد عناصر در اختیار مصرف‌کننده قرار می‌دهد، اما متدهایی مانند `Add`، `Remove` و `Clear` را ارائه نمی‌کند.

```csharp
public class Order
{
    private readonly List<OrderItem> _items = new();

    public IReadOnlyCollection<OrderItem> Items => _items;
}
```

مصرف‌کننده می‌تواند تعداد عناصر را بخواند:

```csharp
Console.WriteLine(order.Items.Count);
```

و روی آن‌ها پیمایش انجام دهد:

```csharp
foreach (var item in order.Items)
{
    Console.WriteLine(item);
}
```

اما از طریق نوع `IReadOnlyCollection<OrderItem>` نمی‌تواند Collection را تغییر دهد:

```csharp
order.Items.Add(new OrderItem()); // خطای کامپایل
order.Items.Clear();              // خطای کامپایل
```

کلاس `Order` همچنان به Field خصوصی `_items` دسترسی دارد و می‌تواند از داخل خودش آن را تغییر دهد.

> [!note] IReadOnlyCollection چه چیزهایی ارائه می‌کند؟
> مهم‌ترین قابلیت‌های آن `Count` و امکان پیمایش عناصر از طریق `IEnumerable<T>` است. این Interface امکان دسترسی مستقیم با Index مانند `items[0]` را ندارد.

## 1.4. تفاوت IReadOnlyCollection با IReadOnlyList

هر دو Interface فقط‌خواندنی هستند، اما `IReadOnlyList<T>` قابلیت دسترسی با Index را نیز ارائه می‌کند.

| قابلیت | `IReadOnlyCollection<T>` | `IReadOnlyList<T>` |
|---|---|---|
| پیمایش با `foreach` | بله | بله |
| خواندن `Count` | بله | بله |
| دسترسی با Index | خیر | بله |
| افزودن و حذف از طریق Interface | خیر | خیر |

مثال:

```csharp
IReadOnlyCollection<string> names = GetNames();

var count = names.Count; // مجاز
// var first = names[0]; // خطای کامپایل
```

در مقابل:

```csharp
IReadOnlyList<string> names = GetNames();

var count = names.Count; // مجاز
var first = names[0];    // مجاز
```

**قاعده انتخاب:**

- اگر فقط پیمایش و تعداد عناصر لازم است، `IReadOnlyCollection<T>` کافی است.
- اگر مصرف‌کننده باید به عناصر با Index دسترسی داشته باشد، `IReadOnlyList<T>` مناسب‌تر است.

## 1.5 نکته مهم: IReadOnlyCollection به معنی Immutable بودن نیست

این کد را ببین:

```csharp
public class Order
{
    private readonly List<OrderItem> _items = new();

    public IReadOnlyCollection<OrderItem> Items => _items;
}
```

Property از نوع `IReadOnlyCollection<OrderItem>` است، اما Object واقعی پشت آن همچنان یک `List<OrderItem>` است.

بنابراین مصرف‌کننده‌ای که نوع واقعی Object را می‌داند، ممکن است آن را به List تبدیل کند:

```csharp
var items = (List<OrderItem>)order.Items;
items.Clear();
```

اگر Object واقعاً از نوع `List<OrderItem>` باشد، این Cast موفق می‌شود و List داخلی تغییر می‌کند.

پس `IReadOnlyCollection<T>` به‌تنهایی تضمین نمی‌کند که Object اصلی تغییرناپذیر باشد؛ فقط قراردادی را که از طریق آن Property ارائه شده محدود می‌کند.

## 1.6. استفاده از AsReadOnly

برای جلوگیری از دسترسی مستقیم مصرف‌کننده به List داخلی، می‌توانیم از متد `AsReadOnly()` استفاده کنیم:

```csharp
public class Order
{
    private readonly List<OrderItem> _items = new();

    public IReadOnlyCollection<OrderItem> Items
        => _items.AsReadOnly();
}
```

`AsReadOnly()` یک Wrapper (پوشش فقط‌خواندنی) روی List ایجاد می‌کند. این Wrapper امکان تغییر List را از طریق خودش ارائه نمی‌دهد.

بنابراین مصرف‌کننده نمی‌تواند آن را به `List<OrderItem>` تبدیل کند و از همان مسیر به List داخلی دسترسی پیدا کند.

### نسخه بهینه‌تر: ساخت Wrapper فقط یک بار

اگر Property بارها خوانده شود، بهتر است Wrapper را یک بار بسازیم و نگه داریم:

```csharp
using System.Collections.ObjectModel;

public class Order
{
    private readonly List<OrderItem> _items = new();
    private readonly ReadOnlyCollection<OrderItem> _itemsView;

    public Order()
    {
        _itemsView = _items.AsReadOnly();
    }

    public IReadOnlyCollection<OrderItem> Items => _itemsView;

    public void AddItem(OrderItem item)
    {
        ArgumentNullException.ThrowIfNull(item);
        _items.Add(item);
    }
}
```

در این طراحی:

- `_items` مجموعه اصلی و خصوصی است.
- `_itemsView` نمای فقط‌خواندنی همان مجموعه است.
- `Items` فقط نمای فقط‌خواندنی را منتشر می‌کند.
- خود کلاس می‌تواند از طریق `_items` مجموعه را تغییر دهد.

> [!important] Wrapper یک Snapshot نیست
> نمای حاصل از `AsReadOnly()` به همان List اصلی متصل است. اگر خود کلاس بعداً عنصری به `_items` اضافه کند، مصرف‌کننده نیز آن تغییر را هنگام خواندن `Items` مشاهده می‌کند. بنابراین این Wrapper یک نمای زنده (Live View) است، نه یک کپی ثابت از وضعیت Collection.

## 1.7. آیا عناصر داخل Collection هم فقط‌خواندنی می‌شوند؟

خیر. باید بین دو نوع تغییر تفاوت بگذاریم:

1. تغییر ساختار Collection؛ مانند اضافه یا حذف کردن عنصر.
2. تغییر وضعیت خود عناصر؛ مانند تغییر `Name` یا `Price` یک Object موجود در Collection.

فرض کن:

```csharp
public class OrderItem
{
    public string Name { get; set; } = "";
}
```

و Collection به این صورت منتشر شده باشد:

```csharp
public IReadOnlyCollection<OrderItem> Items
    => _items.AsReadOnly();
```

این کد همچنان می‌تواند مجاز باشد:

```csharp
order.Items.First().Name = "Changed";
```

چون Interface فقط ساختار Collection را محدود کرده است؛ خود `OrderItem` هنوز Mutable است.

اگر نمی‌خواهیم مصرف‌کننده بتواند وضعیت عناصر را هم تغییر دهد، باید طراحی خود `OrderItem` را نیز بررسی کنیم؛ مثلاً از Propertyهای فقط‌خواندنی یا نوع‌های Immutable استفاده کنیم.

## 1.8. تفاوت IReadOnlyCollection با ImmutableList

این دو مفهوم یکسان نیستند:

- `IReadOnlyCollection<T>` یک Interface و قرارداد دسترسی است.
- `ImmutableList<T>` یک Collection تغییرناپذیر است.

برای نمونه:

```csharp
using System.Collections.Immutable;

var original = ImmutableList.Create("Ali", "Reza");

var updated = original.Add("Sara");
```

در این مثال، `original` تغییر نمی‌کند. متد `Add` یک ImmutableList جدید برمی‌گرداند که در `updated` قرار می‌گیرد.

| نوع | مفهوم |
|---|---|
| `List<T>` | Collection قابل‌تغییر |
| `IReadOnlyCollection<T>` | قرارداد دسترسی فقط‌خواندنی به Collection |
| `ReadOnlyCollection<T>` | Wrapper فقط‌خواندنی روی یک Collection موجود |
| `ImmutableList<T>` | Collection تغییرناپذیر؛ عملیات تغییر، نسخه جدید می‌سازند |

> [!warning] هیچ‌کدام از این موارد لزوماً عناصر را Immutable نمی‌کنند.
> حتی یک `ImmutableList<Customer>` می‌تواند Referenceهایی به Customerهای قابل‌تغییر نگهداری کند. تغییر Propertyهای یک Customer همچنان ممکن است، مگر اینکه خود Customer نیز تغییرناپذیر طراحی شده باشد.

## 2 آیا باید از IReadOnlyCollection استفاده کنیم یا IReadOnlyList؟

انتخاب به نیاز مصرف‌کننده بستگی دارد:

- اگر مصرف‌کننده فقط باید بداند چند عنصر وجود دارد و بتواند روی آن‌ها پیمایش کند، `IReadOnlyCollection<T>` انتخاب مناسبی است.
- اگر دسترسی به عنصر با Index بخشی از قرارداد موردنیاز است، `IReadOnlyList<T>` مناسب‌تر است.
- اگر هدف جلوگیری از تغییر Collection داخلی یک Entity است، معمولاً `IReadOnlyCollection<T>` انتخاب کافی و معناداری است.

نباید صرفاً به دلیل اینکه یک Interface امکانات بیشتری دارد، آن را انتخاب کنیم. قرارداد عمومی کلاس بهتر است فقط قابلیت‌هایی را ارائه کند که مصرف‌کننده واقعاً نیاز دارد.

# 3. استفاده هم‌زمان از Private Set و IReadOnlyCollection در طراحی Domain

حالا هر دو مفهوم را در یک مثال کاربردی ترکیب می‌کنیم.

فرض کن در حال طراحی سیستم سفارش یک فروشگاه هستیم:

```csharp
using System.Collections.ObjectModel;

public class Order
{
    private readonly List<OrderItem> _items = new();
    private readonly ReadOnlyCollection<OrderItem> _itemsView;

    public int Id { get; private set; }

    public string Status { get; private set; } = "Pending";

    public IReadOnlyCollection<OrderItem> Items => _itemsView;

    public Order(int id)
    {
        Id = id;
        _itemsView = _items.AsReadOnly();
    }

    public void AddItem(OrderItem item)
    {
        ArgumentNullException.ThrowIfNull(item);

        if (Status == "Paid")
            throw new InvalidOperationException(
                "Cannot modify a paid order.");

        _items.Add(item);
    }

    public void MarkAsPaid()
    {
        if (_items.Count == 0)
            throw new InvalidOperationException(
                "An empty order cannot be paid.");

        if (Status == "Paid")
            throw new InvalidOperationException(
                "Order is already paid.");

        Status = "Paid";
    }
}
```

در این طراحی:

| عضو | نقش |
|---|---|
| `_items` | Field خصوصی و مجموعه اصلی اقلام سفارش |
| `_itemsView` | نمای فقط‌خواندنی مجموعه اصلی |
| `Items` | Property عمومی برای مشاهده اقلام |
| `Id` | Property با `private set` |
| `Status` | Property با `private set` |
| `AddItem` | مسیر کنترل‌شده اضافه کردن قلم |
| `MarkAsPaid` | مسیر کنترل‌شده تغییر وضعیت سفارش |

مصرف‌کننده می‌تواند اطلاعات سفارش را بخواند، اما نمی‌تواند مستقیماً وضعیت سفارش یا ساختار Collection داخلی را تغییر دهد.

این طراحی به حفظ Encapsulation و رعایت Business Rules کمک می‌کند.

# 4. اشتباهات رایج

> [!danger] اشتباه اول: تصور اینکه Private Set یعنی Immutable
> `private set` مانع تغییر Property از بیرون کلاس می‌شود، اما خود کلاس همچنان می‌تواند مقدار آن را در طول عمر Object تغییر دهد.

> [!danger] اشتباه دوم: تصور اینکه IReadOnlyCollection یعنی Collection واقعاً Immutable
> اگر Interface مستقیماً یک List قابل‌تغییر را منتشر کند، مصرف‌کننده ممکن است با Cast به نوع اصلی دسترسی پیدا کند. برای جلوگیری از این موضوع می‌توان از Read-Only Wrapper استفاده کرد.

> [!danger] اشتباه سوم: تصور اینکه IReadOnlyCollection عناصر را هم تغییرناپذیر می‌کند
> این Interface ساختار Collection را از طریق قرارداد خودش محدود می‌کند، نه Propertyهای Objectهای داخل آن را.

> [!danger] اشتباه چهارم: استفاده از Public List برای Collection داخلی Entity
> این کار به سایر بخش‌های برنامه اجازه می‌دهد بدون عبور از قوانین و عملیات کلاس، Collection را تغییر دهند.

> [!danger] اشتباه پنجم: استفاده از Private Set بدون اعتبارسنجی
> اگر متدهای عمومی کلاس بتوانند مقادیر نامعتبر را ذخیره کنند، خصوصی بودن Setter به‌تنهایی از وضعیت Object محافظت نمی‌کند.

# 5. خلاصه و مقایسه نهایی

| مفهوم | مسئولیت اصلی | چیزی که کنترل می‌کند |
|---|---|---|
| `private set` | محدود کردن تغییر Property | چه کسی می‌تواند Property را تغییر دهد |
| `init` | محدود کردن زمان مقداردهی | چه زمانی Property می‌تواند مقدار بگیرد |
| `private readonly List<T>` | محدود کردن جایگزینی Reference فیلد | آیا خود فیلد می‌تواند به List دیگری اشاره کند |
| `IReadOnlyCollection<T>` | ارائه قرارداد فقط‌خواندنی | چه عملیات‌هایی از طریق Interface قابل انجام‌اند |
| `ReadOnlyCollection<T>` | ارائه Wrapper فقط‌خواندنی | جلوگیری از تغییر Collection از طریق Wrapper |
| `ImmutableList<T>` | نگهداری Collection تغییرناپذیر | جلوگیری از تغییر نسخه موجود Collection |

> [!success] نتیجه نهایی
> `private set` و `IReadOnlyCollection<T>` دو ابزار مکمل برای پیاده‌سازی Encapsulation هستند. اولی تغییر یک Property را کنترل می‌کند و دومی نحوه دسترسی به یک Collection را محدود می‌سازد. در طراحی مناسب، کلاس اطلاعات داخلی خود را مستقیماً در اختیار دیگران قرار نمی‌دهد؛ بلکه فقط مسیرهای دسترسی و تغییر موردنیاز را ارائه می‌کند.

## 6. چک‌لیست تسلط

- [ ] می‌توانم تفاوت `public set` و `private set` را توضیح دهم.
- [ ] می‌دانم چرا `private set` به‌تنهایی Immutability ایجاد نمی‌کند.
- [ ] تفاوت `private set` و `init` را می‌دانم.
- [ ] تفاوت Field، Property و Backing Field را می‌دانم.
- [ ] می‌توانم توضیح دهم `IReadOnlyCollection<T>` چه قابلیت‌هایی دارد.
- [ ] تفاوت `IReadOnlyCollection<T>` و `IReadOnlyList<T>` را می‌دانم.
- [ ] می‌دانم چرا برگرداندن مستقیم یک List به‌صورت Interface همیشه محافظت کامل ایجاد نمی‌کند.
- [ ] تفاوت `AsReadOnly()`، `IReadOnlyCollection<T>` و `ImmutableList<T>` را می‌دانم.
- [ ] می‌توانم یک Entity طراحی کنم که Collection داخلی آن از بیرون قابل تغییر مستقیم نباشد.
