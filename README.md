# Madhav Sharma — Portfolio

Portfolio site built with React, TypeScript, Vite, and Tailwind CSS. The pinned Helix Ribbon hero is in
`src/components/ui/helix-ribbon-hero.tsx`; its six project images are labeled placeholders until real project
screenshots are available.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Add shadcn/ui components

This Vite project uses the shadcn convention `src/components/ui`, mapped to `@/components/ui` in `components.json`
and the TypeScript/Vite aliases. Keeping generated primitives there gives the CLI a predictable destination and
keeps reusable UI separate from page-level components.

```sh
npx shadcn@latest add button
```
