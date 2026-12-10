# ADR 0002: Member bottom navigation

- **Status:** Accepted as a provisional implementation baseline
- **Date:** 2026-12-10

## Context

The app must prioritise church life, teachings, services, and member participation. Messaging and member discovery are useful supporting capabilities, but the product must not become primarily a social network.

The navigation layout has not yet been tested on physical devices. The number of tabs may be reduced during implementation if the experience feels crowded.

## Decision

Use the following six proposed bottom-navigation destinations as the initial implementation baseline:

1. **Home** — church overview, important announcements, upcoming items, and notification entry point.
2. **The Word** — Today's Word and sermon archive.
3. **Calendar** — recurring services, events, outings, and schedule changes.
4. **Groups** — fellowship groups and serving departments.
5. **Messages** — member-to-member and authorised group conversations.
6. **More** — secondary features, profile, and settings.

Notifications are not a dedicated bottom tab at this stage. A notification bell with an unread indicator should be accessible from Home and relevant screens, opening a notification inbox.

## Consequences

- The six destinations give the core church experience direct access.
- Calendar is prominent because service schedules and events are central to member awareness.
- Groups and Messages remain distinct: group membership/activities are not the same thing as conversations.
- The navigation may be simplified after usability checks on actual phone sizes.
- The icon system should use Lucide React Native consistently, with matching stroke style, sizing, active/inactive states, and text labels. Avoid mixing icon libraries.

## Revisit when

- A working navigation shell is available on device.
- Usage patterns show that one or more destinations are rarely used.
- The six-item layout is visually crowded or difficult to operate.
