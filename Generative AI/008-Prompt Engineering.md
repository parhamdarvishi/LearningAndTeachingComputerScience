---
title: Prompt Engineering
chapter: 8
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - prompting
  - foundations
created: 2026-12-18
---

> [!abstract] Chapter 8 — Prompt Engineering
> **Prompt engineering** is **crafting, designing, and tweaking prompts** to get specific outputs from a generative AI model. Put another way, it is the **art and science of writing prompts** to get generative models to do what we want. It is enabled by the property of **in-context prompting**, and it is **not a one-size-fits-all** approach — it is a **dynamic and iterative process**, much like data engineering and training in the ML world.

# 8 — Prompt Engineering

## What is prompt engineering?

> [!quote] Verbatim
> **Prompt engineering is crafting, designing, and tweaking prompts** to get specific outputs from a generative AI model. Put another way, prompt engineering is **the art and science of writing prompts** to get the generative models to do what we want. As shown in previous chapters, prompts can be composed of **text, images, or both**, depending on the intended model.

| Term | Meaning |
| ---- | ------- |
| **Prompt** | the input you send to the model — text, image(s), or both |
| **Prompt engineering** | the craft of **designing and iterating** that input to get the output you want |
| **In-context prompting** | the model's property that **enables** all of this — it follows what is *in the prompt* |

> [!quote] Verbatim — it is an iterative process
> The property of **in-context prompting** enables prompt engineering, and it's **not a one-size-fits-all** approach. It's a **dynamic and iterative process**, much like **data engineering and training** in the ML world. From **data preparation to cleaning, training, evaluating, and repeating**, we strive for the desired results, **adapting our prompts and strategies** to different industry domains and AI models.

```text
   ┌───────────────────────────────────────────────────────────────┐
   │                 prompt engineering loop                        │
   │                                                               │
   │   design ──► run ──► evaluate ──► tweak ──► design ──► …       │
   │     ▲                                                │        │
   │     └────────────────  repeat  ──────────────────────┘        │
   └───────────────────────────────────────────────────────────────┘
```

> [!tip] The ML parallel
> Data engineering = *prepare → train → evaluate → repeat*.
> Prompt engineering = *write → run → evaluate → **rewrite** → repeat*.
> Same loop, different artifact: in ML you change the data and the weights; in prompt engineering you change the **words**.

## Why do we need prompt engineering?

> [!quote] Verbatim
> Prompts contain elements like **keywords, guidelines, formatting instructions, samples, and phrases**. Effective prompt engineering is essential; offering **detailed and explicit directions** for the use of these components in prompts can **enhance the functioning** of generative AI models.
>
> Foundational models such as the **GPT series** are trained on **large amounts of data**, distilling much knowledge. To make such large models useful for tasks that we are trying to solve, we need to **steer them in a certain direction**, and prompt engineering allows us to do that. With prompt engineering, we can provide **cues and guidance**, which help steer the output from a high-quality, consistent, and reliable model. **Without prompt engineering, the models would have no guidance and would start hallucinating.** With the right cues using prompt engineering, we can **reduce the probabilities of errors, biases, and other undesired outcomes** and improve overall **user experience and satisfaction**.

| Without prompt engineering | With prompt engineering |
| -------------------------- | ----------------------- |
| no guidance | **cues and guidance** |
| vague, generic output | **specific, on-target** output |
| starts **hallucinating** | grounded, **consistent** |
| errors, biases, undesired outcomes | **fewer errors and biases** |

> [!warning] Prompt engineering is not optional
> **Without prompt engineering, the models would have no guidance and would start hallucinating.** A foundational model is trained on everything — it will happily answer *something* to any prompt. The prompt is where you tell it **what kind of answer** you want.

> [!quote] Verbatim — the two examples
> Let's check out a couple of examples — one with **text** and the other with **image** generation.

> [!example] Example — text generation
> **Weak prompt:** `Tell me about cats.`
> **Engineered prompt:** `You are a veterinary educator. Write a 3-paragraph explanation of domestic cats, covering diet, behaviour and common health issues. Use plain English and end with one bullet-point takeaway.`
>
> The second prompt adds **role**, **scope**, **structure**, **tone**, and **output format** — five cues a model can follow.

> [!example] Example — image generation
> **Weak prompt:** `a dog`
> **Engineered prompt:** `A golden retriever puppy sitting on a wooden porch at golden hour, soft warm light, shallow depth of field, photorealistic, 50mm lens`
>
> In image models the prompt carries **subject + setting + lighting + style + camera** — each part steers a different part of the picture.

> [!info] Next
> The building blocks every prompt is made of → [[009-The basics of prompt engineering]].

---

**Prev:** [[007-Architecture considerations]] · **Index:** [[00 - Index]] · **Next:** [[009-The basics of prompt engineering]]

#generative-ai/prompt-engineering