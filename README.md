# KR Customs website

Built with [Astro](https://astro.build) and Tailwind CSS. Every page is generated as plain HTML at build time.

## Run it locally

```sh
npm install      # first time only
npm run dev      # preview at http://localhost:4321 (the address is printed in the terminal)
npm run build    # writes the finished site to dist/
```

## Where things live

| What | Where |
|---|---|
| Pages | `src/pages/` (one file per page; `projects/[slug].astro` is the template for every project page) |
| Header, footer, hero, project cards | `src/components/` |
| Page head, title and description tags | `src/layouts/BaseLayout.astro` |
| Colors, fonts and the reusable `krc-*` styles | `src/styles/global.css` |
| Site photos (heroes, awards, services, logo) | `src/assets/site/` |
| Projects | `src/content/projects/<project-name>/` |

## Add a project

1. Create a folder in `src/content/projects/`. Its name becomes the address, e.g. `1955-ford-thunderbird` → `/projects/1955-ford-thunderbird/`.
2. Put the photos in it. They appear in the gallery in file-name order (`-01`, `-02`, …).
3. Add the heading image as `hero.jpg` (it is not repeated in the gallery), or point `hero:` at one of the photos.
4. Add an `index.md`:

   ```md
   ---
   title: "1955 Ford Thunderbird"
   order: 9          # position in the project grid
   hero: ./hero.jpg
   ---

   Optional story about the build. If present, it's shown above the photos.
   ```

## Deploy

Netlify settings are in `netlify.toml` (build command `npm run build`, publish folder `dist`). To deploy by hand, run `npm run build` and drag the `dist` folder onto the site's Deploys page.
