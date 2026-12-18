# Architecture
- Keep Cloud Auth as the account system and use the generated client and managed OAuth helper; this preserves one validated session across login methods.
- Keep auth flow tests in Vitest with mocked Cloud requests; tests must not create or change real visitor accounts.
