# Material finder

![Angular](https://img.shields.io/badge/Angular-17425B?style=flat) ![Tailwind](https://img.shields.io/badge/Tailwind-16685F?style=flat) ![Bun](https://img.shields.io/badge/Bun-474779?style=flat)

Browse materials by name, manufacturing technology and industry.

## Getting started

Use Bun 1.5 and Node.js 20.19 for this Angular 17 project.

```sh
bun install --frozen-lockfile
bun run start
```

Open http://localhost:4200. Data lives in `src/assets/data.json`. Search combines with all selected tags. Remove a tag to clear its checkbox, or clear all filters to keep just the text search.

Run `bun run build` to create a production build.

[License](LICENSE)
