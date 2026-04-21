# Version 5

Version 5 is a standalone recruiter-first portfolio built with React, TypeScript, Vite, and Tailwind CSS.
It is designed as a premium "candidate briefing" UI that surfaces project proof, coding depth, certifications,
and contact shortcuts in a fast-scanning layout.

## Highlights

- Recruiter-friendly dashboard layout with proof-heavy cards and metrics
- Standalone dummy profile data, links, certifications, and coding signals
- React Router-based multi-page experience
- Tailwind-powered visual system
- PWA and compressed production build support via Vite plugins
- Local recruiter helper chat widget for portfolio Q&A

## Tech Stack

- React 18
- TypeScript
- Vite 5
- Tailwind CSS
- React Router DOM
- React Helmet Async
- Lucide React

## Project Structure

```text
Version5/
├── public/                  # Static public assets
├── src/
│   ├── components/          # Reusable UI pieces like the local chat widget
│   ├── data/                # Standalone dummy portfolio data and site metadata
│   ├── legal/               # Privacy and terms pages
│   ├── shared/              # Shared app helpers such as SEO
│   ├── App.tsx              # Main app shell and routes
│   ├── NotFoundPage.tsx     # 404 page
│   ├── index.css            # Global styling and design tokens
│   └── main.tsx             # App entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Getting Started

Install dependencies:

```bash
cd Version5
npm install
```

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Data Model

The app uses local standalone content so it can run independently.
You can update the following files to replace or refine portfolio data:

- `src/data/siteMetadata.ts`
- `src/data/portfolioData.ts`

## Customization Notes

- Main UI and routing live in `src/App.tsx`
- Design tokens and global styling live in `src/index.css`
- Chat widget behavior lives in `src/components/ChatWidget.tsx`
- SEO metadata is managed in `src/shared/Seo.tsx`

## Deployment

The app is configured to build with Vite and can be deployed to Vercel.
`vercel.json` points to the local `dist/` output.


## License

This project is licensed under the MIT License.
See [LICENSE](./LICENSE) for details.

## Acknowledgments

done with google antigravity

---
Last updated: April 2026

