---
title: Code Editors and Extensions
chapter: 4
section: Tooling and Environment
tags:
  - golang
  - go
  - vscode
  - tooling
created: 2026-11-15
---

> [!abstract] Chapter 04 — Tooling and Environment
> Go has **no required IDE** — only two commands (`gofmt` and `go vet`) that every editor wires up. Still, **VS Code** with the Go extension is the most common setup, and **GoLand** is the full-blown alternative.

# 04 — Code Editors and Extensions

## Integrated development environments (IDE)

| Editor | Verdict |
| ------ | ------- |
| **Sublime Text** | ⚠️ Not recommended — needs manual plugin wiring for Go |
| **GoLand** (JetBrains) | ✅ Full IDE: refactoring, debugger, test runner, database tools |
| **VS Code** | ✅ Recommended — code editor **+ AI code editor**, free, huge extension market |

> [!tip] Why VS Code wins
> The official **Go extension** installs `gopls` (the Go language server), `dlv` (the debugger) and `gofmt` automatically. You get completion, rename, *Find all references*, tests with a **Run test** link above each function, and inline test results.

## Recommended extensions

> [!example] Extensions that pay for themselves
> | Extension | Why |
> | --------- | --- |
> | **Go** | Language server, debugging, testing, formatting — the essential one |
> | **Error Lens** | Shows the compile error **on the line**, not only in Problems |
> | **GitLens** | Blame, history and diff on every line |
> | **REST Client** | `.http` files to call your endpoints without leaving the editor |
> | **Docker** | Container images, Dockerfiles and compose files |
> | **Go Doc** | Jump straight to official documentation from a symbol |
> | **Code Runner** | One-key execution of the current file |
> | **Go Asm** | Syntax highlighting for Go **assembly** (`.s` files) |
> | **CodeSnap** | Beautiful screenshots of code snippets for documentation |

## What the Go extension actually gives you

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

> [!info] The tooling contract
> Go deliberately keeps the tooling **in the toolchain, not in the editor**. `gofmt`, `go vet`, `go test`, `go doc` and `gopls` all run from the terminal, so a VS Code user, a GoLand user and a Vim user get **identical** results.

## Debugging inside the editor

> [!example] Run → Start Debugging (`F5`)
> The extension generates a launch configuration and starts **`dlv`**, the Delve debugger:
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
> Use **Run and Debug** in the activity bar, or **Run the project in terminal** if you prefer `go run`.

> [!warning] `goPath` must be set before debugging
> If Delve reports that it cannot find the package, set `GOPATH` in your OS (see [[07 - Workspace, GOROOT and GOPATH]]) and install the debugger adapter once:
> `go install github.com/go-delve/delve/cmd/dlv@latest`
> Reference: [Setting GOPATH](https://go.dev/wiki/SettingGOPATH) · [VS Code Go debugging](https://github.com/golang/vscode-go/blob/master/docs/debugging.md#getting-started)

---

**Prev:** [[03 - Installing Go and Project Setup]] · **Index:** [[00 - Index]] · **Next:** [[05 - Ecosystem Packages]]

#go/tooling/editor
