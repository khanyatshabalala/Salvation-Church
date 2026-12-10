# Product requirements

**Status:** Working baseline; subject to validation during implementation.

## 1. Product purpose

The app exists to keep members in sync with everything regarding their church life: central teachings, announcements, service schedules, church events, groups, and authorised communication.

It is a church application first. Member discovery and messaging support fellowship; they must not displace the church's core purpose.

## 2. Audience and account model

- The primary app audience is eligible church members, generally from age 14.
- Sunday School remains part of the church's organisational structure, but children are not assumed to have phones, app accounts, or access to messaging.
- Do not create a child-facing Sunday School experience as part of the initial scope.
- The exact account eligibility and safeguarding policy for any member under 14 must be confirmed before account registration and messaging rules are finalised.
- A person must be an approved member before accessing the member directory, member messaging, or member-only content.
- A pending registration is not an approved membership.

## 3. Church structure

### Branches and central leadership

- Makhaza is the mother church and the base of the founder/Apostle.
- Other branches follow the central leadership and receive the central message.
- A member has one primary/registered branch.
- Attending Makhaza or another branch occasionally does not create a second membership.
- Branch pastors are assigned to at most one branch at a time. A pastor may be reassigned or temporarily have no branch assignment. Assignment history must be retained.
- Authority to communicate or publish a central message is independent of a pastor's branch assignment.
- Do not infer or hardcode a complete branch list from examples mentioned during planning.

### Leadership roles

Keep these concepts distinct:
- Founder/Apostle — central spiritual leadership.
- Church Administrator — operational administration.
- Pastor General — church-wide pastoral authority.
- Branch Pastor — pastoral responsibility for an assigned branch.
- Department Leader — responsibility for an assigned serving department.
- Member — approved congregation member.

A person may hold multiple roles. Roles and permissions must be explicitly assigned and scoped; titles alone must not grant unintended access.

## 4. Core member experience

### Home

A member landing page with a concise overview of:
- Important church announcements.
- Upcoming services and events.
- Relevant church updates.
- A prominent route to the current central message / Today's Word.
- A notification bell with an unread indicator.

Home should summarise and link to content; it should not duplicate every feature in full.

### The Word

- Today's Word is the central leader's message for the day/service.
- The central leader may decide the scripture on the morning itself, so authorised publishing must be fast and must not require advance scheduling.
- The same message is relayed to branches; this is more than merely sharing the same scripture reference.
- Keep a sermon/message archive with date, scripture reference, title when available, notes or outline, and optional external media link.
- Daily Bible reading/devotional content is separate from Today's Word.

### Calendar

The calendar brings together planned services, church events, department activities/outings, and schedule changes. Members should be able to filter by branch and activity type.

Confirmed recurring service schedule:

| Day | Makhaza | Other branches |
|---|---|---|
| Monday–Friday | 10:00 and 18:00 | 18:00 |
| Saturday | 10:00 | No recurring service confirmed |
| Sunday | 08:00 and 10:00 | 10:00 |

Schedules must be configurable by authorised administrators so special services, cancellations, and changes do not require an app release.

The church's 24/7 operation refers to ministry/church operations, not continuous 24-hour services.

### Groups

Two different kinds of group must be supported:

**Fellowship groups**
- Youth
- Women
- Men
- Sunday School

These groups are primarily for belonging, recognition/celebration occasions, and occasional outings. Do not invent dedicated weekly services, conferences, or complex schedules for them.

**Serving departments**
- Assistants (ushers)
- Media
- Worship Team

Membership in these departments is approval-based because they represent people actively serving. Initially, church administrators approve applications. Approval authority may later be delegated to appointed department leaders.

A member may belong to multiple groups/departments. Being a member does not make someone a leader. Department-specific instructions and serving schedules may be supported where needed.

### Messages and member directory

- Provide a member directory with discoverable profiles for approved members.
- Directory participation and profile fields must have privacy controls.
- Phone numbers and email addresses are private by default.
- Provide private one-to-one messaging and authorised group conversations.
- Include block/report controls and safeguarding rules.
- Do not assume Sunday School children have app accounts.
- Messaging eligibility, especially for any under-18 accounts, must be governed by an explicit safeguarding policy before launch.

### Notifications

Notifications are available through a bell from Home and through relevant screens. They may point to announcements, service changes, calendar events, group updates, and messages.

A push notification is a delivery mechanism, not the authoritative record. The app must fetch and authorise the underlying content when opened.

## 5. Announcements and governance

- Announcements may be church-wide, branch-specific, or department-specific.
- Any authorised Pastor General and authorised administrators may create/manage announcements, subject to explicit capabilities.
- The initial setup includes three administrator accounts, provisioned through a trusted process after account verification.
- Do not grant administrator access through public signup or user-editable profile metadata.
- Keep administrator and Pastor General as distinct concepts.
- Preserve an audit trail of announcement creation, edits, publication, and archival.
- Other Pastor Generals and administrators may inspect the audit trail.
- Congregation members must not see announcement author/editor metadata or audit records.
- Prefer archival over destructive deletion.

## 6. Language

- Launch interface language: English.
- Content fields must support Unicode so English, isiXhosa, and mixed-language announcements/messages render correctly.
- Translation/localisation can be considered later; no translation workflow is required for launch.

## 7. Secondary features

The following are candidates for the More area and require further prioritisation:
- Bible reading and study.
- Prayer requests.
- Testimonies.
- Profile and privacy settings.
- Notification preferences.
- Branch/service information.

Prayer requests require particularly strict privacy controls and should not be treated as ordinary public posts.

## 8. Out of scope for initial release unless separately approved

- A child-facing Sunday School application.
- Public social networking outside the approved congregation.
- Public member profiles indexed by search engines.
- Unrestricted adult-to-minor direct messaging.
- Complex fellowship-group service/conference management.
- Storing large sermon video/audio files when a reliable external media link is sufficient.
- Uploading scanned membership forms as a substitute for structured member records.

## 9. Open decisions

These must be resolved before the related feature ships:
- Exact minimum age and exception process for accounts under 14.
- Safeguarding rules for messaging minors and adult members.
- Member-directory default visibility and profile field controls.
- Who can create group conversations and add participants.
- Final bottom-navigation arrangement after device testing.
- Final More-menu prioritisation.
- Branch-specific schedule exceptions and who may publish them.
- Exact membership approval workflow and required member data.
