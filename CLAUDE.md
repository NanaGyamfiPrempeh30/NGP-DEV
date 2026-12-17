# CLAUDE.md

Portfolio site for Yaw Nana Gyamfi Prempeh (NGP-Dev), DevSecOps engineer, Accra.
Spec: `PRD.md`. Numbers policy: `METRICS.md`. Read both before any task. If this file and the PRD disagree, the PRD wins; tell me.

## How to work with me
- I'm dyslexic. Keep chat replies short. Bullets, not walls of text. Say what you did and what's next.
- Be blunt. If my idea is weak, say why and give a better one.
- Ask before: adding a dependency, adding a paid service, changing the content schema, or publishing anything about a client.
- British English in all site copy.

## Stack
- Next.js 16 (App Router), TypeScript `strict`, Tailwind CSS, MDX, Zod.
- Hosting: Vercel Hobby. CI: GitHub Actions. Package manager: pnpm.
- Before installing, check current versions (`npm view next version`). Use the latest patched 16.x.
- Free tier only. Nothing that needs a credit card.
- Approved dependencies beyond the stack above: `sharp` 0.35.5 (dev only), for the image script only (`pnpm design:images`).

## Commands
```bash
pnpm dev           # local server
pnpm lint          # eslint
pnpm typecheck     # tsc --noEmit
pnpm test          # vitest
pnpm validate      # zod-check everything in /content
pnpm build         # production build (runs validate first)
```
Run `lint`, `typecheck`, `validate` and `build` before you say a task is done.

## Structure
```
app/                 routes (see PRD §6)
components/          UI, one component per file
content/             experience.ts, projects/*.mdx, articles.ts, mentoring.ts, schema.ts
lib/                 medium.ts (RSS), github.ts (stars), seo.ts
public/cv/           YNGP_CV_public.pdf (no address/phone/referees)
.github/workflows/   ci.yml
.claude/skills/      portfolio-content/SKILL.md
```

## Hard rules
1. **No invented facts.** Never write a date, number, title, client name or outcome that isn't in `/content` or given by me in chat. If something is missing, leave a `TODO(owner):` and tell me.
2. **Every number needs proof** (rules in `METRICS.md`). A claim containing a digit needs `evidence` or `internal: true`. The schema enforces this. Don't weaken the schema to pass a build.
3. **`verified: false` never ships.** Production build hides it.
4. **Clients stay anonymous by default** (`canNameClient: false`).
5. **No personal data in the repo:** no address, phone, referee emails, API keys. Only email shown: yawnanagyamfiprempeh@proton.me. gitleaks runs in CI.
6. **Copy style:** run every piece of site copy through the `ngp-humanizer` skill. No buzzwords ("results-driven", "leverage", "seamless", "cutting-edge"). Short sentences. Active voice. Plain words.
7. **Design:** load the UI/UX plugin and the `frontend-design` skill before building any page. Check `/plugin` for the exact name.
8. **Accessibility is not optional:** WCAG 2.2 AA, 18px body text min, line height 1.6, max 70ch, no justified text. Test keyboard nav on every page.
9. **Performance budget:** Lighthouse Performance, Accessibility, Best Practices and SEO all >= 95, LCP <= 2.5 s, CLS <= 0.1, measured on PageSpeed Insights (mobile) of the public production URL. PRD §2 and §8 use the same targets. Local Lighthouse is indicative only, and local runs are compared only when their benchmarkIndex is within 10% of each other. Site-owned JS <= 25 KB gzipped. Report TBT for information only; it is not a gate. React and the Next.js runtime are excluded from the JS figure, because they ship about 112 KB on their own. Server components by default; `"use client"` only when needed. Images through `next/image`.
10. **Third-party embeds:** none in v1. If one is added later, use a click-to-load facade.
11. **Bank and third parties stay out of git.** Nothing bank-related (case-study text, notes, checklist lines) and no third-party identifier (names, GitHub handles, repo links, IPs, hostnames, domains, Tailscale details, phone numbers) goes into any pushed commit, the PRD or a checklist until I tick it. Drafts live in `private/`, which is gitignored. A local pre-push hook checks a gitignored denylist; never bypass it with `--no-verify`.

## Owner reminders (do not skip)
- **Bank page is published.** Its text must stay identical to the ticked checklist (PR #25 comment 6325686300). Any change needs a new checklist and ticks.
- **Headshot.** I own the picture and no third party has any claim to it. Don't ask about permission again.
- **Google Search Console file.** `public/googlec9589d4fbea855f7.html` proves site ownership to Google. Keep it forever, byte for byte. Never rename, move or delete it.

## Data sources
- Medium RSS: `https://medium.com/feed/@yawgyamfiprempeh27`, revalidate 86400. Merge with `content/articles.ts`. Never fail the build on fetch error.
- GitHub: `https://api.github.com/repos/NanaGyamfiPrempeh30/{repo}`, cached 24 h. Optional `GITHUB_TOKEN` env var.

## Git
- Conventional commits (`feat:`, `fix:`, `content:`, `chore:`).
- One feature per branch. PR to `main`. CI must be green.
- `main` deploys to Vercel as a preview, behind Vercel Authentication. It is not the live site.
- `production` is Vercel's Production Branch. It changes only through a PR from `main` to `production`, at M6. Never push or merge to `production` otherwise.

## Adding or editing content
Use the `portfolio-content` skill in `.claude/skills/`. It has the fact-check steps.
