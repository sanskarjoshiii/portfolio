# Sanskar Joshi — Portfolio

Personal portfolio of Sanskar Joshi — Full Stack Developer, designer and sketch artist.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS v4** with a two-anchor token system (`--base` / `--base-foreground`)
- **Motion** (framer-motion) for interaction and layout animation
- **Lenis** for smooth scrolling on pointer-fine devices
- **Nodemailer** for the contact form relay

## Structure

```
app/                  routes: / , /projects , /contact , /api/*
components/layout/    container, rails, rules, nav, footer — the design system
components/home/      one file per home-page section
components/projects/  project card, grid and searchable list
components/ui/        shadcn primitives actually in use
lib/content/          all site content as typed data (single source of truth)
hooks/                interaction feedback (sound + haptics)
```

Content lives in `lib/content/`. Editing a project, role or link there updates
every place it appears — the home page, `/projects`, the command menu and the
JSON-LD structured data.

## Design system

The whole theme derives from two colour anchors, so light and dark stay in step
without per-colour edits. The palette comes from the avatar: cream paper (light),
warm ink (dark) and crown gold as the single accent (`--gold`). Layout is one 715px column marked by full-height
dashed rails, with sections separated by full-width dashed lines (`HatchRule`)
and rows by column-width ones (`.screen-line-top` / `.screen-line-bottom`).
They all share the `--line` colour.

## Local development

```bash
npm install
npm run dev
```

Environment variables (see `.env.local`):

| Variable | Purpose |
| --- | --- |
| `SMTP_PASS` | **Required for the contact form.** Google app password for the profile's Gmail account |
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_FROM` | Optional: send through a different mail account |
| `CONTACT_TO` | Where contact messages are delivered (defaults to the profile email) |
| `GITHUB_TOKEN` | Optional: official GitHub API (`read:user` scope) instead of the public profile |
| `GITHUB_USERNAME` `LEETCODE_USERNAME` | Override the accounts shown (both default to `profile.handle`) |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL; falls back to Vercel's production URL, then localhost |

The Activity section shows public GitHub and LeetCode data and needs no setup.
A feed that is unavailable is hidden, and the section goes if both are.

## Keyboard

| Key | Action |
| --- | --- |
| `⌘K` / `Ctrl+K` | Command menu |
| `D` | Toggle theme |

Interface sound is off by default and can be enabled from the command menu.
All motion respects `prefers-reduced-motion`.
