# Features

## Explorer state

`ExplorerState` holds everything the user picked: the profile, roles (a `Set`), the search text, the selection and whether the mobile panel is open. Every method returns a new instance.

| Action | Effect |
| --- | --- |
| `withProfile(key)` | Picks a profile; picking it again clears it; clears the selection |
| `toggleRole(role)` | Adds or removes a role (several allowed) |
| `withQuery(text)` | Keeps the raw text; `searchTerm` is the trimmed value |
| `select(selection)` | Selects a stage, term or rework case; selecting it again clears it |
| `dismiss()` | Closes the mobile panel until the next interaction |

## Flow board

`StageHighlighter` works out how each card looks; `StageCard` exposes the result as `data-*` attributes for CSS.

| Flag | When | Style |
| --- | --- | --- |
| `dimmed` | The chosen profile does not run the stage | faded, dashed border |
| `selected` | It is the selected stage, or in the selected term | accent border |
| `roleMatch` | A chosen role takes part in the stage | dark ring |
| `documentMatch` | A document name matches the search | "Document found" badge |
| `rework` | `from` / `to` / `self` of the selected case | orange + badge |

Gates between phases use `Gate.statusFor(profile)`: `neutral` (no profile), `active`, or `skipped` (the profile does not run the phase's closing stage).

## Rework arrows

Arrows must never cross cards, so they run in a gutter to the right of each phase box.

```mermaid
flowchart LR
  click[select a case] --> locate[AnchorLocator<br/>phase right edge,<br/>card's vertical middle]
  locate --> route[ArrowRouter<br/>builds SVG paths]
  route --> svg[ReworkArrows draws the overlay]
  resize[resize / ResizeObserver] --> locate
```

- Normal arrow: out of the edge → down a gutter lane → back into the target's edge
- Several targets: each extra lane moves out by `spacing`
- Target is the source: a small loop

## Detail panel

`DetailResolver` is a chain of responsibility: the first step that can explain the state wins.

```mermaid
flowchart TD
  s[ExplorerState] --> sel{selection?}
  sel -->|stage / term / rework| v1[that item's panel]
  sel -->|none or unknown key| q{search text?}
  q -->|yes| v2[search results]
  q -->|no| r{roles chosen?}
  r -->|yes| v3[stages for those roles]
  r -->|no| p{profile chosen?}
  p -->|yes| v4[profile summary + all documents]
  p -->|no| v5[how to use]
```

Links inside the panel call `onNavigate(selection)`, which changes the selection rather than the URL.

## Language

A language switcher (English / ไทย) sits in the header. See [i18n.md](i18n.md).

## Responsive layout

| Screen | Layout |
| --- | --- |
| > 900px | Two columns; the panel sticks to the right, below the header |
| ≤ 900px | One column; chips scroll sideways; the panel becomes a bottom sheet with a Close button |
