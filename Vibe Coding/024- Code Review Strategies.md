code review is a critical process in traditional
development and remains so in AI-assisted development. This section discusses
some nuances to consider when a chunk of the code under review is machinesuggested.
Because AI can produce code so quickly, it’s reasonable to worry that
code review will become a bottleneck—but don’t let that worry hamper the
review process. It’s crucial to allocate proper time for reviews. Don’t skimp on
the assumption that “we wrote it fast, let’s merge fast.” If anything, commit
smaller changes more frequently to make reviews easier (generally a good
practice anyway). Frequent, smaller pull requests (PRs) are easier to review
thoroughly than one giant PR. The AI can help break tasks into smaller PRs as
well, if you plan accordingly.
Don’t assume code is correct just because “the AI wrote it and the tests pass.”
Think critically and try to reason through the logic. If possible, test it mentally or
with additional cases outside the provided tests, because tests might not cover
everything. You can also run the code and even experiment by running a snippet
with a tricky input to see if it behaves.
Code reviews can also be important learning moments. If the AI introduces a
novel solution that is actually good, the reviewer might learn something new
while verifying its correctness. Similarly, if the AI/human combination does
something suboptimal, the reviewer can explain a better approach. Over time,
this feedback loop can improve how the team uses AI (like helping everyone
understand which things to avoid or ask differently). In a sense, code review
helps to close the human learning loop, since the human author should learn and
understand anything the AI wrote that is new to them.
When you review code, your first priority should be making sure it meets the
requirements and intended design. Does this code do what the feature/bugfix is
supposed to? Does it cover any edge cases mentioned in the specifications? If
the prompt is off, AI might solve a slightly different problem: maybe it handles a
case that wasn’t needed or misses a case. This is normal, but watch that the
developer didn’t just accept AI output that only partially addresses the issue. For
example, an AI might produce code to format a date but assume a certain time
zone, which might or might not align with requirements.
If something in the code isn’t obvious, ask the author to explain how it works or
why it’s done that way. If they struggle to explain or reach for “the AI did it and I
assume it’s right,” that’s a red flag. The team should understand everything in
the codebase. Encourage the author to double-check with the AI or
documentation and provide a proper explanation, possibly as a comment in
code.
Pay attention to the security and performance vulnerabilities discussed earlier in
this chapter, too, and if any known best practice is violated, call it out—like if
output isn’t escaped (in web dev) or if you find credentials in the code.
Request changes or refactoring if you see code that works but could be simpler
or more in line with team style:
The AI created 3 separate functions for different user roles that mostly
duplicate each other. Can we merge these into one function with a
parameter for role?
The code’s author can then do so (maybe with AI’s help). If the AI suggestion
didn’t use the team’s consistent style or standard libraries, mention that too:
We usually use the requests library for HTTP calls, but this code is using
http.client. Let’s stick to requests for consistency.
The author can then prompt the AI to rewrite using the preferred library.
If the AI has written something really complex, like a tricky algorithm, consider
discussing it with another reviewer or the team for a deeper review.
You may want to try some of the emerging tools that use AI to assist in code
review—like GitHub’s Copilot for Pull Requests, which can generate summaries
and flag potential bugs and other issues. Such a tool might highlight something
like “This code snippet is similar to one in module X with slight differences”
(pointing out possible duplication). These hints can complement the human
review but should not replace it.
Finally, be respectful and constructive in your reviewing, even when the code
has flaws due to AI. Avoid blaming the developer for what could be an AI artifact:
while they are still responsible for their code, recognize the context. AI is a tool,
and both author and reviewer are working with it. The goal is to improve the
code and share knowledge, not point fingers. For example: “This part seems to
have a security issue —likely an oversight from the AI suggestion; let’s fix it.”
Ultimately, code review in vibe coding is how we fully exercise the human
intelligence side of the human/AI partnership. It’s where oversight and expertise come in to catch what the AI might miss and to keep the quality bar high. It’s
also a knowledge-sharing moment for the team, since discussing code in reviews
spreads understanding of both the domain and how to best use AI.