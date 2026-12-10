# Security and authorisation baseline

Security is a product requirement, not a final hardening task. This document defines the baseline for all features.

## 1. Authentication is not authorisation

Supabase Auth identifies the signed-in user. It does not automatically mean the person is an approved church member or has leadership privileges.

The application must distinguish at least:
- Unauthenticated account.
- Authenticated account awaiting membership approval.
- Approved member.
- Member with additional scoped role assignments.

## 2. Role and permission model

Do not rely on a single mutually exclusive role field. A person may be a member, a serving-team member, a department leader, and a pastor in different scopes.

Proposed concepts:
- `roles`
- `permissions`
- `role_permissions`
- `user_role_assignments`
- `role_requests`

Assignments should include scope where relevant, such as church-wide, branch, or department. A branch pastor's assignment does not automatically grant church-wide administrator privileges.

Never use user-editable Supabase `user_metadata` as the source of authority. Privileged role assignments must be written only through trusted administrative workflows.

## 3. Database enforcement

- Enable RLS on every table exposed through the Supabase API.
- Grant only the minimum required table/function privileges.
- Write explicit SELECT, INSERT, UPDATE, and DELETE policies as appropriate.
- Use security-definer functions only when necessary, with a fixed safe search_path and carefully constrained execution grants.
- Validate actor permissions inside trusted database functions; do not trust a client-provided role or actor ID.
- Use foreign keys, check constraints, and unique/partial indexes for invariants.
- Test both allowed and denied access.

## 4. Sensitive data

Apply least privilege to:
- Membership applications and administrative notes.
- Phone numbers and email addresses.
- Prayer requests.
- Private messages and reports.
- Announcement audit history.
- Serving-team information.

Do not expose private profile fields through directory queries. Prefer an explicit public/member profile projection over returning the full profile row and hiding fields in the UI.

## 5. Announcement audit trail

- Store audit events separately from announcement content.
- Capture actor, action, timestamp, and relevant before/after state or a safe change summary.
- Use trusted database-side logic to create audit entries.
- Normal clients must not update or delete audit records.
- Permit audit reads only to authorised Pastor Generals and administrators.
- Congregation-facing announcement queries must not reveal author/editor metadata or audit history.

## 6. Member directory and messaging

- Directory access is limited to approved members.
- Profiles must have explicit discoverability and field-visibility settings.
- Contact details are private by default.
- Messaging access is limited to conversation participants and authorised group members.
- Validate participant eligibility when creating conversations and adding members.
- Provide block/report and moderation workflows.
- Do not launch unrestricted adult-to-minor direct messaging. Final age and safeguarding rules must be approved and enforced server-side before messaging is enabled for minors.

## 7. Notifications

Push payloads should contain minimal sensitive information. A notification should identify the event and route the app to fetch the authorised record. Never treat possession of a push payload or guessed record ID as access permission.

## 8. Session and client storage

- Follow current Supabase + Expo guidance for auth persistence and token refresh.
- Use secure platform storage for session credentials.
- Do not store service-role credentials or privileged secrets in the app.
- Avoid persisting prayer requests, private messages, membership records, or audit logs in general-purpose offline storage.
- Clear or invalidate cached user-scoped data on sign-out, account change, and permission revocation.

## 9. Threat-oriented acceptance checks

Before release, verify:
1. A pending applicant cannot access member-only content.
2. A member cannot query audit logs.
3. A member cannot promote themselves or another user.
4. A branch-scoped leader cannot read or modify another branch's restricted data.
5. A department leader cannot manage another department.
6. Revoked permissions are reflected after the authorisation context is refreshed.
7. Conversation participants alone can read private messages.
8. Blocked users cannot continue contacting the blocker through new conversations.
9. Unapproved serving-team members cannot read restricted team content.
10. Profile privacy settings are enforced by database policies, not only presentation code.
