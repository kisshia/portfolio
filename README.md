# Kisshia De Jesus — Portfolio

Personal portfolio of **Kisshia De Jesus**, a fourth-year BS Information Systems student specializing in
Business Analytics at the University of Santo Tomas, Manila.

<!-- Live site: add your Vercel link here once it's deployed -->

![Home page](docs/preview-home.webp)

## What's inside

- **Home** — a hero with my Memoji, an About statement that fills in as you read, a "data is…" belief
  that turns word by word, expertise, a 3D card carousel of my top 3 projects, experience,
  certifications and contact.
- **All work** (`/work`) — every project, filterable by Analytics, Web and Mobile.
- **Project pages** (`/work/<project>`) — overview, my role and team, what I did, screenshots and links.
- **Light and dark mode** — remembers your choice and follows your device's setting by default.
- Responsive from phones to wide screens, and calm for visitors who turn on "reduce motion".

| Selected work | Project page (dark mode) |
| --- | --- |
| ![3D project carousel](docs/preview-work.webp) | ![ICSSCentral project page](docs/preview-project.webp) |

## Projects featured

| Project | What it is | My role |
| --- | --- | --- |
| ServEase in Demand | Service marketplace: customer, provider and admin apps + a 7-page Data Studio dashboard | Data Analytics & Front-End Chapter Lead |
| USTH-MIS Decision Support System | Capstone: forecasts MIS service demand and flags areas needing attention | Capstone researcher |
| Lifestyle Roaster | E-wallet spending analyzer using TF-IDF | Front-End Lead, Python backend |
| ICSSCentral | Student council information platform | Front-End Lead |
| Jollibee Market Basket Analysis | FP-Growth association rules for combo and upsell ideas | Developer |
| CueReserve | Full-stack billiards table reservation system | Project Lead |
| Swift.co | E-commerce website for Ferrari-inspired merchandise | Project Lead |

## Built with

React · TypeScript · Vite · React Router · Lenis (smooth scrolling) · plain CSS with design tokens ·
Geist and Instrument Serif fonts · deployed on Vercel

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173). `npm run build` makes the production build.

## Editing the content

Almost everything lives in **`src/config.ts`**: profile, headline, about, expertise, experience,
certifications, projects and contact links. Set `featured: true` on the three projects you
want on the home page. Project screenshots go in `src/assets/projects/`.

```
src/
├─ config.ts            content
├─ pages/               Home, All work, Project
├─ components/sections/ one folder-level file per home-page section
├─ components/          header, cursor, covers and other shared pieces
├─ hooks/               scroll reveals and motion
└─ styles/              design tokens and base styles
```

## Contact

- Email: [kisshia.dejesus@gmail.com](mailto:kisshia.dejesus@gmail.com)
- LinkedIn: [in/kisshiadejesus](https://www.linkedin.com/in/kisshiadejesus)

## License

© 2026 Kisshia De Jesus. All rights reserved. Project screenshots show work by the teams credited on
each project page.
