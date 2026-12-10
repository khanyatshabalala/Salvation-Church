# Contributing

Thank you for contributing to the Salvation Church app.

## Working agreements

- Read the product requirements and relevant architecture notes before implementing a feature.
- Do not invent church policies, roles, branch lists, or workflows. Record unknowns as open questions.
- Preserve the distinction between confirmed requirements and proposed solutions.
- Treat security and privacy as part of feature completion.

## Branching and pull requests

- Keep `main` releasable.
- Create focused branches, for example `feat/member-directory`, `fix/calendar-timezone`, or `docs/update-permissions`.
- Open a pull request for review rather than committing unfinished work directly to `main`.
- Keep pull requests small and explain the problem, approach, risks, and test evidence.
- Do not merge a change that weakens access control without an explicit security review.

## Code quality

As the runnable application is introduced:
- Use TypeScript strict mode.
- Run formatting, linting, type-checking, and relevant tests before requesting review.
- Avoid `any` unless there is a documented reason and a narrow boundary.
- Keep components focused and move business logic into testable modules.
- Avoid unnecessary abstractions and duplicated server state.
- Use accessible labels and touch targets.

## Database changes

- Add schema changes as ordered Supabase SQL migrations.
- Do not make undocumented manual production schema changes.
- Include RLS policies and relevant positive/negative tests with each exposed table.
- Use fictional seed data only.
- Never commit real member data, credentials, API keys, or service-role keys.

## Secrets and configuration

- Commit only safe placeholders in `.env.example`.
- Keep local environment files out of Git.
- If a secret is accidentally committed, rotate it; deleting it in a later commit is not sufficient.

## Commit messages

Use concise, descriptive messages, preferably with a conventional prefix:
- `feat: add member directory`
- `fix: enforce branch-scoped calendar access`
- `docs: clarify group membership rules`
- `test: cover announcement audit policies`
