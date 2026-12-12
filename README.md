# PortfolioV2

My portfolio as a frontend developer, graphic designer and motion designer. The home page has a small sky you can play with: drag or click the sun to switch between day and night.

![Home page: a blue sky with a sun, clouds and a hot-air balloon behind the words "Visuals with a pulse"](docs/preview.jpg)

## What's inside

- **Day and night themes.** The sun is the theme switch. It also works from the keyboard, and your choice is remembered.
- **Indonesian and English.** Every page can be read in both languages.
- **Project gallery.** Graphic design, motion, video and frontend work, with a detail view for each project.
- **Contact form.** It checks your input, then prepares the message in WhatsApp for you to send.

## Built with

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- [Embla Carousel](https://www.embla-carousel.com)

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |

## Project structure

```
app/          Pages: home, about, portfolio, contact
components/   Shared UI, including the draggable sun (SkySun.tsx)
hooks/        Theme and scroll-reveal hooks
lib/          Project data (projects.ts) and translations (i18n.tsx)
public/       Images and video
```

To add a project, add an entry to `PROJECTS` in `lib/projects.ts`.

## Author

Ahmad Dzaky, [@DzaKidz](https://github.com/DzaKidz)
