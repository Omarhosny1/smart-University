# Smart University

An academic management portal for **students**, **faculty (doctors)** and **administrators**, built with Next.js (App Router), React 19, Tailwind CSS 4 and TypeScript. It supports English and Arabic (RTL), plus light and dark themes.

> This is a front-end prototype: all data comes from `lib/mock-data.ts` and there is no backend yet.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. You are redirected to `/login`. Pick a role (Student, Faculty or Administrator); demo credentials are filled in for you (password `demo1234`).

## Scripts

| Command         | What it does                      |
| --------------- | --------------------------------- |
| `npm run dev`   | Start the dev server              |
| `npm run build` | Production build                  |
| `npm run start` | Serve the production build        |
| `npm run lint`  | Run ESLint                        |

## Portals

- **Student** (`/student`): results, GPA, weekly/exam/midterm schedules, library, lectures, videos, assignments, attendance, surveys, notifications, AI assistant.
- **Doctor** (`/doctor`): courses, lectures, sections, attendance with QR check-in, exam builder, exam results, previous exams, video assignments, notifications.
- **Admin** (`/admin`): analytics, users, students, doctors, courses, departments, schedules, assistants, settings.

## Project layout

```
app/
  (auth)/          login, forgot and reset password
  (portal)/        student/, doctor/, admin/ route groups
  layout.tsx       root layout, fonts, theme/locale boot script
  globals.css      design tokens (colors, fonts, shadows) and Tailwind
components/
  ui/              reusable primitives (button, card, table, dialog, charts…)
  layout/          shell, sidebar, topbar, command palette
  providers/       theme, locale and toast providers
  assistant/       AI assistant widget and page
lib/
  nav.ts           roles and per-role navigation
  i18n.ts          English and Arabic strings
  mock-data.ts     sample data used by every page
  session.ts       client-side demo session
```

## Notes

- Fonts (Plus Jakarta Sans, Newsreader, IBM Plex Sans Arabic) are self-hosted through `next/font`, exposed as CSS variables and wired up in `globals.css`.
- Theme and language are saved in `localStorage` (`su-theme`, `su-locale`) and applied before the first paint to avoid a flash of the wrong theme.
