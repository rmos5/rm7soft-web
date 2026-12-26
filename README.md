# rm7soft Website

Static website for `rm7soft.com`.

## Structure

- `index.html` - rm7soft home page
- `privacy.html` - rm7soft privacy policy
- `support.html` - rm7soft support page
- `terms.html` - rm7soft terms of use
- `playmyplan/` - PlayMyPlan product pages
- `heelrehab/` - HeelRehab exercise guide, demonstration and privacy policy
- `shadows/` - Shadows product page and photo tips
- `framework/` - framework libraries, starter templates and test coverage
- `assets/` - shared images and CSS

## Deployment

The live site is hosted on Cloudflare. It uses plain HTML and CSS with no build step.

`wrangler.jsonc` configures static assets for the existing Cloudflare Worker deployment. Keep that deployment configuration when publishing updates.

Pushes to the GitHub `main` branch automatically trigger Cloudflare Workers Builds for `rm7soft-web-github-worker`. Verify the build succeeds and the updated content is live at `https://rm7soft.com/`.

## Product pages

Use official artwork and verify the exercise descriptions against the app.
Keep the HeelRehab demonstration video and privacy policy available at their
existing addresses. Keep the shared advertising file at https://rm7soft.com/app-ads.txt.

## PlayMyPlan

The product page is at https://rm7soft.com/playmyplan/. Use the C3 Cyan icon,
the Play feature graphic and the tagline “Plan. Routine. Action!”.
The store artwork and shortcut vectors are exported from the PlayMyPlan project.
The white arrow with a hollow center opens the player. A solid center starts
playback. The small repeat arrow uses Font Awesome Free by Fonticons, Inc.
Keep the accompanying license with the shortcut artwork.

The preview is invite-only. Direct inquiries to support@rm7soft.com until a
dedicated alias has been verified. Do not reuse a previous product download.
Keep APKs out of this repository, limit Drive access to approved testers and
keep signing keys separate. The developer website must continue to serve
https://rm7soft.com/app-ads.txt at the domain root.

## Framework

The homepage and https://rm7soft.com/framework/ open a prefilled email request
to support@rm7soft.com. The team sends the guide manually. Keep all copies of
the guide outside the website and its deployment artifacts.

The test table describes six .NET 10 suites from framework revision a5eab35.
Refresh the date and counts together after a complete run. Device checks and
live Google services require separate verification.

## Website design

Keep the headline and wordmark as live text. The shared navigation links to
PlayMyPlan, HeelRehab, the framework and support. The footer includes privacy and terms.
Check the header and footer on narrow screens when changing the navigation.
Use the shared styles, logo and wave artwork when adding product pages.
