# Portfolio maintenance

## Email and abuse protection

Copy missing entries from .env.example into .env.local. Keep RESEND_API_KEY and CONTACT_FROM. Add TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY from a Managed widget for localhost. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN from the database REST panel (standard read/write token). Restart Vite and visit http://localhost:5173/#contact. Only the public site key is exposed by GET /api/contact. Missing settings leave the email draft fallback enabled. Failed verification or Redis requests block direct sends.

For production set SITE_URL to the exact HTTPS origin and allow that hostname on a separate production widget. Run api/contact.js on Node. Vercel uses its managed x-real-ip header. Other platforms use the socket peer, so verify proxy configuration before enabling elsewhere. The recipient is fixed in src/profile.js.

Redis atomically reserves 30 seconds per IP, 3 per IP per 10 minutes, 5 per email per 24 hours, 1 identical normalized message per email per 10 minutes and 30 globally per 24 hours. Fixed windows begin at the first reservation. Failed provider attempts still consume quota. Use separate development and production databases. Run node scripts/test-contact.mjs for offline mock tests.

## Profiles
Run `node scripts/refresh-profiles.mjs` with internet access to refresh src/profileStats.json from public profile data. Rebuild after updating. If a source is unavailable, the previous snapshot is retained.

## Local release checks

Use npm run dev for the local site. npm run build creates the static bundle. No publishing step is included. Set SITE_URL to the final HTTPS origin before building for a public host. The Vite configuration then generates an absolute canonical URL, social preview URLs, robots.txt and sitemap.xml. Without that setting the build omits the canonical and sitemap and uses relative preview paths.

The predev and prebuild hooks check the GitHub and HackerRank snapshot age. When it is at least seven days old they attempt a refresh. The site never contacts profile APIs from a visitor's browser. A static build stays unchanged until it is built again. Run npm run profiles:refresh for a manual refresh. LeetCode is a link only.

Run npm run lint and npm run test:contact before release. The latter uses simulated provider responses. A successful simulation does not establish actual inbox delivery. Check GET /api/contact for readiness after setting the sender and key locally. Keep credentials outside version control.

## Asset review before public use

- The tracker videos, character sheets in public/assets/walk, and character art in public/assets came from the existing project or supplied files. There is no documented public redistribution permission in this review. Confirm rights or replace those assets before publishing. Turning effects off in the UI does not remove files from the public bundle.
- Confirm permission for public display of the group photographs, instructor images and workshop materials. Check visible badges and IDs. Review the résumé, phone number and certificate identifiers for public sharing.
- Vite copies public files even when no component references them. Check the local MineLoop video and old sprite/pose files before publishing. The project viewer currently uses the supplied Drive link.
- Gallery originals remain in public/assets. Each requires a WebP preview under public/reel and a thumbnail under public/thumb, preserving the path from public and appending .webp. Album covers and ordering are in src/components/Gallery.jsx.
- Keep the React Bits component attribution and check its license alongside other third-party UI and font licenses before release.

## Phase 2 profile updates
Once the bundled snapshot is seven days old, the page also checks /api/profiles. Run api/profiles.js as a Node function alongside api/contact.js. The profile route refreshes on demand with weekly caching and a one-hour retry after failures. Static-only hosting continues to use the build snapshot. No LeetCode statistics are collected.
