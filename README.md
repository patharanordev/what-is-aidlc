# What is AI-DLC

An interactive web app that explains **AI-DLC (AI-Driven Development Lifecycle)** from start to finish: what each stage produces, who does what (AI agents and people), and where work goes back to when something goes wrong. It follows the [awslabs/aidlc-workflows](https://github.com/awslabs/aidlc-workflows) v2 tooling and the *AI-DLC Method Definition* whitepaper.

## Features

- **All 5 phases and 33 stages**: click a stage to see when it runs, its documents, agents and people
- **Profiles**: pick one of 11 (feature, bugfix, poc …) to see which stages run, which documents come out and which verification gates apply
- **Role filter**: pick one or more roles to see which stages each person joins
- **Document search**: type a file name to highlight the stage that produces it
- **15 failure cases** with arrows showing the path back
- **Core concepts**: Intent → Unit → Story → Bolt, unit kinds, and whitepaper vs v2 differences
- **English and Thai** (remembers your choice), mobile layout with a bottom sheet, dark mode

## Usage

1. Open the app (see [Install](#install)).
2. Click a **stage** card or a **core concept** to see details in the side panel.
3. Pick a **Profile** at the top; stages it skips fade out.
4. Pick a **Role**, or type a file name in **Find document**.
5. Click an item under **Failure cases and paths back** to see the arrow.
6. Switch language with **English / ไทย** in the top-right corner.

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
  shared/       shared UI components and i18n (messages, provider)
tests/          tests, mirroring src/
contributing/   how the code works, with diagrams
```

Details are in [contributing/](contributing/README.md). Find a file by what it does in [contributing/source-index.md](contributing/source-index.md). How to contribute is in [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
