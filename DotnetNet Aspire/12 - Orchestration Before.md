---
title: Orchestration Before
chapter: 12
section: Orchestration
tags:
  - dotnet-aspire
  - orchestration
  - visual-studio
  - launch-settings
created: 2026-11-15
---

> [!abstract] Chapter 12 — Orchestration
> The “**before**” picture: multiple startup projects, `launchSettings.json`, manual ports and manual start order.

# 12 — Orchestration Before

## 🟧 How it used to be done

> [!quote] From the deck
> **Solution → WebfrontEnd → Property Pages → Startup Project → Multiple startup projects**
> plus hand-edited `launchSettings.json` on every project.

```json
// launchSettings.json (one file per project)
{
  "profiles": {
    "MyWebApi": {
      "commandName": "Project",
      "launchBrowser": false,
      "applicationUrl": "https://localhost:7130;http://localhost:5228"
    },
    "WebfrontEnd": {
      "commandName": "Project",
      "launchBrowser": true,
      "applicationUrl": "https://localhost:7107"
    }
  }
}
```

## 🟧 The manual checklist

| Step | Where | Pain |
| ---- | ----- | ---- |
| Choose *Multiple startup projects* | Solution property pages | not shared with the team (`.suo`) |
| Pick **start order** by hand | your brain / a wiki page | wrong order → connection refused |
| Fix ports | every `launchSettings.json` | port clashes across projects |
| Copy connection strings | `appsettings.json` | drift between machines |
| Start containers | Docker Desktop, separately | easy to forget |
| Watch logs | multiple console windows | no correlation between them |

```text
 B E F O R E                       ┌─ Start order is implicit and manual ─┐
 ─────────                         │ 1. postgres?  2. api?  3. web?      │
   VS  ──► MyWebApi   (port 7130)  └─────────────────────────────────────┘
   VS  ──► WebfrontEnd(port 7107)        ^ you have to remember it
   VS  ──► container? (by hand)
   VS  ──► logs in 3 windows
```

> [!warning] It works — until it doesn’t
> Nothing here is *wrong*. It is simply **per-developer state**: stored in project files, in your head, and in a README. Multiply it by five services and two databases and onboarding a new teammate takes a day.

> [!info] The deck places this slide before the Aspire one on purpose
> Chapter 13 replaces this entire checklist with a single C# file in the AppHost, which is exactly the "after" photo in the slide pair.

---

**Prev:** [[11 - Integrating the Developer Dashboard]] · **Next:** [[13 - Orchestration with .NET Aspire]]

#dotnet-aspire/orchestration
