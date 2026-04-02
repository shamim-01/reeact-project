# Nexcent React Landing Page

A modern React landing page built with Vite, Tailwind CSS, Framer Motion, and
Lucide React. This project is a responsive marketing page designed for
showcasing services, features, blog highlights, client logos, and a newsletter
subscription section.

## Demo

Add your project demo URL or GitHub Pages link here after deployment.

## Features

- Fast React 19 + Vite development experience
- Tailwind CSS utility-first responsive design
- Smooth Framer Motion reveal and hover animations
- Lucide React icon set for clean UI symbols
- Modular component structure for easy customization
- Responsive layout for desktop, tablet, and mobile screens
- Newsletter subscription form and social links in footer

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- ESLint

## Project Structure

- `src/main.jsx` - React entry point and root rendering
- `src/App.jsx` - top-level application container
- `src/index.css` - global styles and Tailwind imports
- `src/components/` - reusable UI sections:
  - `Navbar.jsx` - navigation bar with menu links
  - `Hero.jsx` - hero banner with headline, description, and CTA
  - `Services.jsx` - service overview cards
  - `Features.jsx` - feature highlights and benefits
  - `BlogSection.jsx` - blog preview cards
  - `Clients.jsx` - trusted client logos or testimonials
  - `Stats.jsx` - business metrics and counters
  - `CTA.jsx` - final call-to-action section
  - `Footer.jsx` - contact links, social icons, and newsletter form

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd react-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

Visit `http://localhost:5173` to view the app locally.

## Available Scripts

- `npm run dev` - start the Vite development server
- `npm run build` - build the production app
- `npm run preview` - preview the production build locally
- `npm run lint` - check project files with ESLint

## Build and Deployment

Build the production bundle:

```bash
npm run build
```

Preview the built app:

```bash
npm run preview
```

The production-ready files will be generated in the `dist/` directory. Deploy
the contents of `dist/` to GitHub Pages, Netlify, Vercel, or any static hosting
provider.

## Component Customization

To customize the content or layout, edit the corresponding component file in
`src/components/`.

Examples:

- Update headings and buttons in `Hero.jsx`
- Change card data in `Services.jsx` and `BlogSection.jsx`
- Add or remove info blocks in `Features.jsx`
- Update footer links and email input in `Footer.jsx`

## Recommended Improvements

- Add a real contact form or newsletter backend integration
- Replace placeholder links with actual URLs
- Add images or illustrations to the hero section
- Add a dark mode theme using Tailwind classes
- Add tests for components and accessibility checks

## Dependencies

- `react`
- `react-dom`
- `vite`
- `@vitejs/plugin-react`
- `tailwindcss`
- `@tailwindcss/vite`
- `framer-motion`
- `lucide-react`

## Notes for GitHub

- Replace `<repository-url>` with your actual GitHub repo URL
- Add a screenshot or GIF in the README for better presentation
- Mention deployment URL after publishing the site
- Add contributors, license, or project status if desired

---

Use this README as your GitHub project description. Update the Demo section,
repository URL, and deployment links after publishing your site.
