# Features

## Explorer state

`ExplorerState` holds everything the user picked: the profile, roles (a `Set`), the search text, the selection, the open phases, the open sample and whether the mobile panel is open. Every method returns a new instance.

| Action | Effect |
| --- | --- |
| `withProfile(key)` | Picks a profile; picking it again clears it; clears the selection |
| `toggleRole(role)` | Adds or removes a role (several allowed) |
| `withQuery(text)` | Keeps the raw text; `searchTerm` is the trimmed value |
| `select(selection, reveal)` | Selects a stage, term or rework case; selecting it again clears it. Opens the stage's phase and any phases in `reveal` |
| `togglePhase(id)` | Opens or closes one phase in the flow |
| `expandAll(ids)` / `collapseAll()` | Opens every phase / closes them all |
| `openSample(name)` | Opens the sample for a document name; opening it again closes it |
| `closeSample()` | Closes the sample |
| `dismiss()` | Closes the mobile panel and any sample until the next interaction |

## Flow board

The flow is drawn with [React Flow](https://reactflow.dev) (`@xyflow/react`). The main flow on top holds only the 5 phases and the 3 verification gates. Clicking a phase opens it: a group with its stage cards appears, and clicking a stage shows its details in the side panel.

```mermaid
flowchart LR
  state[ExplorerState<br/>expanded phases, filters, selection] --> builder[FlowGraphBuilder]
  strategy{screen width} -->|> 900px| h[HorizontalLayout<br/>chain left to right,<br/>groups below]
  strategy -->|≤ 900px| v[VerticalLayout<br/>chain top to bottom,<br/>group right after its phase]
  h & v --> builder
  builder --> graph[FlowGraph<br/>nodes + edges]
  graph --> canvas[FlowCanvas<br/>React Flow]
```

- `HorizontalLayout` and `VerticalLayout` are strategies with the same interface; they place boxes and return plain data, so they are tested without a DOM.
- `FlowGraphBuilder` adds what each node shows: a phase's stage count, how many of its stages the profile runs, how many are highlighted (shown as a badge while it is closed), each stage's highlight, each gate's status, and the rework edges.
- Node components: `PhaseNode`, `GateNode`, `GroupNode` (an open phase) and `StageNode` (wraps `StageCard`). They read the catalog and actions from `FlowContext`.
- Edges are curved (bezier). Main edges are grey arrows, a phase to its open group is dashed, and rework edges are orange and animated.
- Wide screens pan and zoom, and the view fits whatever just opened. Narrow screens show the whole flow at a fixed scale and let the page scroll.
- **Expand all** / **Collapse all** buttons sit above the canvas.

`StageHighlighter` works out how each stage card looks; `StageCard` exposes the result as `data-*` attributes for CSS and tests.

| Flag | When | Style |
| --- | --- | --- |
| `dimmed` | The chosen profile does not run the stage | faded, dashed border |
| `selected` | It is the selected stage, or in the selected term | accent ring |
| `roleMatch` | A chosen role takes part in the stage | dark ring |
| `documentMatch` | A document name matches the search | "Document found" badge |
| `rework` | `from` / `to` / `self` of the selected case | orange + badge |

Gates use `Gate.statusFor(profile)`: `neutral` (no profile), `active`, or `skipped` (the profile does not run the phase's closing stage).

## Rework paths

Selecting a failure case opens every phase its path touches (`reworkRevealer`, injected into `ExplorerActions`), then `FlowGraphBuilder` adds one edge from the stage where the problem shows up to each stage the work goes back to. The edges leave and enter at the top of the cards so they arc over the grid, and the view fits both ends. A case fixed in the same stage draws no edge; the card is marked instead.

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

## Document samples

A document name that has a sample becomes a button with a "sample" badge. Clicking it opens example files for that document. Names without a sample stay plain text.

```mermaid
flowchart LR
  click[click requirements.md] --> act[actions.openSample]
  act --> state[ExplorerState.sample]
  state --> find[catalog.findSample]
  find --> wide{screen > 900px?}
  wide -->|yes| drawer[SampleDrawer: third column,<br/>the page narrows to make room]
  wide -->|no| inline[SampleView under the name,<br/>inside the bottom sheet]
```

- `SampleProvider` gives every `DocumentName` below it the lookup and the open/close actions, so detail panels need no extra props.
- `SampleView` shows file tabs (when a sample has several files), the file path, a fidelity badge with a note, a Copy button, and the text tinted by `SampleHighlighter`. HTML files can also be viewed as a page in a sandboxed `iframe`.
- Fidelity tells readers how real the format is: `documented` (the docs describe it), `named` (real file name, made-up content) or `guessed` (the docs do not show it).
- Escape closes the drawer. Both the drawer and the inline view render from the same state; CSS shows the one that fits the screen.

## Language

A language switcher (English / ไทย) sits in the header. See [i18n.md](i18n.md).

## Responsive layout

| Screen | Layout |
| --- | --- |
| > 900px | Two columns; the panel sticks to the right, below the header (`useHeaderHeight` measures it, since chips can wrap). The flow runs left to right and can be panned and zoomed. An open sample adds a third column and the flow narrows |
| ≤ 900px | One column; chips scroll sideways; the flow runs top to bottom at a fixed scale; the panel becomes a bottom sheet with a Close button; a sample opens under its document name |
