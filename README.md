# Jidou Navi

[English](https://jidou-navi.vercel.app) · [Español](https://jidou-navi.vercel.app/es) · [Google Play](https://play.google.com/store/apps/details?id=com.jidounavi.app) · [Project details](https://leandrotrabucco.me/en/projects/jidou-navi)

Jidou Navi is a community map of vending machines in Japan. People add machines they find, upload photos and check in when they visit. We launched the Android app in July 2026.

<p align="center">
  <img src="assets/v2/en-map.webp" width="21%" alt="Map of vending machines in Japan">
  <img src="assets/v2/en-add.webp" width="21%" alt="Choosing a location for a new machine">
  <img src="assets/v2/en-checkin.webp" width="21%" alt="Checking in at a machine">
  <img src="assets/v2/en-passport.webp" width="21%" alt="Jidou Navi passport">
</p>

## What’s in this repo

This is the bilingual website for the Android app. Both languages use the same CSS and JavaScript, with separate HTML and screenshots for each language.

| Area | Files |
| --- | --- |
| Home | [English](index.html) and [Spanish](es/index.html), [layout](home.css) and [animations](home.js) |
| App screenshots | [English and Spanish assets](assets/v2/) |
| Privacy and terms | [Privacy policy](privacy.html), [terms of service](terms.html) and [shared styles](styles.css) |
| Account and email | [Account deletion](delete-account.html), [unsubscribe page](unsubscribe.html) and [Supabase function](supabase/functions/unsubscribe/) |
| Spanish pages | [Policies and account help](es/) |

## Run locally

From the repository root, start a static server. There’s no build step.

```sh
npx serve .
```

Open the local URL printed by the server. Check both `/` and `/es/` when changing the homepage.

## Publishing changes

- Edit both language versions together.
- Give updated images a new filename and update the references. The site caches assets for a year.
- Vercel deploys `main` to [jidou-navi.vercel.app](https://jidou-navi.vercel.app).

The [launch notes](LAUNCH_PLAN.md#post-launch-maintenance) cover the retired waitlist, email functions and domain change.

All rights reserved.
