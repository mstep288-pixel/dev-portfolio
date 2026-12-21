# Dev Portfolio

Premium animated portfolio for Michael Akinbodewa (Dev): website development, graphic and carousel design, illustration and book design, social media management and video editing.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4
- Framer Motion, GSAP ScrollTrigger, Lenis smooth scroll
- MongoDB ready content layer with seed fallback

## Run locally

```bash
npm install
npm run dev
```

## MongoDB (optional, add later)

The site works fully without a database. When you are ready:

1. Create a MongoDB Atlas cluster and database user.
2. Copy `.env.example` to `.env.local` and set `MONGODB_URI` (and optionally `MONGODB_DB`).
3. On Vercel, add the same variables in Project Settings, Environment Variables.
4. Create a `projects` collection with documents shaped like `src/data/projects.ts`. `/api/projects` serves them automatically and reports `source: "mongodb"`. Until then it serves seed data and reports `source: "seed"`.
5. Contact form submissions are stored in the `messages` collection when MongoDB is configured. Without it, the form honestly offers WhatsApp and email buttons carrying the visitor's text.

## Deploy

Push to GitHub, import the repo in Vercel, framework preset Next.js. No build settings needed.

## Content updates

Edit `src/data/projects.ts` for seed projects, or publish through MongoDB once connected. Media lives in `public/works` and `public/images`.
