# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` — production build; also runs type checking and prerendering, so it catches Cache Components errors
- `npm run start` — serve the production build (run `build` first)
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`)
- `npm run typecheck` — `tsc --noEmit`
- There is no test runner. Do not look for `npm run test`; verify with `typecheck`, `lint`, and `build`.

## Next.js 16 rules for this repo

- Read `node_modules/next/dist/docs/` before writing Next.js code (see `AGENTS.md`). Conventions differ from older Next.js: `middleware` is now `proxy.ts`, and `LayoutProps`/`PageProps` are generated types that are missing until a build runs.
- `next.config.ts` enables `cacheComponents: true`. Consequences:
  - Reading the current time or request data during render breaks prerendering. Call `await connection()` from `next/server` before such reads (see `lib/data/items.ts`, `lib/data/settings.ts`).
  - Pages that read data are "Partial Prerender" (`◐`) routes in the build output, not static ones.
- Layouts take `children: ReactNode` explicitly.

## Architecture

**Routing.** Two route groups under `app/`, both with their own `layout.tsx`:
- `app/(marketing)/` — landing page at `/` with the site header and footer.
- `app/(dashboard)/dashboard/` — `/dashboard` and `/dashboard/settings` inside the sidebar layout. The root `app/layout.tsx` wraps everything in `ThemeProvider` and the Sonner `Toaster`.

**Dashboard navigation.** `components/layout/nav-config.ts` holds the menu array. `SidebarNav` renders it and is shared by the desktop sidebar (`DashboardSidebar`) and the mobile `Sheet` in `DashboardHeader`. Adding a menu item means adding an entry there plus a matching route.

**Data layer.** `lib/data/*` is the only place that talks to Supabase for reads and writes.
- Each loader checks `isSupabaseConfigured` (from `lib/env.ts`) and falls back to `lib/data/sample.ts` when the env vars are missing. `getItems` also falls back on query errors; `getSettings` throws on errors.
- The `items` and `app_settings` tables are defined in `supabase/migrations/`. These are not applied automatically; they must be run in the Supabase SQL editor. The RLS policies are open to `anon` on purpose, as a starter; they are not production policies.
- Loaders import `server-only`. Do not import them into client components.

**Supabase clients.** `lib/supabase/client.ts` (browser, `createBrowserClient`) and `lib/supabase/server.ts` (async, `createServerClient` using `next/headers` cookies). The server client swallows `setAll` errors because Server Components cannot set cookies. There is no `proxy.ts` yet, so session refresh is not wired up; auth is intentionally out of scope.

**Forms and mutations.** The pattern is: Zod schema in `lib/validations/` → `react-hook-form` with `zodResolver` in a client component (`components/dashboard/settings-form.tsx`) → Server Action in the route folder (`app/(dashboard)/dashboard/settings/actions.ts`) that re-validates with the same schema, writes via `lib/data/`, and calls `revalidatePath`. Results come back as the `ActionResult` type and are shown with `toast`.

**Environment.** `lib/env.ts` validates `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` with Zod. Read `NEXT_PUBLIC_*` variables through the literal `process.env.X` form in that file, or they will not be inlined.

**Logging.** Use `createLogger(module)` from `lib/logger.ts` (pino) on the server. Do not use `console.log`.

**UI.**
- shadcn/ui is configured in `components.json` with style `base-nova`, built on `@base-ui/react`. Components use the `render` prop for composition, not `asChild`. Example: `<Button render={<Link href="..." />}>`.
- Generated components import `cn` from `@/lib/utils`. Do not import from the `cn` package, which was removed.
- Add components with `npx shadcn@latest add <name>`. The `form` component is not available in this registry; forms use `Field`, `FieldError`, and `Controller` from `components/ui/field.tsx`.
- Theme colors are CSS variables in `app/globals.css` (Tailwind 4, no `tailwind.config`). Dark mode is class-based via next-themes.
- `ThemeToggle` must not read `resolvedTheme` for rendering without the `useSyncExternalStore` mount guard, or hydration mismatches appear.
