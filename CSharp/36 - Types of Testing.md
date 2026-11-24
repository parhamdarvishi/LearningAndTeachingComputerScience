---
title: Types of Testing
chapter: 36
section: Testing, Delegates and SOLID
tags:
  - csharp
  - testing
created: 2026-11-14
---

> [!abstract] Chapter 36 — Testing, Delegates and SOLID
> The **six levels of testing** — from a single method to the whole user experience.

# 36 — Types of Testing

## Unit

> [!quote] Definition
> Tests the **smallest unit of code**, typically a method or function. Unit testing is performed on a unit of code **isolated from its dependencies by mocking them** if needed.
>
> Each unit should have **multiple tests**: some with **typical inputs** and expected outputs, some with **extreme input values** to test boundaries, and some with **deliberately wrong inputs** to test exception handling.

```csharp
[TestClass]
public class CustomerTests
{
    [TestMethod]
    public void FullName_WhenFirstAndLastNameSet_ReturnsCombinedName()   // typical
    {
        // Arrange
        var customer = new Customer { FirstName = "Bilbo", LastName = "Baggins" };

        // Act
        string actual = customer.FullName;

        // Assert
        Assert.AreEqual("Bilbo Baggins", actual);
    }
}
```

## Integration

> [!quote] Definition
> Tests if the **smaller units and larger components work together as a single piece of software**. Sometimes involves **integrating with external components** for which you do not have the source code.

## System

> [!quote] Definition
> Tests the **whole system environment** in which your software will run.

## Performance

> [!quote] Definition
> Tests the **performance** of your software — for example, your code must return a web page full of data to a visitor in **under 20 milliseconds**.

## Load

> [!quote] Definition
> Tests **how many requests** your software can handle **simultaneously while maintaining the required performance** — for example, **10,000 concurrent visitors** to a website.

## User Acceptance

> [!quote] Definition
> Tests if **users can happily complete their work** using your software. *(Reference: page 186 of the source PDF.)*

## The pyramid

```text
        ▲  User Acceptance      slow, few, expensive
       ▲▲▲  System
      ▲▲▲▲▲  Integration
    ▲▲▲▲▲▲▲▲  Unit                fast, many, cheap
```

| Level | Scope | Speed | Who writes it |
| ----- | ----- | ----- | ------------- |
| Unit | one method / class | milliseconds | developers |
| Integration | several components + external systems | seconds | developers |
| System | the deployed application | minutes | QA / developers |
| Performance | timing under expected load | benchmark | QA / performance engineers |
| Load | timing under peak load | hours | QA / ops |
| UAT | business workflows | days | the customer |

> [!tip] Test behaviour, not implementation
> A good unit test asserts **what the method promises**, not *how* it does it. Tests coupled to internals break on every refactoring — and then people delete the tests.

> [!info] Related
> [[39 - SOLID Principles]] explains why testability is a *design* property. [[38 - Runtime vs Compile Time]] explains when a test can catch a bug.

---

**Prev:** [[35 - Packages, virtual and override]] · **Next:** [[37 - Delegates, Func and Action]]

#csharp/testing
