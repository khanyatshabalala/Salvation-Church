# Architecture overview

**Status:** Proposed baseline. The first implementation phase should validate the structure before feature development expands.

## 1. Architecture goals

- Maintain clear separation between UI, application workflows, domain rules, and infrastructure.
- Make permissions explicit and testable.
- Keep church-specific rules out of individual screen components.
- Support multiple branches and scoped leadership.
- Keep the mobile client thin: Supabase is the authoritative store for identity-linked data and access control.
- Make the system maintainable by a small development team.

## 2. Proposed stack

| Concern | Proposed technology |
|---|---|
| Mobile | React Native + Expo |
| Language | TypeScript with strict mode |
| Navigation | Expo Router |
| Backend platform | Supabase |
| Authentication | Supabase Auth |
| Database | PostgreSQL |
| Data access security | PostgreSQL RLS |
| Server state/cache | TanStack Query |
| Local UI state | Zustand, only where shared local state is needed |
| Forms | React Hook Form + Zod |
| Secure session storage | Expo SecureStore, following current Supabase/Expo guidance |
| Push notifications | Expo Notifications |
| Icons | Lucide React Native |
| Unit/component tests | Jest and React Native Testing Library |
| End-to-end tests | Maestro |
| CI | GitHub Actions |
| Builds | EAS Build |

Use current stable compatible package versions when the runnable scaffold is created. Do not copy old version pins from this planning document.

## 3. Architectural layers

### Presentation
Expo Router routes, screens, and reusable UI components. Screens render state and dispatch user intent; they should not contain complex access rules or direct database query logic.

### Application
Feature hooks and use cases coordinate workflows, query invalidation, validation, and user-facing outcomes.

### Domain
Typed entities, business rules, permission evaluation, and policies that can be tested without React Native or Supabase.

### Infrastructure
Supabase client, repositories/data services, secure storage, notifications, connectivity, and platform integrations.

## 4. Feature-oriented source layout

The exact folders will be introduced incrementally. The intended direction is:

```text
app/
  _layout.tsx
  index.tsx
  (auth)/
  (member)/
    _layout.tsx
    (tabs)/
      _layout.tsx
      home/
      word/
      calendar/
      groups/
      messages/
      more/
    announcements/
    profile/
    notifications/
src/
  core/
    auth/
    authorization/
    config/
    errors/
    logging/
    navigation/
    types/
  features/
    home/
    announcements/
    todays-word/
    calendar/
    groups/
    member-directory/
    messaging/
    bible/
    prayer/
    testimonies/
    membership/
    notifications/
    administration/
  shared/
    components/
    hooks/
    theme/
    utils/
  infrastructure/
    supabase/
    notifications/
    storage/
    connectivity/
  store/
supabase/
  migrations/
  seed/
tests/
  unit/
  integration/
  e2e/
docs/
```

Each feature should own its components, hooks, schemas, types, and data-access interface where appropriate. Avoid creating empty abstraction layers without a concrete use case.

## 5. Data access

- Use a single configured Supabase client.
- Centralise queries and mutations in feature data services/repositories.
- Use TanStack Query for server state, caching, retries, and invalidation.
- Use Zod for runtime validation of user input and external payloads.
- Keep query keys centralised per feature.
- Avoid duplicating server data in Zustand.
- Never put the Supabase service-role key in the mobile application.
- A Supabase publishable/anon key may be included in the client only when every exposed table/function is protected by appropriate RLS and grants.

## 6. Navigation and authorisation

- Use one authentication flow and one user identity.
- Resolve the user's approved membership and permission context after authentication.
- Render only the routes and navigation entries the user is authorised to access.
- Protect deep links and direct route access as well as hiding menu entries.
- Do not flash privileged navigation while the permission context is loading.
- Client-side checks are usability controls, not security boundaries. Database RLS and trusted server-side functions enforce access.

## 7. Database changes

- Store schema changes as ordered SQL migrations in `supabase/migrations/`.
- Review migrations as code; do not rely on manual production dashboard edits.
- Keep local/test seed data fictional.
- Never put real member records or production exports in the repository.
- Use database constraints for invariants such as one active branch assignment per pastor.
- Use database functions/triggers for trusted workflows and immutable audit records where appropriate.

## 8. Environments and configuration

- Maintain separate development/test and production Supabase projects.
- Commit an `.env.example` containing variable names and safe placeholders only.
- Keep actual environment files out of Git.
- Validate required environment variables at startup and fail clearly if missing.
- Do not use production member data in development or automated tests.

## 9. Testing strategy

- Unit tests for domain rules, permission resolution, and validation.
- Component tests for important UI states and interaction.
- Integration tests against a dedicated test Supabase project or local Supabase stack.
- SQL/RLS tests for positive and negative access cases.
- E2E tests for sign-in, membership gating, navigation, and core member journeys.

Security tests must include:
- A member cannot read announcement audit logs.
- A user cannot grant themselves a role.
- A department leader cannot manage another department.
- An unapproved serving-team applicant cannot access restricted team data.
- Revoked permissions stop granting access.
- A branch pastor is scoped to their assigned branch unless separately authorised.
- A member can belong to multiple groups.
- A pastor cannot have more than one active branch assignment.

## 10. Operational practices

- Use feature branches and pull requests.
- Keep `main` releasable.
- Require type-checking, linting, and tests in CI as they become available.
- Use conventional, descriptive commit messages.
- Prefer small pull requests with tests and documented decisions.
