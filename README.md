# My 3D Portfolio

An interactive 3D portfolio website built with **React**, **Three.js** and **Tailwind CSS**. Visitors can drag a floating 3D island, meet a fox on the contact page, browse my skills and Cisco certifications, and send me a message directly from the site.

<!-- Add a screenshot here after you take one:
![Preview](./public/screenshot.png)
-->

**Live demo:** _add your link here after deploying_
**Repository:** https://github.com/istiaofppt/My-3d-Portfolio

---

## Features

- **Interactive 3D home page**: a floating island you can rotate with the mouse, touch, or the arrow keys. The sky rotates together with it.
- **Animated 3D models**: a flying bird, an animated plane and a fox, loaded with `@react-three/drei`.
- **About page** with a skills grid and a vertical timeline of certifications.
- **Certificate viewer**: each certification has a **View Certificate** button that opens its PDF.
- **Contact form** powered by EmailJS, with success and error alerts and a 3D fox that reacts to the form.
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
| Tooling | ESLint |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/istiaofppt/My-3d-Portfolio.git

# 2. Go into the project folder
cd My-3d-Portfolio

# 3. Install the dependencies
npm install
```

### Environment variables

The contact form uses [EmailJS](https://www.emailjs.com/). Create a file named `.env.local` in the project root:

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

You can find these three values in your EmailJS dashboard. Never commit this file; it is already listed in `.gitignore`.

### Run the project

```bash
npm run dev
```

Then open the address shown in the terminal (usually `http://localhost:5173`).

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```
my-3d-portfolio/
├── public/
│   └── serPdf/            # certificate PDFs
├── src/
│   ├── assets/            # images, icons, 3D models, audio
│   ├── components/        # Navbar, Footer, CTA, Alert, HomeInfo, Loader...
│   ├── constants/         # skills, certifications, social links, projects
│   ├── hooks/             # custom hooks (for example useAlert)
│   ├── models/            # Island, Sky, Bird, Plane, Fox
│   ├── pages/             # Home, About, Projects, Contact
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Customize it

- **Skills, certifications, projects and social links:** edit `src/constants/index.js`.
- **Certificate PDFs:** put the files in `public/serPdf/` and point to them with `contentPdf: '/serPdf/File_Name.pdf'`.
- **3D models:** replace the `.glb` files in `src/assets/3d/` (keep the same file names, or update the imports).
- **Colors and fonts:** edit `tailwind.config.js`.

## Deployment

The project builds to static files, so it works on any static host.

1. Run `npm run build`.
2. Deploy the `dist` folder to **Netlify**, **Vercel** or **Cloudflare Pages**.
3. Add the three `VITE_APP_EMAILJS_*` variables in the host's environment settings if the host builds the project for you.
4. For single-page routing, add `public/_redirects` with this line so that pages like `/contact` work after a refresh:

```
/*    /index.html   200
```

## Credits

- Built following the 3D portfolio tutorial by JavaScript Mastery, then customized with my own content.
- 3D models and music: add the authors and licenses here.
- Certifications issued by [Cisco Networking Academy](https://www.netacad.com/).

## Author

**Idris Chtaibi**
GitHub: [@istiaofppt](https://github.com/istiaofppt)