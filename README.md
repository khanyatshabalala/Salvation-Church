# Salvation Church App

A mobile application for Salvation Church of the Revival of Faith. The app keeps members informed about church life, central teachings, services, activities, groups, and member communication across branches.

## Project status

The initial Expo application foundation is in place. Current screens are structural placeholders; authentication, database schema, live church data, messaging, and notification delivery are not implemented yet.

## Member navigation baseline

The provisional six destinations are:

1. **Home** — church updates and a personalised overview.
2. **The Word** — Today's Word and sermon archive.
3. **Calendar** — services, events, outings, and schedule changes.
4. **Groups** — fellowship groups and approved serving departments.
5. **Messages** — member-to-member and authorised group conversations.
6. **More** — secondary features, profile, and settings.

Notifications are accessible from Home and relevant screens. The navigation will be reviewed on actual devices during development.

## Technology

- React Native + Expo SDK 58
- TypeScript (strict mode)
- Expo Router
- Supabase Auth + PostgreSQL + Row Level Security
- Lucide React Native icons
- Expo SecureStore for session persistence

## Local setup

Use Node.js 22.13 or newer.

```bash
npm install
cp .env.example .env
npx expo install --fix
npx expo-doctor
npm run typecheck
npm run lint
npm run start
```

Add the Supabase project URL and publishable/anon key to `.env`. Never put a service-role key in the mobile app or in an `EXPO_PUBLIC_*` variable.

The first dependency installation must generate `package-lock.json`; commit that lockfile so subsequent installs and CI can use `npm ci`. See [local development setup](docs/DEVELOPMENT.md).

## Documentation

- [Product requirements](docs/product/requirements.md)
- [Architecture overview](docs/architecture/overview.md)
- [Security and authorisation](docs/architecture/security-and-authorization.md)
- [Architecture decision records](docs/decisions/README.md)
- [Contribution guide](CONTRIBUTING.md)

## Security principles

- RLS is the authoritative data-access boundary.
- Client-side route and menu filtering is not security enforcement.
- Never commit secrets, service-role keys, real member data, or production exports.
- Privileged roles are assigned through trusted administrative workflows, never public signup metadata.
- Safeguarding and privacy requirements must be implemented before directory and messaging features are enabled.
