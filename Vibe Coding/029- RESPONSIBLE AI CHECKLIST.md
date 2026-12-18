1. Prompting and code generation (developers)
Confirm that your prompts contain no
confidential or sensitive data such as
client info, PII, or secrets.
Check licensing for all output and
confirm it includes no proprietary or GPL
code, unless allowed. Use tools like
FOSSA for scanner checks.
Test output for bias to ensure code and
comments don’t reinforce stereotypes or
discrimination.
Confirm security hygiene by prompting
for safe defaults. Confirm the code
avoids insecure patterns (eval,
unsanitized input).
Specify any constraints in prompts,
including style, framework, performance
needs, and compatibility guidelines.
2. Code review checks (developers and code reviewers)
Verify that no embedded copyrighted
material is used in the code unless
licensed.
Confirm that attribution and credit are
given when due.
Audit the logic, language, and naming for
bias and fairness—especially in user/UIfacing
layers.
Ensure that the code doesn’t facilitate
harm, misuse, manipulation, or
discrimination.
Validate your input sanitization, data
handling, and logging, and check for
secret leaks.
Confirm the code’s functionality and
correctness via unit tests, edge cases,
error handling, and test coverage.
Check for inefficient or power-hungry
patterns.
Check dependencies to ensure they
include no unvetted libraries or hidden
license risks.
Check for readability and maintainability:
the code should follow style guides and
use clear naming conventions.
Check that any unused code has been
removed.
Confirm that code comments explain the
code’s intent, especially for AI-generated
logic.
Confirm that your code-review feedback
is respectful, specific, and empathetic.
3. Governance and process (organization)
Confirm that integrated license scanners,
audit logs, and provenance tracking are
in place.
Provide training in ethics and AI-assisted
coding, and share updates regularly.
Maintain a vetted list of AI tools; prohibit
unapproved or high-risk ones.
Put an incident process in place, with
escalation channels and whistleblower
options for anyone who discovers
unethical code.
Monitor responsible AI metrics, such as
bias incidents, security findings, and
license violations. Maintain a checklist of
these metrics and revise it periodically.
Solicit and listen to community feedback.
Include diverse perspectives via
retrospective meetings or external
audits.