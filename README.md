# ENGL 111 Portfolio

Source for the ENGL 111 portfolio site, built with Vite and React.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production output is written to `dist/`.

## GitHub Pages

Pushes to `main` run `.github/workflows/deploy.yml`, build the site, and deploy
`dist/` through GitHub Pages. The site uses relative asset paths so it works
from the `/engl-111-portfolio/` project path.
