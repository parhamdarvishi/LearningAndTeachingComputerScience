---
title: Generative AI
chapter: 1
section: Foundations
tags:
  - generative-ai
  - foundations
  - llm
  - definition
created: 2026-12-18
---

> [!abstract] Chapter 1 — Foundations
> Generative AI is the branch of AI that **creates something new** — text, images, music, code — where traditional AI only **predicts** something about the data it is given. It is an **evolution of deep learning**, and its most visible face today is the **large language model (LLM)** — the engine behind products like ChatGPT.

# 1 — Generative AI

## The one-sentence definition

> [!quote] Verbatim
> **Generative AI** fundamentally differs from other types of AI, as it is about **creating something new** that is not modified or copied from its training data. Whereas traditional AI **makes predictions based on input data**, generative models **create new things by predicting the next set of words** based on their ability to generate and understand the semantics of the real world.

| | Traditional AI | Generative AI |
| --- | -------------- | ------------- |
| Core act | **Predict / classify** (is this spam? what will the price be?) | **Generate** (write this email, draw this logo, complete this function) |
| Output | a **label** or a **number** — from a fixed, small set | a **new artifact** — from an effectively unbounded set |
| Relationship to training data | learned a **boundary** between classes | learned the **distribution** of the data, and samples from it |
| Example | spam filter, fraud score, churn prediction | ChatGPT, Copilot, DALL·E, Midjourney, Suno |

> [!tip] Mental model
> Traditional AI answers *“**which** class is this?”*. Generative AI answers *“**what** comes next?”* — and it answers it again and again, one token at a time, until the whole text, image or code file exists.

## It can generate new content in various outputs

| Area | What is generated | Typical models / products | Where it is useful |
| ---- | ----------------- | ------------------------- | ------------------ |
| **Text / language** | chat answers, summaries, translations, emails | GPT, Claude, Gemini, Llama | assistants, RAG, content generation, customer support |
| **Images** | illustrations, photos, logos, diagrams | DALL·E, Midjourney, Stable Diffusion | design, marketing, concept art |
| **Code** | functions, tests, migrations, explanations | GitHub Copilot, Codex-style models | developer productivity, refactoring, reviews |
| **Audio / voice** | music, speech, sound effects | Suno, ElevenLabs, MusicLM | narration, podcasts, game audio |
| **Video / 3D** | clips, avatars, 3D assets | Sora-style models, Runway | film, simulation, prototyping |

> [!info] The sky is the limit — but the **training data is the ceiling**
> Generative AI does **not understand** content the way humans do. It uses **patterns in the data** (part of its training set) to generate new, *similar* data. The **quality and relevance of the generated content are directly correlated to the quality and relevance of the training data**.

> [!example] Garbage in, confident garbage out
> Train on 10 years of bug reports written in a specific tone → you get a model that writes bug reports in that exact tone. Train on data that contains bias, outdated facts or outright errors → the generated output inherits **all of them**, and it will present them **confidently**.

```text
             what the model really learned
      ┌────────────────────────────────────────────┐
      │  patterns + probabilities, not "truth"     │
      └────────────────────────────────────────────┘
            ▲                                  ▲
            │                                  │
      training data  ───────────────►  generated content
            ▲                                  │
            │                                  │
      quality & relevance ─────────────► quality & relevance
                (same axis, both ends)
```

## Generative AI is an evolution of DL

> [!quote] Verbatim
> Generative AI is an **evolution of DL**. Many incorrectly assume that **ChatGPT is generative AI**. ChatGPT is a **web application** that uses generative AI at its **simplest level**. The rise and popularity of ChatGPT exposed many folks to generative AI, and the power of the other generative models called **large language models (LLMs)** is, as the name suggests, related to language.

```text
   AI  ──►  ML  ──►  DL  ──►  Generative AI  ──►  LLMs  ──►  ChatGPT
   ▲           ▲          ▲            ▲                    ▲
   │           │          │            │                    │
   broad     learns       neural     creates              web app
   field      from data   networks   new things           on top
```

> [!warning] ChatGPT ≠ Generative AI
> ChatGPT is a **product** — a web application around a model. Generative AI is a **family of techniques** (and a family of models) much larger than one chat site. Mixing the two up leads to the classic wrong conclusions: *“generative AI is just a chatbot”*, *“it only writes text”*, *“it's one vendor's product”*.

## The three generation areas, at a glance

> [!quote] Table 1.1 — key generative AI models, grouped by generated area type
> | AI area | Example models / families |
> | ------- | ------------------------- |
> | **Language generation** | GPT (OpenAI), Claude (Anthropic), Gemini (Google), Llama (Meta), Mistral |
> | **Image generation** | DALL·E, Midjourney, Stable Diffusion, Imagen |
> | **Code generation** | GitHub Copilot, Codex-style models, Code Llama |

> [!info] One architecture, many outputs
> Modern generative models — text, image and code alike — are built on the **Transformer architecture** (see [[003-Deep Learning]]). That is why a single mental model («predict the next piece of output, then feed it back in») explains almost everything in this folder.

## How it actually generates — the loop

```text
 prompt: "Explain what the cat sat on."
          │
          ▼
   ┌─────────────────────────────┐
   │  tokenize → numbers         │
   └──────────────┬──────────────┘
                  ▼
   ┌─────────────────────────────┐      ┌───────────────────────┐
   │  model: probability for     │─────►│  pick the next token  │
   │  every possible next token  │      └──────────┬────────────┘
   └─────────────────────────────┘                 │ append & repeat
                  ▲                                │
                  └────────────────────────────────┘
```

> [!example] Predicting “the next set of words”
> Ask a model *“The capital of France is …”*. It does not look up a table; it **scores every token in its vocabulary** for being the next one («Paris» scores highest), picks one, appends it, and repeats — that is why the same model can write a poem, a SQL query or a translation: they are all the same **next-token prediction** loop over different training data.

> [!tip] Temperature in one line
> The sampling is tunable: near **0** the top token almost always wins (focused, repeatable — good for extraction and code); around **1** lower-ranked tokens get real chances (varied, creative — good for brainstorming).

## What Generative AI is *not*

> [!danger] Three common misconceptions
> - ❌ **“It's a search engine.”** It does not retrieve a stored answer — it **computes** the next token from learned weights (and can be confidently wrong → *hallucinate*).
> - ❌ **“It thinks like a human.”** It models **semantics statistically** — patterns in data — not meaning the way a person understands it.
> - ❌ **“It's just ChatGPT.”** ChatGPT is one **web application** on top of one family of models; generative AI spans language, image, code, voice and video.

![[../Attachments/GenAIOverview.png]]

## Where this goes

> [!info] Next
> The foundation everything in this folder is built on → [[002-Machine Learning]] · then [[003-Deep Learning]] · then [[004-AI Model]].

---

**Index:** [[00 - Index]] · **Next:** [[002-Machine Learning]]

#generative-ai/foundations
