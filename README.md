# Tcongs Infotech React + shadcn + Tailwind

This project is a React/TypeScript/Tailwind migration of the supplied static Tcongs Infotech page, with the Velaris WebGL component integrated into the hero.

## Stack
- Vite + React + TypeScript
- Tailwind CSS v4 via `@tailwindcss/vite`
- shadcn-compatible structure and `components.json`
- `lucide-react` for interface icons
- WebGL Velaris component at `src/components/ui/velaris.tsx`

## Run
```bash
npm install
npm run dev
```

## If starting from an existing non-React project
The supplied source was a static HTML document, not a React/shadcn codebase. It had no `package.json`, `src/`, React entry point, TypeScript config, or shadcn `components.json`. The migration therefore creates the standard Vite React TS structure.

For a fresh setup, the equivalent shadcn flow is:
```bash
npm create vite@latest tcongs-infotech -- --template react-ts
cd tcongs-infotech
npm install
npx shadcn@latest init
npm install lucide-react
```

For Tailwind in a current Vite setup, use Tailwind v4 with:
```bash
npm install tailwindcss @tailwindcss/vite
```

The important component path is `src/components/ui`. shadcn uses this as the conventional home for reusable UI primitives. Keeping Velaris there makes imports predictable and lets shadcn-generated components and aliases use `@/components/ui/...` consistently.

## Integration
`App.tsx` imports:
```tsx
import Velaris from "@/components/ui/velaris";
```

and uses it as the hero background, with the page content rendered above the WebGL canvas.
