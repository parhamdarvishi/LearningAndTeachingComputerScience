Two distinct approaches can leverage AI for security review of generated code,
each with unique advantages. The first involves using the same AI model that
generated the code, asking it to switch perspectives and audit its own output.
After generating code, you can prompt the model with something like this:
Review this code for security vulnerabilities and explain any issues you find.
This approach often yields surprisingly effective results, as the model can
identify common security problems such as plain-text password storage, missing
input validation, or potential SQL injection vulnerabilities.
The second approach employs a different AI model as an independent reviewer.
For instance, if you generated code using ChatGPT, you might paste that code
into Claude or Gemini for security analysis. This cross-model review can surface
different perspectives and catch issues the original model might have
overlooked, much like how different security tools or human reviewers bring
varying expertise and focus areas. Different models may have been trained with
different emphases or datasets, potentially catching distinct categories of
vulnerabilities.
Both techniques serve as valuable additional layers of security review,
complementing but never replacing proper security testing and human
expertise. While AI reviewers may occasionally flag false positives or miss subtle
vulnerabilities, they excel at catching common security antipatterns quickly.
Think of this process as automated pair programming focused specifically on
security considerations. The key lies in treating these AI-generated security
reviews as another input to your security assessment process rather than as
definitive security clearance.

## Perform a Human Code Review with a Security Checklist
If you’re in a team, have a checklist for reviewing code with an eye to security. AI
often produces code that “works” for the expected case but isn’t hardened to
deal with malicious cases. For AI-generated code, be sure to consider:
Authentication flows: Are they solid?
Any place data enters the system: Are we validating inputs?
Any place data leaves the system: Are we sanitizing outputs?
Are we protecting sensitive data?
Use of external APIs: Are we handling failures? Are we
exposing keys?
Database access: Are we using ORMs safely? Are we using
parameterized queries?
Memory management in low-level code: If AI is writing
C/C++ or Rust, are there overflows? Is there any misuse?