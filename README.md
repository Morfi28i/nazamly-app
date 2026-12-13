<p align="center"><img src=".github/readme/banner.jpg" alt="Nazamly App — The first Next.js prototype of Nazamli: one page per part of life, a sidebar and light and dark themes." width="100%"></p>

<p align="center">
  <a href="https://morfi28i.github.io/nazamly-app"><img src="https://img.shields.io/badge/Live-morfi28i.github.io/nazamly--app-7c5cff?style=for-the-badge" alt="Live: morfi28i.github.io/nazamly-app"></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js: 16">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React: 19">
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind: 4">
  <a href="https://morfi28i.github.io/portfolio/"><img src="https://img.shields.io/badge/Designed_by-Morfi-111111?style=for-the-badge" alt="Designed by: Morfi"></a>
</p>

## Overview

The first prototype of **Nazamli**, built with Next.js. It sketches the idea of one place for every part of
life, with a page each for work, university, courses, reading, Quran and podcasts. The full product grew out of it:
see [Nazamli](https://nazamli.vercel.app).

## Features

- **A page per area of life**: work, university, courses, reading, Quran, podcasts.
- **Sidebar navigation** and a dashboard home with a Pomodoro timer and points.
- **Light and dark themes** with `next-themes`.
- **Static export** (`output: "export"`) deployed to GitHub Pages by a GitHub Actions workflow.

## Screenshots

<table>
  <tr><th>Desktop</th><th>Phone</th></tr>
  <tr>
    <td><img src=".github/readme/desktop.jpg" alt="Desktop view" width="620"></td>
    <td><img src=".github/readme/mobile.jpg" alt="Phone view" width="220"></td>
  </tr>
</table>

## Built with

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- GitHub Actions → GitHub Pages

## Run it locally

```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Project structure

```
app/                  one folder per page (courses, podcasts, quran, reading, university, work)
components/Sidebar.tsx
components/ThemeProvider.tsx
.github/workflows/    build and deploy to GitHub Pages
```

---

## About the developer

**Morfi** is a motion designer and video editor (3 years) and a web developer (1 year) from Egypt,
bringing an editor's sense of rhythm to the web: every Morfi site moves, with scroll reveals,
micro-interactions and a hero that feels alive.

[Portfolio](https://morfi28i.github.io/portfolio/) · [Instagram](https://instagram.com/morfi.28i) · [YouTube](https://youtube.com/@Morfi.28) · [GitHub](https://github.com/Morfi28i)

<p align="center"><sub>Designed &amp; developed by <a href="https://morfi28i.github.io/portfolio/">Morfi</a></sub></p>
