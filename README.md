# munazil1.github.io

Personal portfolio of **Munazil V**, Machine Learning Engineer. Live at https://munazil1.github.io

Built with [Astro](https://astro.build) from the [Starfolio](https://github.com/webrating/starfolio) template (MIT).

## Edit the site

- **All profile content** (about, work, education, skills, projects, research, contact): `src/data/resume.tsx`
- **Case studies**: `src/content/blog/*.mdx` (one file per project)
- **CV download**: replace `public/resume.pdf`
- **Photo / social preview image**: `public/me.jpg`, `public/og_image.png`

Commit to `main` and GitHub Actions rebuilds and publishes the site in about a minute (see the Actions tab).

## Run locally (optional)

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # production build into dist/
```

Requires Node 22.12 or newer.
