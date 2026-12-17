# Anwesha Baidya · Portfolio

A Next.js App Router site with TypeScript, Tailwind CSS, Geist Sans, WindSong and Lucide React. The homepage and printable résumé share the project, skills and achievement data in `app/data.ts`.

## Local development

Use Node.js 22 and npm from the repository root.

```sh
npm ci
npm run dev
```

Open [the portfolio](http://localhost:3000) or [the printable résumé](http://localhost:3000/resume). The search field filters sections, including by project name. Use the arrow keys and Enter to navigate or Escape to clear. The project gallery supports swiping, arrow keys and direct selection. Expand an achievement to read its details.

## Verification and production

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Use a Next.js host with the project root as the build directory. The previous Jekyll project is preserved in `legacy/` and is excluded from the frontend and CSS scan. The development screenshots and local inspection scripts in `.preview/` are ignored by Git.

## Credits

The layout and interactions take inspiration from [Arshdeep Singh’s portfolio](https://arshdeepsingh.me/). Anwesha supplied the About Me illustration. The site uses original inline SVG illustrations and project wordmarks. Both typefaces are served locally.
