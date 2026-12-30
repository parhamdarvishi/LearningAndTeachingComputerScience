
> [!abstract] هدف این یادداشت
> در این یادداشت یاد می‌گیریم چگونه با `private set` تغییر یک Property را کنترل کنیم 

# 1. Private Set

## 1.1. چه مشکلی را حل می‌کند؟

فرض کن کلاس حساب بانکی را به این شکل نوشته‌ایم:

```csharp
public class BankAccount
{
    public decimal Balance { get; set; }
}
```

در این طراحی هر کدی که به یک نمونه از `BankAccount` دسترسی داشته باشد، می‌تواند موجودی آن را مستقیماً تغییر دهد:

```csharp
var account = new BankAccount();

account.Balance = 1000;
account.Balance = -5000;
```

این وضعیت خطرناک است؛ چون کلاس نمی‌تواند تضمین کند که موجودی همیشه مطابق قوانین حساب بانکی تغییر می‌کند. برای مثال، موجودی نباید با یک انتساب تصادفی منفی شود و برداشت نباید بیشتر از موجودی باشد.

## 1.2. Private Set چیست؟

در C# می‌توان برای Accessorهای یک Property سطح دسترسی جداگانه تعیین کرد:

```csharp
public class BankAccount
{
    public decimal Balance { get; private set; }
}
```

در این مثال:

- `public get` یعنی کدهای بیرون کلاس می‌توانند مقدار `Balance` را بخوانند.
- `private set` یعنی فقط کدهای داخل همان کلاس می‌توانند مقدار `Balance` را تغییر دهند.

```csharp
var account = new BankAccount();

Console.WriteLine(account.Balance); // مجاز
account.Balance = 500;              // خطای کامپایل
```

اما خود کلاس می‌تواند مقدار Property را تغییر دهد:

```csharp
public class BankAccount
{
    public decimal Balance { get; private set; }

    public void Deposit(decimal amount)
    {
        if (amount <= 0)
            throw new ArgumentOutOfRangeException(nameof(amount));

        Balance += amount;
    }
}
```

در این طراحی، مصرف‌کننده نمی‌تواند موجودی را مستقیماً تغییر دهد و باید از عملیات تعریف‌شده توسط کلاس استفاده کند.

> [!important] نکته اصلی
> `private set` به معنی «فقط قابل خواندن بودن برای همه» نیست؛ بلکه یعنی Setter فقط از داخل همان نوعی که Property در آن تعریف شده قابل دسترسی است. کلاس‌های مشتق‌شده نیز به Setter خصوصی کلاس پایه دسترسی ندارند.

## 1.3. تفاوت Private Set با Private Field

**Field** متغیری است که مستقیماً به‌عنوان عضو یک Class یا Struct تعریف می‌شود و می‌تواند اطلاعات آن را نگهداری کند.

```csharp
public class Customer
{
    private int _age; // Field

    public int Age
    {
        get => _age;
        private set => _age = value;
    }
}
```

در این مثال:

- `_age` یک `private field` است و مقدار سن را نگهداری می‌کند.
- `Age` یک Property است و دسترسی کنترل‌شده به آن مقدار را فراهم می‌کند.
- `get` مقدار Field را برمی‌گرداند.
- `private set` تغییر مقدار را به داخل کلاس محدود می‌کند.

در بیشتر موارد می‌توان همین طراحی را ساده‌تر نوشت:

```csharp
public class Customer
{
    public int Age { get; private set; }
}
```

در این حالت کامپایلر یک **Backing Field** مخفی برای نگهداری مقدار Property ایجاد می‌کند. Backing Field یعنی فیلدی که مقدار یک Property را در پشت صحنه ذخیره می‌کند.

> [!tip] چه زمانی Field جداگانه تعریف کنیم؟
> وقتی به کنترل یا منطق خاصی در سطح ذخیره‌سازی مقدار نیاز داریم، تعریف Field جداگانه مفید است. برای Propertyهای ساده، Auto-Property معمولاً خواناتر است.

## 1.4. تفاوت Private Set با Init

این دو شبیه هم هستند، اما هدف و رفتار یکسانی ندارند.

### Private Set

