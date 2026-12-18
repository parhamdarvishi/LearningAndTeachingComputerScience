After building your web app with AI help, test thoroughly to ensure everything
works as intended and to catch issues that you or the AI might have introduced.
Here’s how you can approach testing in this AI-assisted context:
Unit tests
For backend logic, write unit tests for critical functions (like a function
that calculates something or validates input). If the AI wrote the function,
writing a test for it can reveal any hidden bugs. You can even have the AI
generate these tests, as mentioned. Be cautious, though: AI-generated
tests are sometimes trivial or assume an implementation, so you may
need to guide it to test edge cases:
Write tests for the password strength function, including edge cases like
empty password, very long password, password with special chars, etc.
Integration tests
Test the API endpoints with something like Supertest (for Node) or direct
HTTP calls. Check that each endpoint returns the expected results. AI can
help you scaffold these:
Write integration tests for the /api/to-dos endpoints using Jest and
Supertest.
It might produce tests that start the app, hit the endpoints, and assert on
responses.
Frontend tests
Web UI testing can be done with tools like Jest (for component logic) and
Cypress or Playwright for end-to-end UI tests. You can certainly ask AI to
generate a Cypress test scenario:
Write a Cypress test that loads the app, adds a new to-do via the form,
and checks that it appears in the list.
You’ll get a test script, which you can run. This is quite powerful—you
quickly get end-to-end test coverage by leveraging the AI to script user
interactions.
Manual tests
Whatever automated tests you run, always do some manual exploratory
testing, too. Click around the web app yourself (or have QA do it, if
you’re working in a team). The AI might not anticipate every real-world
scenario: for example, maybe using the browser Back button breaks
some state, or a particular sequence of actions causes a glitch. As you
find bugs, fix them or ask the AI to help fix them. Manual testing is also
important for UI/UX judgment—does the app feel good to use? Are there
any awkward flows? The AI won’t know how to judge these subjective UX
issues, so human feedback is key.
Code review
If you’re working with others, have them review the AI-generated code.
Fresh eyes can catch things you might have glossed over—they might
spot a security oversight or simply suggest a more idiomatic way to write
something. Teams using AI often maintain normal code-review processes,
just with more focus on reviewing for subtle bugs or security issues that
an AI might inadvertently introduce.
Security audit
it’s worth scanning your code for known vulnerability patterns. There are
automated tools you can run, like linters and Static Application Security
Testing (SAST) tools, or you can prompt the AI:
Review the Express app code and list any potential security
vulnerabilities or best practice violations.
The AI might flag some surprising things, like “You are not sanitizing user
input here” or “You should set up CORS properly.” Use that as a checklist
for hardening the app.