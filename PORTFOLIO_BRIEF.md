# Static Portfolio Brief

## Goal

Create a reusable static portfolio website for software engineers.

The same codebase should work for different people by changing:

1. `public/data/portfolio.json`
2. images inside `public/images/`

No code changes should be required for normal content updates.

## Confirmed Technical Direction

- Deployment target: `GitHub Pages`
- Build tool: `Vite`
- Frontend approach: `vanilla JavaScript`
- Site type: `static portfolio website`
- Reuse model: same codebase, different JSON and image assets

## Proposed Structure

```text
portfolio/
  public/
    data/
      portfolio.json
    images/
      profile.jpg
      project-1.jpg
      company-logo-1.png
  src/
    ...site code later...
  README.md
```

## Content Source Rules

- All text content should come from `public/data/portfolio.json`
- All display images should come from `public/images/`
- Projects should be rendered from JSON
- Experience should be rendered from JSON
- Skills, links, education, and testimonials can also come from JSON

## Suggested Sections

1. Hero
2. About
3. Skills
4. Experience
5. Projects
6. Education or Certifications
7. Contact

## JSON Shape

Suggested top-level sections:

- `person`
- `socialLinks`
- `about`
- `skills`
- `experience`
- `projects`
- `education`
- `contact`
- `seo`

Each project should include fields like:

- `title`
- `summary`
- `techStack`
- `image`
- `liveUrl`
- `repoUrl`
- `highlights`

Each experience item should include fields like:

- `company`
- `role`
- `startDate`
- `endDate`
- `location`
- `logo`
- `highlights`

## Reusability Principle

To create the same portfolio for a colleague:

1. Replace `data/portfolio.json`
2. Replace or add images in `public/images/`
3. Deploy again

## Deployment Direction

Best-fit option for this project:

- GitHub Pages if you want a simple static site directly from a GitHub repository

Also possible:

- Netlify
- Vercel

## Recommendation For Build Phase

Use a static-friendly frontend setup so deployment stays simple and cheap.

Good candidates:

- Plain HTML/CSS/JavaScript
- Vite with vanilla JavaScript
- Astro

Current recommendation:

- `Vite + vanilla JavaScript`

Reason:

- easy to maintain
- fully static output
- simple JSON-driven rendering
- good developer experience
- easy GitHub Pages deployment

## Code Style Principle

When implementation starts, code should be:

- clean
- simple
- human understandable
- easy to modify later
- beginner-friendly to read

This means:

- small files where possible
- clear variable and function names
- minimal abstraction
- minimal magic
- avoid unnecessary libraries
- avoid overly clever patterns
- keep rendering logic straightforward
- keep JSON structure easy to read and edit

The goal is that another developer should be able to open the project and quickly understand:

1. where the data lives
2. how the UI reads the data
3. where images are stored
4. how to update content without changing code

## Design Direction

Portfolio should feel modern and polished, but still professional for a software engineer:

- strong hero section
- clean typography
- clear project cards
- timeline-based experience section
- responsive mobile layout
- subtle motion only where helpful

## Current Recommendation For Scope

For the first version, keep it:

- one-page
- static
- JSON-driven
- easy to deploy on GitHub Pages

Optional features can be added later if needed:

- dark mode
- separate project detail pages
- downloadable resume button
- animations beyond simple reveal effects
