---
title: Windows Applications
chapter: 1
section: Platform and Paradigms
tags:
  - csharp
  - platform
  - winforms
created: 2026-11-14
---

> [!abstract] Chapter 01 — Platform and Paradigms
> Building a **graphical user interface** with Windows Forms: the **form**, the **family of controls**, and the **lifecycle events** of a window.

# 01 — Windows Applications

## Creating a graphical interface

A Windows desktop application replaces the console with a **window**: the user clicks, types and drags instead of typing commands. Four topics come first (the original list was in Persian):

- **Getting to know the Form** — the window itself.
- **Getting to know the families of controls**
  - **Simple controls** — buttons, labels, text boxes, check boxes.
  - **Grouping controls** — panels, group boxes, tab controls: they contain other controls.
  - **Extending controls** — menus and tool bars that add commands to the application.

## Form anatomy

| Piece | What it is |
| ----- | ---------- |
| **Form class** | The `System.Windows.Forms.Form` type — your window is a **class that inherits from `Form`**. |
| **Form Designer class** | The designer-generated partial class (`Form1.Designer.cs`) that declares and positions the controls. |
| **Resources** | Images, icons, strings and other assets stored in `.resx` files and loaded at runtime. |

> [!info] The form is just a class
> Everything you learned about classes, inheritance and events applies here. A form is a class that inherits `Form`, and every visual control is a **field** of that class.

## Showing a form

There are two ways to display a form from code:

| Method | Behaviour |
| ------ | --------- |
| `Show()` | **Modeless** — the caller keeps running; several windows can be open at the same time. |
| `ShowDialog()` | **Modal** — the caller blocks until the window is closed; it returns a `DialogResult`. |

```csharp
var details = new DetailsForm();

details.Show();          // modeless: code continues immediately

if (details.ShowDialog() == DialogResult.OK)   // modal: blocks until closed
{
    ReloadGrid();
}
```

## Important events

> [!example] The event lifecycle of a form
> - **`Load`** — the form is being created and its controls are available.
> - **`Activated`** — the form receives focus (it becomes the active window).
> - **`Deactivate`** *(spelled `Disactivated` in the source)* — the form loses focus.
> - **`FormClosing`** *(spelled `FromClosing` in the source)* — the form is about to close; the last chance to cancel.
> - **`KeyDown`** *(spelled `KeDown` in the source)* — a key was pressed while the form has focus.
> - **`KeyUp`** — the key was released.
> - **`KeyPress`** — a **character** key was pressed (digits and letters, not function keys).
> - **`MouseEvent`** — the family of mouse events: `MouseDown`, `MouseUp`, `MouseMove`, `MouseEnter`, `MouseLeave`.

> [!tip] Load vs constructor
> Use the **constructor** for fields and dependencies; use **`Load`** when the code needs the window to exist (for example binding data to a grid whose handle is created).

---

**Index:** [[00 - Index]] · **Next:** [[02 - Programming Paradigms]]

#csharp/platform
