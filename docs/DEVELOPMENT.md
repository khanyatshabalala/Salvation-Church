# Local development setup

## Requirements

- Node.js 22.13 or newer.
- npm (ships with Node.js).
- Expo Go compatible with the project's SDK for quick previews, or preferably an Expo development build for native feature work.
- Android Studio/emulator or an iOS device/simulator as appropriate.

## First-time setup

1. Clone the repository and check out the scaffold branch/merged main branch.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Align Expo-native package versions and run diagnostics:

   ```bash
   npx expo install --fix
   npx expo-doctor
   ```

4. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

5. Add the Supabase project URL and publishable/anon key to `.env`.

   Do not use a Supabase service-role key in the mobile application or in any `EXPO_PUBLIC_*` variable.

6. Run checks and start the app:

   ```bash
   npm run typecheck
   npm run lint
   npm run start
   ```

## Lockfile policy

The initial scaffold intentionally does not include a generated lockfile because dependencies have not yet been installed in a real Node environment. After the first successful `npm install`, commit the generated `package-lock.json`. From that point onward, use `npm ci` for clean, reproducible installs and CI.

Do not hand-author or guess a package lock.

## Supabase setup

The mobile client expects:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

The client uses Expo SecureStore for persisted auth sessions. The Supabase client is created lazily so the app shell can render before a development Supabase project is configured.

RLS policies and database migrations must be in place before any member data is exposed. The publishable/anon key is not a substitute for RLS.

## Appearance preference

The app defaults to the church's light brand palette. Members can enable dark mode in **More → Appearance**. The preference is stored locally with Expo SecureStore and does not affect another member's appearance setting.

## Current scaffold boundaries

The six tab routes and Home screen are presentation scaffolding only. They do not yet contain live data, working notifications, authentication, or messaging. The appearance setting is functional, but other settings are not implemented. Do not treat placeholder UI as completed functionality.
