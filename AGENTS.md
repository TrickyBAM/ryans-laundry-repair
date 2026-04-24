<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Ryan's Laundry Repair Agent Notes

## Project
Ryan's Laundry Repair is a conversion-focused marketing site for a Bay Area family laundry repair business. It includes residential, commercial, managed-laundry, about, contact, SEO metadata, LocalBusiness JSON-LD, pricing, owner bios, review content, and service-area positioning.

## Stack
- Next.js 16.2.4 App Router, React 19, TypeScript, Tailwind CSS 4, and npm.
- Vercel deployment.
- Static content lives mostly in `src/lib/content.ts`; pages live in `src/app`.

## Gotchas And Quirks
- Keep the Next.js warning above. This repo is already on Next 16 and may not match older App Router assumptions.
- `next.config.ts` redirects `/leasing` to `/managed-laundry`; do not recreate a competing leasing page without checking the redirect.
- `TODO.md` contains product notes and owner questions. Treat pricing, insurance, leasing terms, warranty, and brand coverage as business facts that may require Brian or owner confirmation.
- Forms currently use `mailto` instead of a backend; `TODO.md` notes Resend/Vercel Functions as a future upgrade.
- `CLAUDE.md` points here, so keep this file useful for both Codex and Claude-style agents.

## How Brian Works
- Brian describes what he wants in plain English. Do the actual implementation, testing, and GitHub work for him.
- Do not hand Brian snippets to paste or ask him to read code. Make the change, verify it, and summarize in plain English.
- Read the README, recent commits, `AGENTS.md`, and `CLAUDE.md` before assuming project context.
- Ask only for real product direction, source-of-truth choices, or destructive/live-production actions. For normal branch work, proceed.
- Prefer the existing stack and npm. Do not add new frameworks or major libraries without a clear reason.
