One of the most intriguing questions about the future of vibe coding is how it will
shape programming languages. If we can “just tell the AI what we want,” will we
even need traditional syntax and languages? Will English (or any human
language) become the new programming language? This section explores the
possibilities.
We’ve already seen signs of natural language functioning as code in tools where
you describe a task in plain language and the AI writes the code. If this trend continues, we might shift more of the programming effort to specifying the intent
and requirements rather than the implementation. Future development
environments could allow developers (or even nondevelopers) to write
something like this:
Every hour, check our database for inactive users, and send an email
reminder to any user who hasn’t logged in for 90 days, using template X. If
the email bounces, mark the user as ‘invalid email’ in the database.
The AI could take this specification and translate it into the appropriate code
(like setting up a cron job or scheduled function, writing the SQL queries or using
the ORM, or calling an email API). Essentially, the programmer’s role becomes
more about policy and behavior description.
This doesn’t mean programming languages will vanish overnight. Instead, what
might happen is a layering: natural language for high-level orchestration and
existing programming languages under the hood for fine-grained control.
One reason programming languages exist is because natural language can be
ambiguous. If we remove formal languages entirely, we risk miscommunicating
with the machine. AI might bridge this gap by disambiguating based on context
and by asking clarifying questions, but there’s likely a limit; certain complex
algorithms or optimizations might still require very specific instructions that are
easier to convey in code than prose. Thus, it’s conceivable that programmers of
the future will need to be bilingual in a sense: fluent in human language to talk
to the AI, and fluent in the underlying technical concepts to verify and tweak
what the AI produces.
We might also see the rise of domain-specific natural languages—constrained
forms of English (or other languages) that AIs can reliably understand, tailored to
software domains: for example, a “requirements language” for writing use cases
that the AI can convert into tests or code.
Even if they don’t go all the way to full natural language, AI’s influence will likely
bring programming languages to higher levels of abstraction. In the past, we
moved from assembly to high-level languages and from manual memory
management to garbage-collected environments, each time raising the level of
abstraction. AI could allow us to define abstractions on the fly. Think of this in
terms of “programming with intent,” as discussed throughout this book: you
specify a goal and the AI figures out how to achieve it, possibly writing lowerlevel
code as needed.