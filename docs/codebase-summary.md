# Codebase Summary

## Project Structure

```
chi-bo-management/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx            # Home page
├── components/
│   └── ui/                 # Shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── dropdown-menu.tsx
│       ├── form.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── sonner.tsx
│       └── table.tsx
├── lib/
│   └── utils.ts            # Utility functions & cn()
├── db/                     # Database schemas & migrations
├── public/                 # Static assets
├── docs/                   # Documentation
└── .next/                  # Build output

```

## Key Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies (React 19, Next.js 16, TailwindCSS 4) |
| `tsconfig.json` | TypeScript strict mode enabled |
| `eslint.config.mjs` | ESLint + Prettier integration |
| `.prettierrc` | Code formatting rules |
| `next.config.ts` | Next.js configuration |

## Core Dependencies

- **React 19.2.3** - UI framework
- **Next.js 16.1.1** - Full-stack framework
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Utility-first styling
- **React Hook Form 7.70** - Form state management
- **Zod 4.3.5** - Schema validation
- **TanStack React Query 5.90** - Data fetching & caching
- **shadcn/ui components** - Pre-built accessible components

## Entry Points

- **Dev Server:** `npm run dev` → localhost:3000
- **Production:** `npm run build && npm start`
- **Lint:** `npm run lint`

## Architecture Patterns

- **Server Components:** Next.js App Router default
- **Forms:** React Hook Form + Zod validation
- **Styling:** Tailwind utility classes + CVA for variants
- **Icons:** Lucide React for consistent iconography
- **Dialogs/Modals:** Radix UI primitives via shadcn

## Current Status

- Boilerplate setup complete
- UI component library initialized
- Ready for feature development
- No database schema implemented yet

## Next Steps

- Implement database models (db/ directory)
- Create page routes for modules
- Build feature-specific components
- Add API routes as needed
