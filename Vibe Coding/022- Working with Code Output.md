Once the AI responds with generated code, maintainability techniques to use
include the following:
Refactor continuously
Don’t hesitate to refactor AI-generated code when needed. Sometimes
the first pass is correct but not ideally structured: for example, the AI
might write a very long function or duplicate its logic in two places. A
common challenge is unintentionally duplicated code: the AI might not
realize two functions do similar things and create both. If you notice
similar blocks, refactor to one. Tools like code linters can detect
duplicates (there are linters for too-similar code). Running those could
highlight places to “DRY out” (don’t repeat yourself).
To ask the AI to help refactor, you could prompt:
Refactor this code to remove duplication and improve clarity.
It might create helper functions or simplify some logic. Always test after
refactoring.
Test
This chapter has already covered testing, so I’ll just note that a good test
suite makes maintenance easier. When you or others modify code in the
future (possibly with AI again), your tests will catch if the changes break
anything, so you can refactor or change implementations with peace of
mind. Testing decouples “what it does” from “how it does it,” giving you
flexibility to maintain or improve “how” without altering “what.”
Avoid excessive complexity or overrelying on AI-specific constructs
Sometimes the AI might use a clever trick or less common function that
other developers might not know. While that’s not inherently bad,
consider maintainability: if an average developer would scratch their
head at the code, maybe simplify it. For instance, if AI uses a bit of regex
magic or list comprehension that’s too terse, rewrite it in a more explicit
loop for clarity (or at least comment it).
Similarly, an AI trying to be helpful might overengineer a solution, like
adding layers that aren’t needed. For instance, maybe a direct approach
was fine, but the AI introduced an abstraction that isn’t pulling its
weight. Remove it to keep things straightforward. Simpler code is usually
easier to maintain.
Build in resilience and fallbacks
Think about fallback strategies in case of failures. For example, if an AIcoded
component calls an external API and that API is down or returns
unexpected data, do we have a fallback (like using cached data or a
default response)? Implementing such resilience patterns (circuit
breakers, retries with backoff, etc.) can make the system more robust.
The AI likely won’t do this on its own unless asked. Ensure the system
can handle partial failures gracefully. One microservice going down
shouldn’t take the whole app down, if possible. Use timeouts and
fallback logic.