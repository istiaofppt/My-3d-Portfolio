# My 3D Portfolio

An interactive 3D portfolio website built with **React**, **Three.js** and **Tailwind CSS**. Visitors can drag a floating 3D island, meet a fox on the contact page, browse my skills and Cisco certifications, and send me a message directly from the site.

**Live demo:** https://istiaofppt.github.io/My-3d-Portfolio/
**Repository:** https://github.com/istiaofppt/My-3d-Portfolio

<!-- Add a screenshot after you take one:
![Preview](./public/screenshot.png)
-->

---

## Features

- **Interactive 3D home page**: a floating island you can rotate with the mouse, touch or arrow keys. The sky rotates together with it.
- **Animated 3D models**: a flying bird, an animated plane and a fox, loaded with `@react-three/drei`.
- **About page** with a skills grid and a vertical timeline of 13 Cisco Networking Academy certifications, each with its exact date.
- **Certificate viewer**: every certification has a **View Certificate** button that opens its PDF.
- **Projects page** and **Contact page** with a form powered by EmailJS, success and error alerts, and a 3D fox.
- **Background music** toggle.
- **Responsive design** for phones, tablets and desktops.

## Tech stack

| Area | Tools |
|---|---|
| Framework | React 19, Vite |
| 3D | Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-spring/three` |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Routing | React Router DOM 7 |
| Email | EmailJS (`@emailjs/browser`) |
| UI extras | `react-vertical-timeline-component` |
| Deployment | GitHub Pages with GitHub Actions |

---

## Run it locally

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- npm (comes with Node.js)

### Installation

```bash
git clone https://github.com/istiaofppt/My-3d-Portfolio.git
cd My-3d-Portfolio
npm install
```

### Environment variables

The contact form uses [EmailJS](https://www.emailjs.com/). Create a file named `.env.local` in the project root:

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

Find these three values in your EmailJS dashboard. This file is ignored by Git (`*.local` is in `.gitignore`), so your keys are never uploaded.

### Start the dev server

```bash
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173/My-3d-Portfolio/`).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Checks the code with ESLint |

---

## Deploy to GitHub Pages (step by step)

GitHub Pages cannot run source files like `main.jsx`. A GitHub Action builds the project with `npm run build` and publishes the `dist` folder every time you push to `main`.

### 1. Set the base path in `vite.config.js`

The site lives at `/My-3d-Portfolio/`, so Vite must know that. The value must match your repository name exactly, including capital letters.

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/My-3d-Portfolio/',
  plugins: [react()],
  assetsInclude: ['**/*.glb'],
})
```

### 2. Give the router the same base path

In `src/App.jsx`:

```jsx
<Router basename={import.meta.env.BASE_URL}>
```

### 3. Use the base path for the favicon

In `index.html`, point to the icon in the `public` folder:

```html
<link rel="icon" type="image/svg+xml" href="%BASE_URL%favicon.svg" />
```

### 4. Add the workflow file

Create this exact path in the project root, next to `package.json`:

```
.github/workflows/deploy.yml
```

The folder must be named `.github` (with the dot) and `workflows` (with an **s**). GitHub reads workflows from nowhere else. Paste this content:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
        env:
          VITE_APP_EMAILJS_SERVICE_ID: ${{ secrets.VITE_APP_EMAILJS_SERVICE_ID }}
          VITE_APP_EMAILJS_TEMPLATE_ID: ${{ secrets.VITE_APP_EMAILJS_TEMPLATE_ID }}
          VITE_APP_EMAILJS_PUBLIC_KEY: ${{ secrets.VITE_APP_EMAILJS_PUBLIC_KEY }}
      - run: cp dist/index.html dist/404.html
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

What it does:

- **Trigger:** runs on every push to `main`, and you can also start it by hand from the Actions tab.
- **Build job:** installs Node, runs `npm ci` and `npm run build`, and passes your EmailJS keys to the build.
- **`cp dist/index.html dist/404.html`:** makes pages like `/contact` still load after a refresh.
- **Deploy job:** publishes the `dist` folder to GitHub Pages.

