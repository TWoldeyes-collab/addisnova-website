# AddisNova Technologies — Marketing Website

Premium single-page marketing site for **AddisNova Technologies LLC** (addisnova.com).
U.S.-led technology consulting powered by Ethiopian engineering talent.

Built with React + Vite + TypeScript + Tailwind CSS v4, Framer Motion, and lucide-react.

---

## Tech stack

| Concern      | Choice                          |
| ------------ | ------------------------------- |
| Framework    | React 18                        |
| Build tool   | Vite 6                          |
| Language     | TypeScript (strict)             |
| Styling      | Tailwind CSS v4 (`@theme` tokens) |
| Animation    | Framer Motion                   |
| Icons        | lucide-react                    |
| Fonts        | Sora (display) + Inter (body)   |

---

## Project structure

```
src/
  main.tsx            App bootstrap
  App.tsx             Shell: Navbar + Home + Footer
  index.css           Tailwind import + @theme design tokens
  types/index.ts      Shared TypeScript interfaces
  lib/motion.ts       Reusable Framer Motion variants
  data/               All page content (edit these to change copy)
    services.ts
    engagementModels.ts
    technologies.ts
    industries.ts
    values.ts
    navigation.ts
  components/
    ui/               Container, SectionHeading (shared primitives)
    Navbar.tsx  Hero.tsx  TrustBar.tsx  Services.tsx  WhyAddisNova.tsx
    EngagementModels.tsx  TechStack.tsx  Industries.tsx  About.tsx
    CTA.tsx  ContactForm.tsx  Footer.tsx
  pages/Home.tsx      Section composition
```

**Design principle:** every section renders from a file in `data/`. To add a
service, industry, or technology, edit the relevant data file — no JSX changes.

---

## Getting started

Requires Node.js 18+ (20+ recommended).

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:5173
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build locally
```

---

## Editing content

- **Copy / cards:** edit the files in `src/data/`.
- **Colors & fonts:** all brand tokens live in the `@theme` block at the top of
  `src/index.css` (e.g. `--color-navy-900`, `--color-gold`, `--font-display`).
- **Navigation & company details:** `src/data/navigation.ts`.

### Making the contact form live

The form is wired for [Web3Forms](https://web3forms.com) (free). Open
`src/components/ContactForm.tsx` and set your access key:

```ts
const WEB3FORMS_ACCESS_KEY = 'your-access-key-here';
```

While the key is empty the form runs in **demo mode**: it validates and shows a
success state without sending anything.

---

## Deployment

The build output is a static site in `dist/` — deployable anywhere static files
are served.

### Option A — Azure Static Web Apps (recommended)

1. Push this repo to GitHub.
2. In the Azure Portal: **Create → Static Web App**, connect the repo.
3. Build settings:
   - **App location:** `/`
   - **Output location:** `dist`
   - **Build command:** `npm run build`
4. Azure provisions a GitHub Action that builds and deploys on every push.
5. Add your custom domain (`addisnova.com`) under **Custom domains**.

### Option B — Hostinger VPS (nginx)

1. On your machine: `npm run build` (produces `dist/`).
2. Copy `dist/` to the server, e.g. `/var/www/addisnova`:
   ```bash
   scp -r dist/* user@your-vps-ip:/var/www/addisnova/
   ```
3. nginx server block (serves the SPA):
   ```nginx
   server {
       listen 80;
       server_name addisnova.com www.addisnova.com;
       root /var/www/addisnova;
       index index.html;
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```
4. Reload nginx: `sudo nginx -t && sudo systemctl reload nginx`.
5. Add HTTPS with Certbot: `sudo certbot --nginx -d addisnova.com -d www.addisnova.com`.

> The `try_files … /index.html` line matters if you later add client-side
> routing, so deep links resolve to the app instead of a 404.

---

## Accessibility & quality notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`).
- Visible keyboard focus rings; `prefers-reduced-motion` respected globally.
- Labeled form fields, `aria-expanded` mobile menu, `alt`/`aria-hidden` on icons.
- Color contrast tuned for the navy/gold/white palette.

© AddisNova Technologies LLC
