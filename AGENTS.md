# Repository guidance for coding agents

## Before changing code
- Read `README.md`, `docs/product/requirements.md`, and the relevant architecture/security documents.
- Preserve church-specific requirements and distinguish confirmed facts from open decisions.
- Do not invent branches, church policies, leadership assignments, or member data.

## Engineering standards
- TypeScript strict mode; avoid `any`.
- Use Expo Router for navigation and Lucide React Native for icons.
- Keep screens presentational. Put business rules and data access in feature/application modules.
- Use TanStack Query for server state when introduced; do not mirror remote data into Zustand.
- Validate user input at runtime.
- Use accessible labels and adequate touch targets.
- Prefer small, reviewable changes.

## Security
- Supabase RLS and trusted database functions enforce access.
- Hiding a screen or tab is not an authorisation boundary.
- Never trust user-editable auth metadata for roles.
- Never expose service-role keys or secrets to the client.
- Treat prayer requests, membership applications, private messages, and audit logs as sensitive.
- Do not enable messaging for minors until safeguarding rules are explicitly approved and enforced.

## Validation
Before a pull request, run:
- `npm run typecheck`
- `npm run lint`
- `npx expo-doctor`

Add tests for new business rules and access-control behaviour. Do not claim checks passed unless they were actually run.
