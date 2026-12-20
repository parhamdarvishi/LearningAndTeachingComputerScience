---
title: AI Agent Framework
lang: fa
dir: rtl
chapter: 7
section: Frameworkها
tags:
  - ai-agents
  - agents
  - frameworks
  - autogen
  - langgraph
  - llamaindex
  - autogpt
created: 2026-12-20
---

> [!abstract] فصل ۰۷ — Frameworkها
> چهار framework برای ساختن agent: **AutoGen**، **LangGraph**، **LlamaIndex** و **AutoGPT**.

# ۰۷ — AI Agent Framework

## AutoGen

یک framework برای ساختن applicationهای multi-agent با استفاده از LLM. پلتفرمی انعطاف‌پذیر و قدرتمند برای ساختن AI systemهای پیچیده ارائه می‌دهد. Table 2.1 ویژگی‌های اصلی AutoGen را توصیف می‌کند.

این گزینه‌های اجرای انعطاف‌پذیر AutoGen را برای طیف گسترده‌ای از applicationها، از chatbotهای ساده تا دستیارهای کدنویسی پیچیده، مناسب می‌کند. AutoGen به‌ویژه برای applicationهایی که به problem-solving مشارکتی، توسعهٔ تعاملی و task management پویا نیاز دارند مناسب است.

## LangGraph

یک framework برای applicationهای multi-actor با استفاده از LLMها. این بر ساختن workflowهای agent و multi-agent تمرکز دارد و تأکید ویژه‌ای بر cycleها، controllability و persistence دارد. معماری منحصربه‌فرد graphمحور LangGraph workflowهای پویا و سازگار را ممکن می‌کند که می‌توانند فرایندهای تصمیم‌گیری پیچیده را اداره کنند؛ این آن را برای کاربردهایی که نیازمند problem-solving تکرارشونده، منطق حلقه‌ای و استدلال پیچیده‌اند ایدئال می‌سازد (Table 2.2).

## LlamaIndex

یک framework برای applicationهایی که بر language modelها ساخته شده‌اند. ابزارهای قوی برای ingestion، ساخت‌یافتن و بازیابی داده فراهم می‌کند و آفرینش applicationهایی را ممکن می‌سازد که از datasetهای بزرگ بهره می‌برند. موتورهای query و chat در LlamaIndex راه‌های قدرتمندی برای تعامل با فرایند indexed و بازیابی اطلاعات مرتبط از منابع دادهٔ گوناگون ارائه می‌دهند (Table 2.3).

## AutoGPT

یک framework که از یک LLM برای ساختن GenAI Agentهای خودمختار استفاده می‌کند. AutoGPT به‌دلیل توانایی‌اش در عمل مستقل و تکمیل وظایف با حداقل مداخلهٔ انسانی برجسته است. این framework طیف گسترده‌ای از کاربردها، از جمله research، analysis، access و code execution را پشتیبانی می‌کند و آن را برای applicationهای پیچیده چندکاره و سازگار می‌سازد.

بعد، مقایسهٔ کنار‌به‌کنار: [[008- Comparative Analysis of AI Agent Frameworks]].

---

**قبلی:** [[006- The Seven-Layer AI Agent Architecture]] · **بعدی:** [[008- Comparative Analysis of AI Agent Frameworks]] · **فهرست:** [[00 - Index]]

#ai-agents/frameworks