# www.symphainy.io

Public website for SymphAIny — built as a CIE proof point (`symphainy.cie.website_v1`).

## Stack

- Next.js 15 (App Router, static export)
- Tailwind CSS 4
- TypeScript 5.8
- Deploy target: Vercel

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Vercel

```bash
# First-time: link to project
npx vercel link

# Deploy (preview)
npx vercel

# Deploy to production (www.symphainy.io)
npx vercel --prod
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — category narrative, proof strip, constitutional path |
| `/platform` | Architecture deep-dive, capability model, CIE proof point |

## Architecture

This site is defined as a composed capability in the backend:

```
symphainy.cie.website_v1
├── cie.knowledge.acquire  (pull platform corpus)
├── cie.content.compose    (transform to page structure)
├── cie.site.generate      (produce Next.js artifacts)
└── cie.site.deploy        (push to Vercel) [requires_review]
```

The fact that the platform defines its own website as a governed capability DAG
is the Phase 3 proof point: the architecture is recursive enough to build itself.
