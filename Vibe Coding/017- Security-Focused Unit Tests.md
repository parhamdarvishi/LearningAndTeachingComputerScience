For critical pieces of code, write tests that assert security properties. For
instance, you might test that your login rate limiter triggers after X bad
attempts, or that certain inputs (like "<script>alert(1)</script>") come out
escaped in the response. To test that unauthorized users cannot access a
protected resource, simulate both authorized and unauthorized calls and ensure
the app behaves correctly.
You can ask the AI to help generate these tests:
Write tests to ensure an unauthorized user gets 403 on the /deleteUser
endpoint.
And then run the tests.