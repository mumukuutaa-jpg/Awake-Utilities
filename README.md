# Awake Utilities — Website

A minimalist website for the **Awake Utilities** Discord bot. It includes the command directory, terms and privacy information, the Discord support channel, a source-code ZIP download, and two real `.png` illustrations.

## Bot reference

- Bot name: **Awake Utilities**
- Prefix: **`.`**
- See all commands in Discord: **`/help`** or **`.help`**
- Discord support channel: **https://discord.gg/XjUjVUYeP**

## Design rules used

- No CSS gradients.
- No purple or violet.
- One 8px-based spacing scale (`8 / 16 / 24 / 32 / 48 / 64 / 96px`) and equal grid gaps throughout.
- Solid warm-neutral, charcoal and coral colors only.
- Smooth, restrained 3D motion: pointer-tilt hero card, layered floating chips, subtle card lifts and a tilted source cube.
- `prefers-reduced-motion` is respected.
- All image assets are true PNG files (no `.webp`).

## Files

```text
index.html                         Page title, metadata, PNG favicon
package.json                       Dependencies and scripts
package-lock.json                  Locked dependency versions
tsconfig.json                      TypeScript configuration
vite.config.ts                     Vite, React, Tailwind and single-file config
src/main.tsx                       React entry point
src/App.tsx                        Full website implementation
src/index.css                      Design system and animations
src/data/commands.ts               Searchable command catalog
src/utils/cn.ts                    Existing class-name helper
public/images/awake-mascot.png     Hero illustration (true PNG)
public/images/awake-mark.png       Mascot mark / favicon (true PNG)
public/Awake-Utilities-Source.zip  Downloadable source archive
dist/index.html                    Built single-file website (after build)
README.md                          This file
```

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production output is placed in `dist/`. Vite is configured with `vite-plugin-singlefile`, so the CSS and JavaScript are inlined into `dist/index.html`; the PNG files and downloadable ZIP are copied into `dist/` from `public/`.

## Website sections

1. Hero with the prefix, help commands and 3D-tilt mascot card
2. Getting started / live help examples
3. Searchable, filterable command directory
4. Terms of Service, Privacy Policy and Command Usage panels
5. Complete source ZIP download
6. Discord support channel and contact actions
7. Footer reference

The command directory is a website reference. The definitive live command list is always available in Discord via `/help` or `.help`.
