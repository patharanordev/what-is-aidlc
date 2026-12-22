# What is AI-DLC

An interactive web app that explains **AI-DLC (AI-Driven Development Lifecycle)** from start to finish: what each stage produces, who does what (AI agents and people), and where work goes back to when something goes wrong. It follows the [awslabs/aidlc-workflows](https://github.com/awslabs/aidlc-workflows) v2 tooling and the *AI-DLC Method Definition* whitepaper.

## Features

- **Main flow with collapsible phases**: 5 phases and 3 verification gates drawn with React Flow; open a phase to see its stages, click a stage to see when it runs, its documents, agents and people
- **Profiles**: pick one of 11 (feature, bugfix, poc …) to see which stages run, which documents come out and which verification gates apply
- **Role filter**: pick one or more roles to see which stages each person joins
- **Document search**: type a file name to highlight the stage that produces it
- **Document samples**: click a file name marked *sample* to see what the file looks like; it opens beside the panel without covering the flow
- **15 failure cases** with curved arrows in the flow showing the path back
- **Core concepts**: Intent → Unit → Story → Bolt, unit kinds, and whitepaper vs v2 differences
- **English and Thai** (remembers your choice), mobile layout with a bottom sheet, dark mode

Built with Next.js, React Flow, shadcn/ui (Radix UI + Tailwind CSS v4) and Vitest.

## Usage

1. Open the app (see [Install](#install)).
2. Click a **phase** in the flow to open it (or **Expand all**), then click a **stage** or a **core concept** to see details in the side panel.
3. Pick a **Profile** at the top; stages it skips fade out.
4. Pick a **Role**, or type a file name in **Find document**.
5. Click an item under **Failure cases and paths back** to see the arrow.
6. In the panel, click a document name marked **sample** to see an example of that file.
7. Switch language with **English / ไทย** in the top-right corner.

## Prerequisites

- Node.js 20.9 or later
- npm 10 or later

## Install

```bash
npm install
npm run dev          # http://localhost:3101
```

Build a static site (the `out/` folder can be hosted anywhere):

```bash
npm run build
npx serve out        # or any static file server
```

Check before committing:

```bash
npm run check        # typecheck + tests + file length check
```

## Project structure

```text
src/
  app/          Next.js route and layout
  core/         domain classes, catalog, i18n primitives, AI-DLC content
  features/     one folder per feature (model + components)
  shared/       shared UI (incl. shadcn/ui components), hooks and i18n
tests/          tests, mirroring src/
contributing/   how the code works, with diagrams
```

Details are in [contributing/](contributing/README.md). Find a file by what it does in [contributing/source-index.md](contributing/source-index.md). How to contribute is in [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
