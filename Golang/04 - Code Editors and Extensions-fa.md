---
title: Code Editorها و Extensionها
lang: fa
dir: rtl
chapter: 4
section: Tooling و Environment
tags:
  - golang
  - go
  - vscode
  - tooling
created: 2026-11-15
---

> [!abstract] فصل ۰۴ — Tooling و Environment
> Go **هیچ IDE اجباری ندارد** — فقط دو دستور (`gofmt` و `go vet`) که هر editorی آن‌ها را سیم‌کشی می‌کند. با این حال، **VS Code** با extension مربوط به Go رایج‌ترین راه‌اندازی است، و **GoLand** گزینهٔ کامل است.

# ۰۴ — Code Editorها و Extensionها

## Integrated development environmentها (IDE)

| Editor | نظر |
| ------ | ------- |
| **Sublime Text** | ⚠️ توصیه نمی‌شود — نیاز به سیم‌کشی دستی plugin برای Go دارد |
| **GoLand** (JetBrains) | ✅ IDE کامل: refactoring، debugger، test runner، ابزارهای دیتابیس |
| **VS Code** | ✅ توصیه‌شده — code editor **+ AI code editor**، رایگان، بازار عظیم extension |

> [!tip] چرا VS Code برنده است
> extension رسمی **Go** به‌طور خودکار `gopls` (Go language server)، `dlv` (debugger) و `gofmt` را نصب می‌کند. completion، rename، *Find all references*، testها با لینک **Run test** بالای هر تابع، و نتیجهٔ inline تست‌ها را می‌گیرید.

## Extensionهای توصیه‌شده

> [!example] Extensionهایی که هزینه‌شان را جبران می‌کنند
> | Extension | چرا |
> | --------- | --- |
> | **Go** | language server، debugging، testing، formatting — آن ضروری |
> | **Error Lens** | خطای compile را **روی همان خط** نشان می‌دهد، نه فقط در Problems |
> | **GitLens** | blame، history و diff روی هر خط |
> | **REST Client** | فایل‌های `.http` برای صدا زدن endpointها بدون ترک editor |
> | **Docker** | container imageها، Dockerfileها و فایل‌های compose |
> | **Go Doc** | پرش مستقیم به مستندات رسمی از یک symbol |
> | **Code Runner** | اجرای فایل فعلی با یک کلید |
> | **Go Asm** | syntax highlighting برای **assembly** در Go (فایل‌های `.s`) |
> | **CodeSnap** | اسکرین‌شات‌های زیبا از قطعه‌کدها برای مستندسازی |

## extension مربوط به Go واقعاً چه چیزی به شما می‌دهد

```jsonc
// .vscode/settings.json — a sane baseline
{
  "go.formatTool": "gofmt",       // the community standard, non-configurable on purpose
  "go.lintTool": "staticcheck",   // stricter than go vet
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": { "source.organizeImports": "explicit" },
  "go.testFlags": ["-v", "-race"]
}
```

> [!info] قرارداد tooling
> Go عمداً tooling را **در toolchain** نگه می‌دارد، نه در editor. `gofmt`، `go vet`، `go test`، `go doc` و `gopls` همه از ترمینال اجرا می‌شوند، پس یک کاربر VS Code، یک کاربر GoLand و یک کاربر Vim نتایج **یکسانی** می‌گیرند.

## Debugging درون editor

> [!example] Run → Start Debugging (`F5`)
> extension یک launch configuration می‌سازد و **`dlv`**، یعنی debugger مربوط به Delve را شروع می‌کند:
>
> ```jsonc
> // .vscode/launch.json
> {
>   "version": "0.2.0",
>   "configurations": [
>     {
>       "name": "Launch Package",
>       "type": "go",
>       "request": "launch",
>       "mode": "auto",
>       "program": "${workspaceFolder}"
>     }
>   ]
> }
> ```
>
> از **Run and Debug** در activity bar استفاده کنید، یا اگر `go run` را ترجیح می‌دهید از **Run the project in terminal**.

> [!warning] `goPath` باید پیش از debugging تنظیم شده باشد
> اگر Delve گزارش داد که package را پیدا نمی‌کند، `GOPATH` را در OS خود تنظیم کنید (ببینید [[07 - Workspace, GOROOT and GOPATH]]) و debugger adapter را یک‌بار نصب کنید:
> `go install github.com/go-delve/delve/cmd/dlv@latest`
> مرجع: [Setting GOPATH](https://go.dev/wiki/SettingGOPATH) · [VS Code Go debugging](https://github.com/golang/vscode-go/blob/master/docs/debugging.md#getting-started)

---

**قبلی:** [[03 - Installing Go and Project Setup]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Ecosystem Packages]]

#go/tooling/editor
