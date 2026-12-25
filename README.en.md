<a href="https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=en">
  <img src="docs/capa.png" width="100%" alt="Jonatha Figueiredo · Full-stack developer · Open portfolio">
</a>

<p align="center">
  <a href="https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=en"><strong>Portfolio</strong></a> ·
  <a href="README.md">Português</a> ·
  <a href="https://www.linkedin.com/in/jonathafigueiredo/">LinkedIn</a> ·
  <a href="mailto:odevfigueiredo@gmail.com">Email</a>
</p>

I’m a full-stack developer based in Rio de Janeiro. I build mobile apps and home network services that keep working when the internet goes down.

## Selected projects

[**Survival Server**](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=en#survivalserver) · Maps, files and encyclopedias on a home network.<br>
[**WikiAI Offline**](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=en#wikiai) · On-device AI search with offline access to sources.<br>
[**FinTrack**](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=en#fintrack) · Income, expenses and savings goals across desktop and mobile.

[Explore all eight projects ↗](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=en#projects)

## About the site

I built the interface with React, Vite, Tailwind CSS and Framer Motion. Each of the 14 icons orbiting the [Three.js planet](src/planet.js) represents a technology I used in these projects.

<details>
<summary><strong>Run locally</strong></summary>

From the repository root, use Node.js 24 and npm to start the development server.

```sh
npm ci
npm run dev
```

To preview the production build, run `npm run build` followed by `npm run preview`.

</details>

<details>
<summary><strong>Test and deploy</strong></summary>

```sh
npm run build
npx playwright install chromium firefox webkit
npm test
```

The [Playwright suite](tests/site.spec.js) checks seven viewport widths, the orbit, language switching, filters, keyboard navigation and accessibility with axe-core. Form submissions are simulated.

Playwright starts a preview on port 4391. If a Vite preview is already running, stop it or set `TEST_URL` to its full URL, including the trailing slash. To test Chromium alone, run `npm test -- --project=chromium`.

Each push to `main` triggers [GitHub Actions](.github/workflows/deploy.yml) to build the site, run the Chromium suite and deploy `dist/` to GitHub Pages when the tests pass.

</details>

<details>
<summary><strong>Edit content and images</strong></summary>

- [Profile and education](src/data/copy.js) and [interface text](src/App.jsx) in Portuguese and English.
- [Catalog and contact details](src/data/catalog.js), [case studies and technologies](src/data/portfolio.js).
- [Original screenshots](public/project-screenshots/) in [CSS device frames](src/projects.css). Screenshots retain each app’s language.
- [Vector logo](public/odevfigueiredo.svg) and [supporting images](public/images/). The portrait is based on my profile photo. I created the illustrative scenes with ImageGen.

Browsers without WebGL 2 use a CSS orbit. The animation pauses offscreen and respects reduced motion preferences.

The contact form sends the visitor’s name, email and message to FormSubmit. Delivery requires activation of the recipient address.

</details>
