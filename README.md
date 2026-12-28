# JidouNavi Landing Page

Landing page for [JidouNavi](https://jidou-navi.vercel.app) — launched July 2026 with the Android app live on Google Play.

## Stack

- **Frontend:** Plain HTML/CSS/JS (no build step)
- **Backend:** Supabase (waitlist table + edge functions for emails)
- **Hosting:** Vercel (auto-deploy on push to `main`)
- **Domain:** jidou-navi.vercel.app (free; jidou-navi.app expires on 28 January 2027 and is not renewed)

## Structure

```
index.html          Home (English)
es/                 Spanish version (index, privacy, terms, delete-account, unsubscribe)
home.css, home.js   Look of the two home pages, and the items that drop into the tray
assets/v2/          Pictures of the home pages (app pictures per language)
styles.css          Look of the legal pages
privacy.html        Privacy policy (Play Store requirement)
terms.html          Terms of service
delete-account.html Account deletion instructions (Play Store requirement)
unsubscribe.html    Email unsubscribe page
404.html            Error page
supabase/           Migrations + edge functions (welcome, launch, unsubscribe emails)
LAUNCH_PLAN.md      Launch checklist (complete) + post-launch notes
```

Good to know:
- Text changes go into both `index.html` and `es/index.html`.
- Files in `assets` are cached for a year: give a changed picture a new name.
- The waitlist form is gone (December 2026): the app is out on Android, iOS is to be decided. `assets/icon.png` stays for the emails.

## Emails

Supabase edge functions in `supabase/functions/`:

- `send-welcome-email` — was sent on waitlist signup (no form uses it now)
- `send-launch-email` — launch announcement (EN/ES, double-send-proof via `launch_email_sent` flag; already sent)
- `unsubscribe` — handles unsubscribe links

The first two are not in use and cannot send any more once `jidou-navi.app` ends (28 January 2027): they send from that domain.

Deploy by pasting the file into the function's Code tab in the Supabase dashboard, or with the CLI if it is signed in to the
right account.

## Local Development

Open `index.html` in a browser, or:

```bash
npx serve .
```

## Deployment

Push to `main` → Vercel auto-deploys to https://jidou-navi.vercel.app.

## License

Private - All rights reserved
