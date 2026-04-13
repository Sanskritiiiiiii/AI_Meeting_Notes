# AI Meeting Notes Assistant

A polished AI productivity platform built with Next.js App Router, Tailwind CSS, Prisma, and OpenAI-compatible AI.

## What it does

This repository converts raw meeting transcripts into:

- **High-quality summaries** that capture decisions, next steps, and meeting outcomes.
- **Keyword insights** for fast context filtering.
- **Action items** with assigned owners and deadline tracking.
- **Structured persistence** in PostgreSQL via Prisma.

## Why it matters

This app removes manual note-taking and follow-up friction by turning noisy meeting transcripts into business-ready deliverables. It is designed for product teams, engineering leads, and managers who need clarity fast.

## Skills demonstrated

- **AI/NLP:** transcript cleanup, summarization, keyword extraction, and action item detection.
- **Web development:** Next.js App Router, TypeScript, Tailwind CSS, and responsive UI design.
- **Data engineering:** Prisma schema design and PostgreSQL integration.
- **Automation:** server route handling, API orchestration, and deployment pipeline.

## Superpowers included

- Converts chaos into clarity with production-grade parsing.
- Infers task ownership and deadlines from unstructured conversation.
- Builds an end-to-end workflow from transcript input to dashboard output.
- Enables real-world productivity scenarios like follow-up tracking and decision review.

## Deployment commands

Initialize the project, install dependencies, and generate the Prisma client:

```bash
git init
npm install
npx prisma generate
```

If you need to initialize or update the database schema and populate sample data:

```bash
npx prisma db push
npm run prisma:seed
```

## Vercel environment variables

Add these keys to your Vercel project:

- `OPENAI_API_KEY`
- `DATABASE_URL`

## GitHub & Vercel deployment

Set these GitHub repository secrets:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

The included workflow runs on push to `main` and executes:

- `npm ci`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `vercel deploy`

## Final check list

Before you verify the app live, ensure:

- Transcript input is accepted in the dashboard
- AI Summary generation is returned and stored
- `Summary` and `ActionItem` data are persisted in PostgreSQL
- The dashboard renders meeting results successfully

## Project structure

- `app/` — UI pages and API route
- `components/` — dashboard components
- `lib/` — AI and Prisma client logic
- `prisma/` — schema and seed data
- `.github/workflows/deploy.yml` — CI/CD workflow
- `vercel.json` — Vercel configuration

## Next enhancements

If you want, I can next add:

- a production-ready Dashboard preview card,
- a database seed command in `package.json`,
- optional real-time transcript upload support.
