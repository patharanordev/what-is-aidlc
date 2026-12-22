# Content

All AI-DLC content lives in `src/core/data` as plain objects whose types match the domain's `XxxProps`. Human-readable fields are `{ en, th }` (see [i18n.md](i18n.md)).

| File | Content |
| --- | --- |
| `phases.data.ts` | 5 phases |
| `stages/<phase>.data.ts` | the stages of each phase (33 in total) |
| `profiles.data.ts` | 11 profiles and the stages each runs (phase 0 is implied) |
| `gates.data.ts` | phase boundaries and the stage that closes each phase |
| `rework.data.ts` | failure cases and paths back |
| `terms.data.ts` | terms in the concept bar |
| `unitKinds.data.ts` | unit kinds |
| `sharedDocuments.data.ts` | files shared by every stage |
| `roles.data.ts` | roles used for filtering |
| `samples/<group>.data.ts` | example files shown when a document name is clicked |

Stage `documents` hold plain file paths only; any remark about a file goes in the stage `note`.

## Sources

- [AI-DLC Workflows v2 docs](https://awslabs.github.io/aidlc-workflows/) (Phases and Stages, Artifacts Reference, Glossary, Workflow Profiles, Stage Protocol, Spaces and Intents)
- [AI-DLC Method Definition (whitepaper)](https://prod.d13rzhkk8cj2z0.amplifyapp.com/)

The "what people do" text and the role list are a suggested mapping, not part of the framework. Unit kind meanings are our reading, since the docs do not define them. Some docs pages disagree (e.g. 32 vs 33 stages, `domain-design/` vs `application-design/` for 2.6); check the version you install.

## Document samples

Each entry in `samples/*.data.ts` names the documents it explains, exactly as a stage or shared file lists them, and one or more files:

```ts
{
  documents: ["requirements.md"],
  files: [
    {
      path: "aidlc/spaces/default/intents/261013-inventory-api/inception/requirements-analysis/requirements.md",
      fidelity: "named", // documented | named | guessed
      note: { en: "…", th: "…" },
      content: `# Requirements …`,
    },
  ],
}
```

All samples belong to one made-up intent, `261013-inventory-api`, so the files agree with each other. Set `fidelity` honestly: `documented` only when the docs describe the format. File content stays in English, like real AI-DLC output; the note is translated.

## Adding or changing content

1. Edit the files in `src/core/data`.
2. Run `npm test`. A wrong id, unknown role or a sample for a document no stage lists makes `CatalogFactory` list every problem in one error.
3. If the number of stages or profiles changes, update the expected counts in `tests/core/catalog/defaultCatalog.test.ts`.

```mermaid
flowchart LR
  edit[edit src/core/data] --> test[npm test]
  test -->|CatalogValidationError| fix[fix ids / roles from the issue list]
  fix --> test
  test -->|passes| done[npm run build]
```
