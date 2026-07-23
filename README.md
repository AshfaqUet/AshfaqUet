# Reusable Software Engineer Portfolio

This is a static portfolio website built with:

- `Vite`
- `vanilla JavaScript`
- one JSON file for content
- one images folder for all website images

The main goal is reusability. To create the same portfolio for another engineer, update the JSON file and replace the images.

## Where To Edit Content

### 1. Portfolio data

Edit:

- `public/data/portfolio.json`

This file controls:

- name
- role
- summary
- social links
- skills
- experience
- projects
- education
- contact details

### 2. Images

Add images here:

- `public/images/`

Then reference the file names inside:

- `public/data/portfolio.json`

Examples:

- `"profileImage": "profile.jpg"`
- `"image": "project-dashboard.jpg"`

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── data/
│   │   └── portfolio.json
│   └── images/
├── src/
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## GitHub Pages Deployment

This project includes a GitHub Actions workflow at:

- `.github/workflows/deploy.yml`

It will deploy automatically when you push to the `main` branch.

### Important steps on GitHub

1. Push this project to a GitHub repository.
2. Open the repository on GitHub.
3. Go to `Settings > Pages`.
4. Under `Build and deployment`, choose `GitHub Actions`.
5. Push to the `main` branch to trigger deployment.

## Code Style Goal

This project is intentionally written to stay:

- clean
- simple
- easy to read
- easy to modify

The code avoids unnecessary abstractions so that content editors and developers can quickly understand how the portfolio works.