```csharp
public class Customer
{
    public string Name { get; private set; }

    public void Rename(string newName)
    {
        Name = newName;
    }
}
```

کد بیرونی نمی‌تواند `Name` را تغییر دهد، اما خود کلاس می‌تواند در طول عمر Object آن را تغییر دهد.

### Init

```csharp
public class Customer
{
    public string Name { get; init; } = "";
}
```

مقدار `Name` را می‌توان هنگام ساخت Object تعیین کرد:

```csharp
var customer = new Customer
{
    Name = "Ali"
};
```

اما پس از پایان مرحله مقداردهی اولیه، انتساب معمولی از بیرون مجاز نیست:

```csharp
customer.Name = "Reza"; // خطای کامپایل
```

| ویژگی | `private set` | `init` |
|---|---|---|
| خواندن از بیرون | بله | بله |
| مقداردهی در Object Initializer از بیرون | خیر | بله |
| تغییر از داخل کلاس پس از ساخته‌شدن Object | بله | فقط در محدوده مجاز `init`، مانند Constructor و Init Accessor |
| تغییر معمولی از بیرون پس از ساخت | خیر | خیر |
| کاربرد رایج | کنترل تغییرات توسط خود کلاس | تعیین مقدار اولیه و جلوگیری از انتساب مجدد معمولی |

> [!warning] `init` به‌تنهایی Immutable بودن کامل Object را تضمین نمی‌کند.
> `init` فقط زمان مجاز انتساب به آن Property را محدود می‌کند. اگر Property به یک List قابل‌تغییر اشاره کند، محتوای آن List ممکن است همچنان تغییر کند.

## 1.5. Private Set به‌تنهایی قوانین کلاس را تضمین نمی‌کند

محدود کردن Setter کافی نیست؛ متدهای عمومی کلاس هم باید قوانین را رعایت کنند.

این طراحی هنوز مشکل دارد:

```csharp
public class BankAccount
{
    public decimal Balance { get; private set; }

    public void SetBalance(decimal amount)
    {
        Balance = amount;
    }
}
```

با وجود `private set`، متد `SetBalance` اجازه می‌دهد هر مقداری در موجودی ذخیره شود. پس باید به‌جای ارائه یک راه عمومی و بدون قاعده برای تغییر مقدار، عملیات معنادار و اعتبارسنجی‌شده تعریف کنیم:

```csharp
public class BankAccount
{
    public decimal Balance { get; private set; }

    public void Deposit(decimal amount)
    {
        if (amount <= 0)
            throw new ArgumentOutOfRangeException(nameof(amount));

        Balance += amount;
    }

    public void Withdraw(decimal amount)
    {
        if (amount <= 0)
            throw new ArgumentOutOfRangeException(nameof(amount));

        if (amount > Balance)
            throw new InvalidOperationException("Insufficient funds.");

        Balance -= amount;
    }
}
```

> [!important] اصل طراحی
> هدف فقط جلوگیری از انتساب مستقیم نیست؛ هدف این است که تمام مسیرهای تغییر وضعیت، قوانین کسب‌وکار (Business Rules) را رعایت کنند.

## 1.6. موارد استفاده از Private Set

`private set` زمانی مفید است که سایر بخش‌های برنامه باید بتوانند مقدار یک Property را بخوانند، اما تغییر آن باید تحت کنترل خود کلاس باشد.

نمونه‌های رایج:

- `Order.Status`: وضعیت سفارش باید از طریق عملیات مشخصی مانند `Pay` یا `Cancel` تغییر کند.
- `BankAccount.Balance`: موجودی باید از طریق `Deposit` و `Withdraw` تغییر کند.
- `Customer.Id`: شناسه نباید از بیرون به‌صورت دلخواه تغییر کند.
- `Order.TotalPrice`: مبلغ کل باید بر اساس اقلام سفارش محاسبه شود.
- `CreatedAt`: تاریخ ایجاد نباید بعداً به‌صورت تصادفی تغییر کند.

در Entityهای طراحی‌شده با رویکرد Domain-Driven Design، این الگو کمک می‌کند خود Entity مسئول حفظ وضعیت معتبرش باشد.

