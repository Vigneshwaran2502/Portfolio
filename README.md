# Vigneshwaran R · Developer Portfolio

[**Visit the portfolio**](https://vigneshwaranr.vercel.app/github) · [Projects](https://vigneshwaranr.vercel.app/projects) · [Résumé (PDF)](https://vigneshwaranr.vercel.app/assets/Vigneshwaran_Resume.pdf) · [Contact](https://vigneshwaranr.vercel.app/contact)

[![Vigneshwaran R’s portfolio preview. Open the live website.](public/portfolio-preview.png)](https://vigneshwaranr.vercel.app/github)

I'm a Computer Science and Engineering student at Easwari Engineering College, Chennai, and a Salesforce Certified MuleSoft Developer. I built this portfolio to share my work in full-stack development and API integration, along with the people and experiences that shaped it.

## Where to start

- **[Project Galaxy](https://vigneshwaranr.vercel.app/projects)** — Explore seven projects in 3D or browse the cards for a quick overview. Start with MineLoop for hardware integration, GreenLedger for internship work, or FitSync for business workflows.
- **[Experience](https://vigneshwaranr.vercel.app/experience)** and **[certifications](https://vigneshwaranr.vercel.app/certifications)** — See what I worked on during two remote internships and explore my MuleSoft and networking credentials.
- **[Beyond the Code](https://vigneshwaranr.vercel.app/gallery)** — My photo journal starts with how Speak with Ikigai helped me overcome stage fright. It also follows my hackathon teams, MineLoop lab work and the Copado Community Chennai launch.

## Sharing links

Use one entry path per channel. Each opens the same homepage and keeps its path in the browser so Vercel Web Analytics can group visits under **Pages**.

| Placement | Link |
| --- | --- |
| LinkedIn Featured | https://vigneshwaranr.vercel.app/linkedin |
| Résumé hyperlink | https://vigneshwaranr.vercel.app/resume |
| GitHub profile | https://vigneshwaranr.vercel.app/github |
| Job applications | https://vigneshwaranr.vercel.app/apply |
| WhatsApp | https://vigneshwaranr.vercel.app/whatsapp |

These paths identify the link used. Forwarded links keep their original label. The résumé path opens the portfolio, while the PDF link above downloads or displays the résumé.

## How it works

| Area | Implementation |
| --- | --- |
| Interface | React 19, Vite 8 and Tailwind CSS 4 with light and dark themes |
| Motion and 3D | Framer Motion, GSAP, Three.js via React Three Fiber, and OGL. Visitors can skip the intro, reduce motion or use project cards. |
| Coding profiles | [Profile API](api/profiles.js) and a [saved snapshot](src/profileStats.json) for when external services are unavailable |
| Contact | [Server-side validation](api/contact.js), Cloudflare Turnstile verification, Upstash Redis rate limits and Resend email delivery |
| Hosting | GitHub pushes to `main` trigger production builds on Vercel. [Section rewrites](vercel.json) let visitors open links like `/certifications` directly. |

## Run locally

Use Node.js 22.12+ and npm. You can explore the interface without email credentials.

```sh
git clone https://github.com/Vigneshwaran2502/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the localhost URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). Use `localhost` for the development Turnstile widget.

### Configure the contact form and SEO

Copy [.env.example](.env.example) to `.env.local` and restart Vite after editing it. For production, set the variables in Vercel before building. Keep credentials out of Git and never prefix secrets with `VITE_`.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Full HTTPS origin including the scheme, e.g. `https://vigneshwaranr.vercel.app`. Used for canonical links, sharing metadata and the sitemap. |
| `RESEND_API_KEY` | Resend key with sending access |
| `CONTACT_FROM` | Sender address or display name and address accepted by Resend |
| `TURNSTILE_SITE_KEY` | Public widget key for the permitted hostname |
| `TURNSTILE_SECRET_KEY` | Matching key for server-side verification |
| `UPSTASH_REDIS_REST_URL` | Redis REST endpoint for shared rate limits |
| `UPSTASH_REDIS_REST_TOKEN` | Token with read and write access to that database |

The recipient is defined in [src/profile.js](src/profile.js), separately from the sender. If you fork this project, change the recipient and profile links before testing delivery. Allow your deployment hostname in Turnstile and use a separate widget for local testing.

### Checks and maintenance

| Command | What it does |
| --- | --- |
| `npm run lint` | Check the source with ESLint |
| `npm run test:contact` | Test validation, verification, quotas and delivery with mocks. No real email is sent. |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Serve the built site locally with the contact and profile endpoints |
| `npm run profiles:refresh` | Refresh the saved coding profile data manually |

Development and production builds also [check the snapshot age](scripts/refresh-profiles.mjs) before starting. They attempt a refresh after seven days and keep the previous data if the request fails. This check runs when those commands start, independently of visitor traffic.

---

[LinkedIn](https://www.linkedin.com/in/vigneshwaran70/) · [GitHub](https://github.com/Vigneshwaran2502) · [Email me](mailto:vigneshwaran7002@gmail.com)
