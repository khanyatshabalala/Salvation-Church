# Salvation Church App

A mobile application for Salvation Church of the Revival of Faith. The app is intended to keep members informed about church life, central teachings, services, activities, groups, and member communication across branches.

> **Project status:** Foundation and requirements documentation. The runnable mobile application has not yet been scaffolded.

## Product direction

The application is church-first, not a general-purpose social network. Its core purpose is to help members stay informed, connected, and aligned with the church's activities and teachings.

The current proposed member navigation is:

1. **Home** — church-wide updates and a personalised overview.
2. **The Word** — Today's Word and the sermon archive.
3. **Calendar** — services, events, outings, and schedule changes.
4. **Groups** — fellowship groups and approved serving departments.
5. **Messages** — member-to-member and authorised group conversations.
6. **More** — secondary features, profile, and settings.

The six-tab layout is provisional and will be evaluated on real devices during implementation. Notifications remain accessible from the Home header and relevant feature screens; they are not currently a dedicated bottom-navigation tab.

## Documentation

- [Product requirements](docs/product/requirements.md)
- [Architecture overview](docs/architecture/overview.md)
- [Security and authorisation](docs/architecture/security-and-authorization.md)
- [Architecture decision records](docs/decisions/README.md)
- [Navigation decision](docs/decisions/0002-member-navigation.md)
- [Contribution guide](CONTRIBUTING.md)

## Proposed technology

- React Native with Expo
- TypeScript
- Expo Router
- Supabase Auth and PostgreSQL
- PostgreSQL Row Level Security (RLS)
- TanStack Query for server state
- Zustand for local client state
- React Hook Form and Zod for forms and validation
- Expo Notifications
- Lucide React Native for a consistent icon system

Technology choices are documented as decisions and may be revisited with a written rationale.

## Development principles

- Security is enforced by the backend and database, not by hiding UI elements.
- Use least-privilege access and explicit, scoped permissions.
- Keep business rules out of screen components.
- Use feature-based modules and clear boundaries.
- Version-control database migrations.
- Never commit secrets, service-role keys, real member data, or production exports.
- Prefer small, reviewable changes with tests and documented decisions.

## Getting started

The setup instructions will be added with the first runnable Expo scaffold. Until then, use the documentation above as the source of truth for the agreed product direction and unresolved decisions.