### 5. Add your EmailJS keys as secrets

Your `.env.local` file is not uploaded, so GitHub needs the keys separately:

1. Open the repository on github.com.
2. Go to **Settings → Secrets and variables → Actions → New repository secret**.
3. Add these three, with your real values:

| Name | Value |
|---|---|
| `VITE_APP_EMAILJS_SERVICE_ID` | your EmailJS service ID |
| `VITE_APP_EMAILJS_TEMPLATE_ID` | your EmailJS template ID |
| `VITE_APP_EMAILJS_PUBLIC_KEY` | your EmailJS public key |

### 6. Turn on GitHub Pages with Actions

Go to **Settings → Pages**, and under **Build and deployment → Source** choose **GitHub Actions**.

### 7. Push your code

```bash
git add .
git commit -m "Deploy to GitHub Pages"
git push
```

### 8. Watch the build

Open the **Actions** tab. A run called "Deploy to GitHub Pages" starts with a yellow dot. After one to three minutes it turns green.

### 9. Open your site

```
https://istiaofppt.github.io/My-3d-Portfolio/
```

To update the site later, just run `git add .`, `git commit` and `git push` again.

### Troubleshooting

| Problem | Cause and fix |
|---|---|
| Browser error `GET .../src/main.jsx 404` | Pages is serving the source files. Set **Source** to **GitHub Actions** (step 6). |
| Nothing runs in the Actions tab | The workflow is not at `.github/workflows/deploy.yml`, or your branch is not called `main`. |
| Build fails with "Could not resolve" or "failed to load" an import | File names are case sensitive on GitHub's Linux computer. `Island.glb` and `island.glb` are different files there. Match the exact capital letters in every import. |
| White page and 404 for `.js`, `.glb` or `.mp3` files | `base` in `vite.config.js` does not match the repository name. |
| `/contact` gives 404 after a refresh | The `cp dist/index.html dist/404.html` line is missing from the workflow. |
| "The public key is required" | The three EmailJS secrets are missing or misspelled (step 5). |
| Push is rejected for a large file | GitHub blocks files over 100 MB. Resize big images, and keep media small. |

---

## Project structure

```
My-3d-Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml        # builds and publishes the site
├── public/                   # favicon and other static files
├── src/
│   ├── assets/
│   │   ├── 3d/               # island, sky, bird, plane and fox models (.glb)
│   │   ├── icons/            # SVG and PNG icons
│   │   ├── images/           # logo and Cisco icon
│   │   ├── sertiPdf/         # certificate PDFs
│   │   └── sakura.mp3        # background music
│   ├── components/           # Navbar, Footer, CTA, Alert, HomeInfo, Loader
│   ├── constants/            # skills, certifications, social links, projects
│   ├── hooks/                # useAlert
│   ├── Models/               # Island, Sky, Bird, Plane, Fox
│   ├── pages/                # Home, About, Projects, Contact
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Customize it

- **Skills, certifications, projects and social links:** edit `src/constants/index.js`.
- **Certificate PDFs:** put them in `src/assets/sertiPdf/`. The helper at the top of `src/constants/index.js` finds each file by its certificate name, so the long number at the end of the file name does not matter.
- **3D models:** replace the `.glb` files in `src/assets/3d/`, keeping the same file names.
- **Colors and fonts:** edit `tailwind.config.js`.

## Credits

- Built following the 3D portfolio tutorial by JavaScript Mastery, then customized with my own content.
- 3D models and music: add the authors and licenses here.
- Certifications issued by [Cisco Networking Academy](https://www.netacad.com/).

## Author

**Idris Chtaibi**
GitHub: [@istiaofppt](https://github.com/istiaofppt)

## Live Link 

The site is live at : https://istiaofppt.github.io/My-3d-Portfolio/  Enjoy it 