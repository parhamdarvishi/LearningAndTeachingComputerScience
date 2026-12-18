Once you’re satisfied with the code, a few more practices help to keep it
maintainable:
Provide thorough documentation and comments
Make sure the code is properly documented. AI often writes minimal
comments unless prompted. You can request docstrings or comments
with prompts:
Add comments to explain the purpose of each section in this
code.
Write a docstring for this function.
These can save future readers time. The AI can usually generate fairly
good explanations but sometimes misexplains subtle points, so review
for accuracy.
Also consider maintaining a high-level documentation (like a README or
design doc) for the project, describing its architecture, main
components, and so on. You can largely write this yourself, but AI can
help by summarizing the codebase if needed.
If you encounter some quirk like “The AI always names this parameter
weirdly,” mention it in your dev notes for others. It’s part of the new
collaborative environment. If it’s just you using the AI-generated code, a
few quirks are fine—but if others join the project, they might wonder,
“Why is this thing named like that?” Perhaps just standardize those
names.
There’s also an aspect of maintainability in terms of knowing which
pieces of code were AI-generated and which were human-written. It’s not
strictly necessary to label, but some teams might comment, “Generated
with the help of GPT-4 on 2025-05-01” for traceability. Ideally, flag
anything you’re unsure about in your PR description: “Used ChatGPT to
help with this function; it seems to work, but please check the errorhandling
logic carefully.”
This isn’t a widespread practice. It can be helpful during code review, but
you might not need it if a human has already reviewed the code and it’s
now just code. If you do keep any transcripts or prompts, you could link
them in comments for complicated code: “This algorithm derived via
GPT-4, based on prompt X; see docs for derivation.” A reviewer doesn’t
need to treat it differently in terms of scrutiny (you should scrutinize all
code), but it can help to understand the context. For example, if code
has a certain style mismatch or an odd idiom, knowing it came from AI
might clue the reviewer in that this isn’t a deliberate authorial choice but
an AI artifact.
Code reviews and team norms
If you’re working in a team, have all team members review code—even if
one person and AI cowrote it. They might spot awkward patterns or
things that break team norms. Over time, you’ll develop a sense of how
to prompt the AI to match your team’s style (maybe including specifics
in system prompts or initial guidelines). If multiple developers use AI,
make sure everyone knows the desired style patterns so they can
prompt accordingly (like “Write this in functional style” or “Use
async/await, not callbacks”). See the next section for some tips on code
review with AI code.
Track technical debt
If, during development, you accept an AI solution that you know isn’t
ideal, track it as technical debt in your comments or the project to-dos:
“TODO: The solution works but is O(n2); if data grows, optimize this,” or
“TODO: This uses a global variable for simplicity; refine this later.” The AI
can even insert TODO comments itself if you ask:
If there are any areas that need future improvement, add to-do
comments.
Just address those to-dos eventually.
Learn from AI patterns
If AI introduces a design pattern or library you’re not familiar with, take
time to learn more about it rather than ignoring it. Understanding a
particular caching approach or a library it uses will help you maintain or
modify that part confidently in the future. If it’s too arcane, you might
decide to remove it in favor of something you know—but sometimes AI
can pleasantly surprise you with a useful library or pattern you didn’t
know. If it’s a well-known solution that you and the team can learn, this
can even improve maintainability.
In practice, maintainability comes down to applying the same good softwareengineering
principles as always—just applying them to code that was partially
written by AI. Fortunately, because AI reduces the grunt work, you may have
more time to focus on cleaning up the code and writing docs, which improves
maintainability.
Some companies report that after an initial burst of generating code with AI,
they invest time in a “hardening sprint” to refactor and document it all. Consider
alternating between generation-heavy sprints and cleanup sprints as a potential
strategy.