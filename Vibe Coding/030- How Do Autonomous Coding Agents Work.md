Under the hood, most background agents follow a similar pattern of operation:
plan, execute, verify, and report. Let’s walk through these steps and their
capabilities.
Plan
When you give an agent a task (typically via a prompt or command describing
what you want), the agent first parses the request and formulates a plan of
attack. Some agents explicitly show you this plan before proceeding. For
example, Google’s Jules presents an execution plan that you can review and
tweak before it starts coding, which “prevents the anxiety of wondering whether
the agent understood your request correctly.” A good agent will break the task
into substeps:
Step 1: search the codebase for relevant sections; Step 2: make changes in
files A, B, C; Step 3: run tests; Step 4: commit changes.
This planning stage is key to effective autonomy: it’s the AI’s way of reasoning
about how to accomplish your goal before diving in.
The agent launches a dedicated development environment for the task. Jules, for
instance, “clones your codebase into a secure Google Cloud VM” and works
asynchronously there. OpenAI’s Codex similarly runs each task in its own cloud
sandbox, preloaded with your repository. Tools like Cursor’s background agents
use a remote Ubuntu-based machine that has internet access to install packages and can be customized via Docker or snapshots. Ensuring the environment has
all needed dependencies (like the correct language runtimes and build tools) is
both critical and nontrivial. As I noted in a previous analysis, “Figuring out a
smooth experience to spin up just the right environment for an agent is key…and
the user experience to configure it is as frustrating, if not more, than it can be for
CI pipelines.” Nonetheless, agents are tackling this by allowing configuration files
to specify setup steps. The goal is to create a dev environment in the cloud that
mirrors what a human developer would need to successfully run the project’s
code and tests.
Notably, many agents disable internet access to their code after setup, so they
can sandbox the run without unauthorized data exfiltration or unrestricted
internet calls. Some allow controlled internet use for specific needs: for example,
OpenAI recently enabled optional internet access for Codex tasks like fetching
package updates or documentation.
Execute
Next comes the main show: the agent starts writing and modifying code
according to the plan. Armed with a large language model (or a mix of models)
fine-tuned for coding, it can read multiple files, generate new code, and even
create new files if needed. This is where the agent essentially acts like a
programmer: locating where changes should be made, editing code, and
inserting new logic.
One interesting observation from early runs is that agents often use brute-force
text search (like the Unix grep command) to find relevant parts of the codebase.
For example, an agent might search for a function name or a keyword to figure
out where in the repository to make changes. This seems surprisingly simplistic
—shouldn’t they use fancy semantic code search or AST-based analysis? Yet, it’s
effective and reliable. As Birgitta Böckeler notes, many coding agents default to
straightforward full-text search, perhaps finding it the most broadly effective
method despite more advanced techniques existing.
As the agent edits code, some systems provide real-time logs or status updates
so you can follow along if you want. OpenAI Codex exposes a log of the agent’s
“thoughts” and commands (summarized) as it works through a task. Cursor
allows you to “view their status and enter the machine the agent is running in”
to observe or even intervene midtask. In practice, though, the idea is you don’t
need to babysit—you can let the agent run on autopilot.
Verify
A defining capability of these agents is that they don’t stop at writing code—they
often compile the code and run tests to verify their changes. For instance,
OpenAI’s Codex is designed to iteratively run tests until it receives a passing
result. If an agent can run the project’s test suite (or at least a relevant subset of
tests), it can catch mistakes and automatically correct them in subsequent iterations. This is huge: it moves the AI from just generating code to also
debugging and validating its code.
In theory, an agent with a robust test harness can attempt a fix, see a test fail,
adjust the code, and loop until tests pass—without a human in the loop. In
practice, environment issues sometimes thwart this. In one case I studied, Codex
wasn’t able to run the full test suite due to environment mismatches (certain
tools were missing), resulting in a pull request that still had two failing tests. Had
the environment been fully aligned, the agent could have fixed those trivial
issues before making the PR.
This underscores why environment setup is so important for autonomous agents:
if they can run everything a developer would (linters, tests, builds), they can selfcorrect
many errors automatically. Agents like Devin emphasize this loop—Devin
“writes code, finds bugs in the code, corrects the code, and runs its own end-toend
tests to verify it works” as a normal part of its operation. In fact, Devin will
even spin up a live preview deployment of a frontend app it built so you can
manually verify a feature in the browser, which is a clever extension of the
verification step. 
Report
Once the agent has a candidate solution (all tests have passed, or it deems the
code ready), it prepares the results for you. Depending on the platform, this
might come as a PR on GitHub, a diff and explanation in chat, or files ready to
merge.
At this point, you—the human—do a review. Here we come back to “Trust but
verify”: you trust the agent to produce something useful, but you verify the
changes through code review and additional testing. Many agent systems
explicitly integrate with the PR review process because it’s a familiar workflow
for developers. Jules, for example, plugs into your GitHub and will open a branch
and PR with its changes. OpenAI’s Codex presents the diff inside ChatGPT for you
to approve or ask follow-up questions. If you find issues or have change
requests, you can often feed that back to the agent for another iteration.
Some agents handle this via chat (Devin can take feedback from a linked Slack
thread: if you point out a problem or ask for tweaks, it will “start working on a
reply” to address it). Others might require a new run with an adjusted prompt or
use a review comment interface. Impressively, Devin even responded to a
GitHub PR comment asking why it made certain changes—it reacted with an
“eyes” emoji to signal it saw the comment, then posted a detailed explanation of
its reasoning. (The explanation turned out to be not entirely correct in that case,
but the fact that it can discuss PRs says something about how interactive these
agents can become.)
If all looks good, you merge the agent’s PR or integrate the changes. If not, you
might discard it or have the agent try again. One pragmatic question teams face
is what to do if an agent’s output is almost good but not quite. Do you spend
time fixing up the last 10%–20% of an agent-generated patch, even if it was a low-priority task you offloaded to the AI? This is what I call the “sunk cost”
dilemma for AI contributions. Birgitta Böckeler muses that if an agent PR only
partly succeeds, teams will have to decide “in which situations would [they]
discard the pull request, and in which situations would they invest the time to
get it the last 20% there” for a task that originally wasn’t worth much dev time.
There’s no one answer—it depends on the context and value of the change—but
it’s a new kind of trade-off introduced by autonomous agents.
In summary, background coding agents handle the end-to-end cycle of coding
tasks: understand → plan → code → test → deliver. They essentially simulate
what a diligent, methodical developer might do when assigned a task, albeit
within the current limits of AI

![[Images/Vibe-Flow.png]]