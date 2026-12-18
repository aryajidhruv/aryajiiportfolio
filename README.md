# Dhruv Arya | Portfolio

A responsive, single-page developer portfolio showcasing my projects, skills, and experience as a **Full-Stack Software Developer**. Built with React and Tailwind CSS.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Featured Projects](#featured-projects)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customizing the Content](#customizing-the-content)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Contact](#contact)

---

## Overview

This portfolio presents who I am and what I have built: live projects, the technologies I work with, my internship experience, and my education (B.Sc. (Hons) Mathematics, University of Delhi). It is designed to be fast, accessible on any screen size, and easy to update.

## Features

- **Modern dark UI** with bold typography, glow effects, and a subtle grid background
- **Fully responsive**, from mobile to large desktop, with a collapsible mobile menu
- **Sticky navigation** that condenses on scroll
- **Scroll-reveal animations** (respects `prefers-reduced-motion`)
- **Project showcase** with live screenshots in browser-style frames and direct links to every live demo
- **Skills, Experience and Education sections** organised by category
- **Data-driven content**: all text lives in one file, separate from the layout

## Featured Projects

| # | Project | Description | Live |
|---|---------|-------------|------|
| 1 | **CallIQ** | AI-powered outbound calling platform with transcripts and sentiment analysis | [Visit](https://aibuisness-murex.vercel.app/) |
| 2 | **AR Fitness** | Gym and personal-training website with coaches, programs and member transformations | [Visit](https://ar-fitness-one.vercel.app/) |
| 3 | **Notify** | Describe what you are waiting for in one sentence and get an email when a watched page matches | [Visit](https://notify-chi-five.vercel.app/) |
| 4 | **Xuzu** | College website for campus information, resources and updates | [Visit](https://www.xuzu.in/) |
| 5 | **PasteApp** | Code snippet manager with a distraction-free UI | [Visit](https://pasteapp-tawny.vercel.app/) |

## Tech Stack

| Category | Technologies |
|----------|--------------|
| Languages | JavaScript, Python, C++ |
| Frontend | HTML, CSS, JavaScript, React.js, Tailwind CSS |
| Backend | Node.js, Express, REST APIs |
| Database | MongoDB |
| Tools & Version Control | Git, GitHub, Vercel, Docker, CI/CD |
| Core Competencies | UI/UX Development, System Design, Performance Optimization, Cross-Functional Collaboration |

**This site itself** is built with React 19, Vite 7 and Tailwind CSS 4, linted with ESLint.

## Project Structure

```
aryajiiportfolio/
├── public/                 # Static assets (tech icons, favicon)
├── src/
│   ├── assets/             # Project screenshots
│   ├── App.jsx             # Page sections (Header, Hero, About, Experience, Skills, Projects, Contact)
│   ├── data.jsx            # All portfolio content (projects, skills, experience, education)
│   ├── index.css           # Tailwind import and global styles
│   └── main.jsx            # Application entry point
├── index.html              # HTML template and SEO meta tags
├── vite.config.js          # Vite configuration
├── eslint.config.js        # ESLint configuration
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (bundled with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/aryajidhruv/aryajiiportfolio.git

# 2. Move into the project
cd aryajiiportfolio

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**.

## Customizing the Content

Everything shown on the page is defined in [`src/data.jsx`](src/data.jsx), so you can update the portfolio without touching the layout:

- `profile`: name, role, email and social links
- `projects`: add, remove or reorder projects (title, description, tags, link, screenshot)
- `skills`: skill categories and tools
- `experience`: roles, dates and bullet points
- `education`: degree, institute and year

To add a project screenshot, drop the image into `src/assets/` and import it at the top of `data.jsx`.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Deployment

The site is a static Vite build and deploys easily to [Vercel](https://vercel.com/):

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Use the defaults: framework **Vite**, build command `npm run build`, output directory `dist`.

## Contact

**Dhruv Arya**, Full-Stack Software Developer

- GitHub: [@aryajidhruv](https://github.com/aryajidhruv)
- LinkedIn: [dhruv-arya](https://linkedin.com/in/dhruv-arya-39a3762b1)
- Email: [aryajiidhruv@gmail.com](mailto:aryajiidhruv@gmail.com)

---

<p align="center">Designed and built by Dhruv Arya · © 2026</p>
