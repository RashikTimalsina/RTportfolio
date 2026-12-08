# RTportfolio


![Portfolio preview](public/og-image.png)

I'm a full stack Java developer based in Kathmandu. Most of my work is on the backend with Java, Spring Boot and PostgreSQL, and I use React for the frontend. This site is where I keep my projects, skills and resume in one place.

Live at [rashiktimalsina.com.np](https://rashiktimalsina.com.np)

## What's on the site

A single page with an introduction, my tech stack, featured projects with links to their code, a resume you can preview or download, and a contact form. It supports light and dark mode and works on any screen size.

## Built with

React, TypeScript, Vite and Tailwind CSS, with a few shadcn/ui components and Framer Motion for small animations. The contact form sends messages through Formspree, so there's no backend to run. The site is hosted on Vercel and deploys automatically on every push to `main`.

## Running locally

```bash
git clone https://github.com/RashikTimalsina/RTportfolio.git
cd RTportfolio
npm install
npm run dev
```

The dev server runs at http://localhost:8080. Other useful commands:

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # ESLint
npm test          # Vitest
```

## Project layout

```
public/            resume, favicons and the preview image
src/components/    one component per section
src/pages/         main page and 404 page
src/index.css      colors, fonts and global styles
```

## Contact

Feel free to reach out through the form on the site or on [LinkedIn](https://www.linkedin.com/in/rashik-timalsina-2757482a5/).
