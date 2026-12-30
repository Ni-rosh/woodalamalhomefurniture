# Wood Al Amal Website — Technical Overview

## Project summary

A responsive, single-page company website for Wood Al Amal Home Furniture Manufacturing L.L.C.S.P. It presents the company, furniture categories, MDF woodwork services, a visual gallery, contact details, and social/contact links.

The current project is a frontend-only website. It has no application server, database, authentication, CMS, or custom API.

## Technology stack

| Area | Technology | How it is used |
| --- | --- | --- |
| Framework | Next.js 16 App Router | Page and root layout structure, metadata, build tooling, and static-site output. |
| UI | React 18 | Renders the page and the small client-side mobile-navigation interaction. |
| Language | TypeScript / TSX | Typed React page and layout source. |
| Styling | Tailwind CSS 3 + custom CSS | Responsive utility styling, brand colors, typography, section layouts, hover effects, and reduced-motion behavior. |
| Build tooling | Node.js and npm | Installs dependencies and runs development/build scripts. |
| Source control | Git and GitHub | Tracks and shares the project. |


### Flow in plain language

1. **Build:** Next.js combines the page, root layout, styles, and assets when `npm run build` runs.
2. **Export:** Because `next.config.mjs` sets `output: "export"`, Next.js writes static files to `out/`.
3. **Serve:** A static host serves those files to a visitor's browser; no application server or database is required for the current site.
4. **Interact:** The browser displays the page and runs the small React mobile-menu interaction. Section links scroll within the page; phone, email, WhatsApp, and Instagram links open their respective apps or sites.
5. **Load visuals:** The local logo comes from `public/`; furniture photos are fetched from Unsplash URLs.

### Main files

- `app/page.tsx` — Single-page content, product/gallery data, responsive navigation state, icons, and contact/social actions.
- `app/layout.tsx` — Root HTML layout, Google font setup, and page metadata.
- `app/globals.css` — Global styles, theme values, hero background, animations, and reduced-motion styles.
- `tailwind.config.ts` — Tailwind content scanning, brand colors, and font family aliases.
- `postcss.config.mjs` — Tailwind and Autoprefixer PostCSS plugins.
- `next.config.mjs` — Static export, Turbopack project root, and image optimization settings.
- `public/logo.png` — Public copy of the supplied company logo used by the page.
- `package.json` / `package-lock.json` — Scripts and locked JavaScript dependencies.

## Rendering and interactions

The page uses Next.js App Router, with the single page component marked as a client component because it controls whether the mobile navigation menu is open. The rest of the site does not use a custom backend.

Navigation links scroll to section IDs on the same page. Phone links use `tel:`; email uses `mailto:`; WhatsApp links open a chat to the company number with a prefilled enquiry; Instagram opens in a new tab. Contact information and content are currently written directly into the page component.

The root layout defines the document title, description, keywords, and Open Graph metadata. It also loads Cormorant Garamond for display headings and DM Sans for body text using `next/font/google`.

## Images and other visual assets

- **Company logo:** The provided logo is copied into `public/logo.png` and rendered with Next.js `Image` using a local public URL.
- **Interior/furniture photos:** The hero background uses an Unsplash image URL in CSS. The product and gallery photos use Unsplash image IDs assembled into remote image URLs in `app/page.tsx`.
- **Image component:** Content photos use `next/image` with `fill` and `sizes` so the image fits its responsive card. `images.unoptimized: true` is enabled because the project is configured for static export; the Next.js server-side image optimizer is not part of this deployment.
- **Hosting note:** The stock photos are remote, so visitors need internet access to fetch them and the external image URLs must remain available. Confirm each image's source and usage terms before changing, redistributing, or relying on it commercially. These URLs are not a local copy of the source photos.

## Styling approach

Tailwind CSS supplies most layout and responsive behavior. The palette and font aliases are centralized in `tailwind.config.ts`; global rules and a few reusable classes live in `app/globals.css`. Responsive breakpoints change navigation, columns, and spacing. Small transitions are used for visual feedback, and a `prefers-reduced-motion` rule reduces motion for visitors who request it.

## Build and hosting

Install dependencies with `npm install`. Run the local development server with `npm run dev`. Run `npm run build` to generate a static export in `out/` because `next.config.mjs` sets `output: "export"`. A static host should publish the contents of `out/`.

The repository currently has `npm run start` mapped to `next start`, which is intended for a Next.js server deployment; it is not the serving mechanism for the static `out/` export. For static hosting, use the host's local preview or another static file server to inspect the exported output.

## Current limitations / future discussion

- No form submission, backend, database, CMS, analytics, or content management is implemented.
- Contact information and page content are maintained in source code.
- Product and gallery images are stock-image inspiration and not verified photographs of the company's completed projects.
- **Licensing notice:** The footer currently has a general copyright line, but no detailed website, content, or third-party asset licensing notice. Before launch, confirm the applicable rights and wording for the company content, logo, and photos, then add the approved notice to the footer.
- The current `main` branch represents the code committed to this repository; confirm it contains the exact revision intended for review before sharing a specific feature or deployment configuration.
