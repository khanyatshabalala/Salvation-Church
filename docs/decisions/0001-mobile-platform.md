# ADR 0001: Mobile platform and application foundation

- **Status:** Accepted as the project baseline
- **Date:** 2026-12-10

## Context

The product is a member-facing church mobile application with authentication, scoped access, schedules, announcements, groups, messaging, and notifications. The implementation needs a maintainable cross-platform approach and a backend with relational integrity and row-level access control.

The project owner has experience with React/TypeScript and also has exposure to C#/.NET and .NET MAUI.

## Decision

Use:
- React Native + Expo for the mobile application.
- TypeScript for application code.
- Expo Router for file-based navigation.
- Supabase Auth and PostgreSQL for identity and data.
- PostgreSQL RLS as the authoritative data-access boundary.

Use TanStack Query for remote/server state and Zustand only for shared local UI state when needed. Use React Hook Form and Zod for form state and validation.

## Consequences

Positive:
- Reuses the React/TypeScript ecosystem and knowledge.
- Supports iOS and Android from one application codebase.
- Supabase provides relational data, authentication, and database-enforced access control.
- A feature-oriented architecture can be shared conceptually with future web administration tools.

Trade-offs:
- Native platform behaviour still requires device testing.
- Expo/Supabase auth persistence and deep-link configuration must be set up carefully.
- RLS policies require deliberate design and automated testing.

## Alternatives considered

- .NET MAUI with C# and Supabase/.NET services. It remains a viable alternative, but React Native + Expo is preferred for this project due to the existing React/TypeScript experience and ecosystem fit.
