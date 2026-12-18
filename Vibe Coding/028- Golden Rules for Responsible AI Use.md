Bringing together a lot of what we’ve covered, it’s worth articulating a set of
responsible practices for vibe coding:
1. Always keep a human in the loop.
Again: never let the AI work unsupervised. Responsible AIassisted
dev means you, the developer, are reviewing every
line and making decisions, not deploying raw AI output
without human validation.
2. Take responsibility for your code.
If something goes wrong, it’s not the AI’s fault—it’s the
development team’s responsibility. Keeping that mindset
avoids complacency. Be prepared to justify your code,
whether you wrote it from scratch or accepted AI code. If
someone asks you, “Why does the code do this?” don’t say,
“I don’t know; Copilot did that.” That’s why one of
Chapter 3’s golden rules is “Never commit code you don’t
fully understand.” That’s responsible engineering.
3. Protect users’ privacy and ask for their consent.
Ethically, you owe it to users and your company to keep their
secret data secret. When using AI tools, especially cloudbased
ones, be careful not to expose sensitive data in your
prompts or conversations. For instance, if you’re debugging
an issue with a user database, don’t feed actual user records
to ChatGPT. Use sanitized or synthetic data instead.
Many tools now allow users (or at least business users) to
opt out of having their input data used for training. If you’re
an enterprise user, use those settings or use on-prem
solutions for sensitive code. If you do feed any user data to a
model, or if any AI functionality directly touches users (like a
chatbot in your app that uses an LLM), get users’ consent
and allow them to opt out if appropriate. A warning like “This
feature uses an AI service; your input will be sent to it for
processing” is transparent and lets privacy-conscious users
decide for themselves.
4. Comply with laws and regulations.
Keep an eye on legal requirements around AI, which are
constantly evolving. For instance, data protection laws like
the EU’s General Data Protection Regulation (GDPR) and AI
Act consider some AI outputs as personal data if they include
any personal data. Training a model on users’ data might
require those users’ consent. Regulatory bodies may classify
code generation as “general AI” and impose transparency or
risk management obligations. Stay informed and work
closely with your legal and compliance professionals to avoid
breaking any regulations.
While this should go without saying, do not use AI to
generate malware, exploit code without ethical justification,
or automate unethical or illegal practices.2 While an AI could
probably write a very effective phishing email or code
injection attack, using it for that purpose violates ethics, the
laws of most countries, and likely the AI’s terms of service.
Focus on constructive use.
5. Foster a responsible AI culture in your organization.
If your team adopts vibe coding, encourage discussions
about ethics and provide relevant ethics training. Consider
having developers and code reviewers use a brief checklist
like the one in