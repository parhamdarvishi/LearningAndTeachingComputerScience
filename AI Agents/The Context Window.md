---
title: The Context Window
section: Concepts
tags:
  - ai-agents
  - llm
  - context-window
  - tokens
  - prompt-caching
created: 2026-12-20
---

> [!abstract] The Context Window
> The context window is the **only working memory a model has** — and it is a *budget*, not a bucket. This note covers what fills it, how it overflows, and how to engineer it.

# The Context Window

## The model forgets you instantly

An LLM API call is **stateless**. When the reply comes back, the model keeps nothing — no memory of you, your name, or what it just said.

Chat apps feel continuous because the **app** stores the conversation and resends all of it with every new message.

> [!important] Key idea
> The context window is the only working memory a model has: the **maximum number of tokens** one request (input + output) may contain.

## What fills the window

Every request is assembled from pieces: the **system prompt** (rules and persona), **tool definitions**, the **chat history**, any retrieved documents, the new user message — and room reserved for the **reply**.

Current frontier models offer roughly **200k to 1M+ tokens**. That sounds huge until tool schemas, long documents and agent transcripts start piling in.

> [!tip] Output counts too
> If the window is 200k and you reserve 8k for `max_tokens`, only 192k is left for input.

## Every turn, the prompt gets longer

Turn 1 sends 1 message, turn 20 sends 20 — plus every tool result an agent fetched along the way. History grows **linearly**, and so does the bill.

Because each turn resends all earlier tokens, the **total** tokens processed over a conversation grow roughly **quadratically**.

> [!warning] Watch out
> A single 40-page PDF or a verbose tool result (raw HTML, full JSON) can eat tens of thousands of tokens in one go.

## The window overflows

Eventually the prompt no longer fits. The API rejects the call with a `context_length_exceeded` error, or a framework silently drops the oldest messages — including, sometimes, the one where the user told you their name.

Either way, quality falls off a cliff without anyone noticing at first.

> [!danger] Silent truncation is worse than an error
> The agent keeps going, just with amnesia.

## Even when it fits: lost in the middle

Long windows are not read evenly. Models recall the **start** and the **end** of a prompt best; facts buried in the middle of a huge context are missed more often.

More context also means slower **time-to-first-token** and more chances to get distracted by irrelevant text.

> [!important] Key idea
> Treat context as a **scarce budget**. The best prompt is the **smallest** one that contains everything needed.

## Compress: sliding window + summary

Keep the last few turns verbatim and replace older ones with a running summary written by a cheap, fast model. Facts survive; filler doesn’t.

Trim tool output too: return the 5 relevant rows, not the whole table. Agent frameworks call this **context compaction**.

> [!tip] Pin what must never be lost
> Pin the facts that must never be lost (user name, goal, constraints) in the system prompt or a memory store, not in the scrolling history.

## Prompt caching: pay once for the prefix

Most of every request is identical: system prompt, tool schemas, earlier history. Providers (Azure OpenAI, Anthropic, Google) can cache the processed prefix so the next call reuses it.

Cached input tokens are billed at a large discount and skip most of the prefill work, so time-to-first-token drops sharply.

> [!tip] Order matters
> Put stable content **first** and changing content **last**. One edited character early in the prompt invalidates the cache for everything after it.

## Context engineering in one picture

The app is the real memory manager. On every turn it chooses which pieces go into the window: the rules, the tools, a compressed history, fresh data, and room for the answer.

Doing this well has a name: **context engineering**. RAG, memory stores and agents are all tools for putting the **right** tokens in the window.

> [!info] Up next
> Next: **embeddings and RAG** — fetching just the relevant paragraphs from millions of documents.

---

**Index:** [[00 - Index]]

#ai-agents/concepts/context-window