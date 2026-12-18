### It starts with a prompt
You type a question into a chat app: “Explain what the cat sat on.” The app sends that text to a large language model (LLM) running on GPUs in a data centre.

The model never sees letters the way you do. Before anything else, the text has to become numbers.
An LLM is a giant function: **numbers in, a probability for every possible next token out**. Everything else is plumbing around that one call.

### Text is split into tokens

A tokenizer chops text into pieces from a fixed vocabulary of ~100k–200k entries: whole words, word-parts, punctuation, spaces.

Each piece maps to an integer id. A rule of thumb for English: **1 token ≈ ¾ of a word**, or about 4 characters.

✓Tip
Pricing, speed and the context limit are all counted in tokens — never in words or characters.

### Inside the transformer

Each token id becomes an embedding — a long vector of numbers that captures meaning. Similar words land near each other.

The vectors then pass through dozens of identical layers. In each one, **attention** lets every token look at every earlier token (“sat” attends to “cat”), and a **feed-forward** network transforms what it found.

◆Key idea

The “knowledge” lives in billions of learned weights in those layers, frozen at training time. The model doesn’t look anything up — it computes.

### One output: the next token

After the last layer the model produces a score for **every token in its vocabulary**. A softmax turns the scores into probabilities.

That distribution is the model’s entire output for this pass: its best guess at what comes next.

◆Key idea

This is what “a model that predicts the next word” literally means. Fluent paragraphs are many single predictions stacked end to end.

### Generation is a loop

The sampler picks one token, appends it to the input, and the whole sequence goes through the model again for the next token. This is called autoregressive generation.

Every output token costs one more forward pass, which is why long answers take longer than long questions. Servers cache earlier work (the **KV-cache**) so each pass only processes the new token.

### Temperature: safe or creative

Temperature reshapes the distribution before sampling. Near **0** the top token almost always wins, so answers are focused and repeatable. Around **1** lower-ranked tokens get real chances, so the text is more varied and also more likely to drift.

**top-p** is a cousin setting: sample only from the smallest set of tokens whose probabilities add up to p.

✓Tip
Extraction, classification, code and tool calls: low temperature. Brainstorming and creative writing: higher.


### Tokens stream back to you

Each chosen token is turned back into text by the detokenizer and **streamed** to the app as soon as it exists. That is why answers appear word by word.

Two latencies matter: **time-to-first-token** (reading your prompt, roughly proportional to input length) and **tokens per second** after that.

◆Key idea
Input tokens are processed in parallel and are cheap. Output tokens are generated one by one and usually cost 3–5× more each.

### What a model alone cannot do

Its knowledge stops at a **training cutoff**. It can’t read your files or today’s data, and it can’t send an email or update a database. Asked about something it never saw, it may produce a confident hallucination.

It also only remembers what fits inside the current request. The next lessons fix these gaps one at a time: **context and retrieval**, **tools**, **memory**, and finally **agents** that combine them.