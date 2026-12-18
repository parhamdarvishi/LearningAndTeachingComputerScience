AI coding assistants, while powerful, can inadvertently introduce security issues
if not guided properly. They learn from lots of public code—which includes both
good and bad practices—and may regurgitate insecure patterns if the prompt or
context doesn’t steer them away. It’s vital for you to know these common pitfalls
so you can spot and fix them. This can include using both manual and
automated means to detect potential security issues.

Some typical security issues observed in AI-generated code include:
Hard-coded secrets or credentials
Sometimes AI outputs API keys, passwords, or tokens in code, especially
if similar examples were in its training data. For instance, if you ask it to
integrate with AWS, it might put a dummy AWS secret key directly in the
code. This is dangerous if left in—it could leak sensitive info if the code is
shared. Always ensure that secrets are properly managed via
environment variables or config files. If an AI suggests something like
api_key = "ABC123SECRET", treat it as a flag—real keys should not be in
source code.
SQL injection vulnerabilities
If you have your AI model generate SQL queries or ORM usage, check
that it’s not constructing queries by concatenating user input directly.
For example, an insecure pattern would be:
sql = "SELECT * FROM users WHERE name = '" + username + "'";
This is susceptible to injection attacks. An AI might produce this if you
don’t specifically tell it to parameterize queries. Always use prepared
statements or parameter binding. Many AI assistants will do so if they
recall best practices (like using ? or placeholders for user inputs in SQL),
but it’s not guaranteed. It’s on you to verify and ask the AI to fix it if
needed:
Modify this query to use parameters to prevent SQL injection.
Cross-site scripting (XSS) in web apps
When generating web code, AI tools don’t always automatically escape
user input in outputs. For example, your AI might produce a templating
snippet that directly inserts {{comment.text}} into HTML without escaping,
which could allow a malicious script placed in a comment to run. If using
frameworks, AIs often escape by default, but if they’re handling raw
HTML construction, be careful. Implement output encoding or
sanitization routines. You can prompt the AI:
Add sanitization for user inputs to prevent XSS.
Many modern frameworks have built-in mechanisms, so ensure that the
AI uses them, like innerText versus innerHTML in Document Object Model
(DOM) manipulation.
Improper authentication and authorization
AIs can write authentication flows, but subtle mistakes might creep in:
for instance, generating a JSON Web Token (JWT) without a sufficiently
strong secret or not checking a password hash correctly.
The same is true for authorization: an AI might not automatically enforce
that an action (like deleting a resource) is limited to the user who owns
that resource. These logic issues are hard to catch automatically—they
require thinking through the security model. When writing such code,
specify clearly:
Ensure that only the owner of the resource can delete it. Add checks for user ID.
Then test those conditions. It’s easy for an AI to omit a check because it
doesn’t truly “understand” the context unless told.
Insecure defaults or configurations
AI might choose convenience over security unless prompted to do
otherwise. Examples include:
Using HTTP instead of HTTPS for API calls (if TLS is not specified)
Not validating SSL certificates (some code examples on the
internet use verify=false in requests, which AI might copy)
Widely enabling CORS for all origins and methods without
restriction (potentially opening the app to any cross-origin
requests)
Choosing outdated cryptography (like MD5 or SHA1 for hashes,
which are weak, instead of SHA-256/Bcrypt/Argon2 for
passwords)
These issues are often subtle, which is one reason it’s good to audit your
configuration files and initialization code. If the AI sets up something like
app.UseCors(allowAll) or chooses an old cipher, you should spot that and
correct it.
Error handling revealing sensitive info
AI-generated error handling might print or return stack traces. For
example, a Node.js API might catch an error and do
res.send(err.toString()), which could leak internal details. Ensure that
error messages to users are sanitized and logs are properly handled.
Adjust as needed to avoid giving attackers clues like full error messages
or file paths.
Dependency management and updates
If the AI adds dependencies (such as libraries) to your project, ensure
that they’re up to date and from reputable sources. An AI might pick a
library that was popular in its training data, but that is no longer
maintained or has known vulnerabilities. For instance, if it suggests using
an older version of a package, you should bump it to the latest stable.
Running npm audit or equivalent after generation is wise too. Or ask the
AI:
Is this library still maintained and secure?
It might not fully know, but it could tell you if there’s a known
deprecation.![[Images/Security_In_VibeCoding.png]]