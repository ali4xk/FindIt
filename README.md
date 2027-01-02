# FindIt

A campus lost-and-found app for the Mobile App Development semester project at PUCIT. Built in JavaScript with React Native, Expo Router and Supabase.

## Run locally

Use a recent Node 24 release and npm. In the project directory run these PowerShell commands.

```powershell
git fetch origin
git switch master
git pull --ff-only
npm ci
Copy-Item .env.example .env.local
```

Skip the copy if you already have a local configuration. In .env.local set EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY to the project's publishable key from the [Supabase dashboard](https://supabase.com/dashboard/project/resrvfjmimlsferyngbn/settings/api-keys). The project URL is prefilled. Never use a secret or service-role key. Restart Expo after changing the environment.

```powershell
npx expo start --clear
```

Open with an SDK 58 compatible Expo client or press w for web. For an Android preview APK, configure the same two public variables in your EAS preview environment and run `npx eas-cli@latest build --platform android --profile preview` while signed into your Expo account.

## Database

The FindIt project already has the schema. For a fresh Supabase project only, run database/setup.sql once in the SQL Editor before registering users. Update both environment values. Enable email/password sign-in. For in-app email verification, keep email confirmation enabled. Under Supabase Authentication → Email Templates → Confirm signup, replace the message body with the following HTML and save.

```html
<h2>Verify your FindIt account</h2>
<p>Enter this code in FindIt to confirm your email.</p>
<h1>{{ .Token }}</h1>
<p>If you did not request this code, ignore this email.</p>
```

New users enter the emailed code on the registration screen. A successful verification signs them in. Previously sent links still use the original redirect settings.

The SQL creates three tables and a private items bucket. The signup trigger copies the display name to profiles. Signed-in members see listings and display names. Only owners can edit open posts. The feed has no access to the question column. A separate function supplies the question to the finder and eligible signed-in claimants. Claims are visible only to the claimant and finder. Approval records pickup instructions and rejects competing pending claims. The finder marks an item returned after handover. Close preserves history instead of deleting it.

Run database/check.sql in the SQL Editor as a single transaction to check access rules with disposable identities. The final rollback discards the test data.

## Code walkthrough

- context/AuthContext.js restores the session and app/_layout.js switches protected routes. Native tokens use SecureStore. Web uses the Supabase browser session.
- services/posts.js and services/claims.js handle queries. PostForm handles validation, the camera and gallery. Photos are optional JPEG, PNG or WebP up to 5 MB. Use a photo that hides identifying details.
- hooks/useRecords.js reloads on focus or pull-to-refresh. The latest 50 feed summaries are cached per user in AsyncStorage without signed photo URLs or private answers. Offline viewing is limited to the cached feed. Writes require connectivity.
- Home defaults to open items. Search and filters operate on the fetched listings. The app is sized for a course demo and does not paginate beyond the API row limit.

## Demonstration checklist

1. Register two accounts. Confirm email if prompted. Check failed login, sign-in, restart and logout. Open Profile and check the signed-in name and email. Sign out from Profile. Verify logged-out users cannot open an item link.
2. With account A, publish a lost item and a found item. Check missing fields, invalid dates, denied camera access, gallery, camera and a text-only submission.
3. Edit a post and replace its photo. Check Home, category, location, type, status and keyword filters. Verify an unmatched search shows an empty state.
4. With B, open A's found post, submit an answer and check Submitted Claims. Check self-claims and duplicate attempts are unavailable.
5. With A, open Incoming Claims. Approve with a public campus meeting point. With B, refresh and verify instructions. Repeat with another item for rejection.
6. With A, mark the handed-over item returned and close the lost item. Check counts, filters and item status on both accounts.
7. Load the feed, disconnect, refresh and check the cached list and retry message. Reconnect, retry and verify current data.
