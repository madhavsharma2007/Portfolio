# Madhav Sharma | Developer Portfolio

A modern, dark-themed personal portfolio built with React, TypeScript, Vite and Tailwind CSS. It introduces who I am, what I'm learning, the projects I'm building, and how to reach me.

**Live site:** https://YOUR-PROJECT.vercel.app
**GitHub:** https://github.com/madhavsharma2007/portfolio

<!-- Add a screenshot: save it as images/preview.png and uncomment the line below -->
<!-- ![Portfolio preview](images/preview.png) -->

---

## About

I'm a B.Tech CSE student who learns by building, solving problems and sharing the journey. This portfolio shows my work, my growth and my progress in one page.

## Sections

| Section | What it shows |
| --- | --- |
| **Home** | Hero with name, photo and the pinned Helix Ribbon of project cards |
| **About** | A short intro about me and my approach to software |
| **Skills** | Core tech, developer toolkit and what I'm currently learning |
| **Practice** | LeetCode progress and daily problem-solving |
| **Projects** | Selected work and projects in progress |
| **Contact** | Email, GitHub, LinkedIn and LeetCode links |

The Helix Ribbon hero lives in `src/components/ui/helix-ribbon-hero.tsx`. Its six project images are labeled placeholders until real project screenshots are available.

## Tech Stack

- **React** with **TypeScript**
- **Vite** for fast development and builds
- **Tailwind CSS** for styling
- **shadcn/ui** conventions for reusable components
- **Vercel** for hosting

## Run locally

```sh
git clone https://github.com/madhavsharma2007/portfolio.git
cd portfolio
npm install
npm run dev
```

Open the local address shown in the terminal (usually `http://localhost:5173`).

Create a production build with:

```sh
npm run build
npm run preview
```

The production files are generated in the `dist` folder.

## Add shadcn/ui components

This Vite project uses the shadcn convention `src/components/ui`, mapped to `@/components/ui` in `components.json` and the TypeScript/Vite aliases. Keeping generated primitives there gives the CLI a predictable destination and keeps reusable UI separate from page-level components.

```sh
npx shadcn@latest add button
```

## Project Structure

```
portfolio/
├── public/
├── images/
├── src/
│   ├── components/
│   │   └── ui/            # shadcn/ui primitives and helix-ribbon-hero.tsx
│   ├── lib/               # Helper functions
│   ├── App.tsx            # Main page and sections
│   ├── main.tsx           # App entry point
│   └── index.css          # Global styles
├── components.json        # shadcn/ui config
├── index.html
├── package.json
└── vite.config.ts
```

## Deployment

Deployed on **Vercel**.

1. Push the code to GitHub.
2. Import the repository on [vercel.com](https://vercel.com).
3. Use these settings (Vercel detects them for Vite):
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Every push to `main` redeploys the site automatically.

## Roadmap

- [ ] Replace the placeholder ribbon images with real project screenshots
- [ ] Add real project cards with live demos and GitHub links
- [ ] Add a downloadable resume button
- [ ] Add a contact form
- [ ] Add a preview image and meta tags for link sharing
- [ ] Improve the mobile layout for the hero and ribbon

## Contact

- **Email:** madhavsharma28812@gmail.com
- **GitHub:** [madhavsharma2007](https://github.com/madhavsharma2007)
- **LinkedIn:** add your profile link here
- **LeetCode:** add your profile link here

---

Designed with curiosity. Built by Madhav Sharma.
