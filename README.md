# rm7soft Website

Static website for `rm7soft.com`.

## Structure

- `index.html` - rm7soft home page
- `privacy.html` - rm7soft privacy policy
- `support.html` - rm7soft support page
- `terms.html` - rm7soft terms of use
- `heelrehab/` - HeelRehab exercise guide, demonstration and privacy policy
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

## Framework

The homepage and https://rm7soft.com/framework/ open a prefilled email request
to support@rm7soft.com. The team sends the guide manually. Keep all copies of
the guide outside the website and its deployment artifacts.

The test table describes six .NET 10 suites from framework revision a5eab35.
Refresh the date and counts together after a complete run. Device checks and
live Google services require separate verification.

## Website design

Keep the headline and wordmark as live text. The shared navigation links to
HeelRehab, the framework and support. The footer includes privacy and terms.
Check the header and footer on narrow screens when changing the navigation.
