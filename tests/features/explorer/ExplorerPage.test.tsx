// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ExplorerPage } from "@/features/explorer";
import { I18nProvider } from "@/shared/i18n";

const card = (id: string) => document.querySelector(`[data-stage-id="${id}"]`)!;
const phase = (id: number) => document.querySelector(`[data-phase-id="${id}"]`) as HTMLElement;
/**
 * Clicks inside the React Flow canvas. fireEvent sends only "click": user-event's pointer events
 * reach d3-zoom, which needs event.view, and jsdom leaves it empty.
 */
const clickInFlow = (element: Element) => fireEvent.click(element);
/** Opens a phase in the flow so its stage cards render. */
const openPhase = (id: number) => clickInFlow(phase(id));
const panel = (name = "Details") => screen.getByRole("complementary", { name });
const renderPage = () =>
  render(
    <I18nProvider>
      <ExplorerPage />
    </I18nProvider>,
  );

describe("ExplorerPage", () => {
  it("shows the main flow collapsed: 5 phases and 3 gates, with the home panel in English", async () => {
    renderPage();
    expect(document.querySelectorAll("[data-phase-id]")).toHaveLength(5);
    expect(screen.getAllByRole("note").filter((n) => n.hasAttribute("data-status"))).toHaveLength(3);
    expect(document.querySelectorAll("[data-stage-id]")).toHaveLength(0);
    expect(within(panel()).getByRole("heading", { name: "How to use" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Expand all/ }));
    expect(document.querySelectorAll("[data-stage-id]")).toHaveLength(33);
  });

  it("opens and closes a phase from its node or its group", async () => {
    renderPage();
    openPhase(2);
    expect(phase(2)).toHaveAttribute("aria-expanded", "true");
    expect(card("2.3")).toBeInTheDocument();
    clickInFlow(screen.getByRole("button", { name: "Hide the stages of Inception · Mob Elaboration" }));
    expect(document.querySelector('[data-stage-id="2.3"]')).toBeNull();
  });

  it("dims stages outside the chosen profile and lists its documents", async () => {
    renderPage();
    await userEvent.click(screen.getByRole("radio", { name: "bugfix (6)" }));
    openPhase(1);
    openPhase(2);
    expect(card("1.1")).toHaveAttribute("data-dimmed", "true");
    expect(card("2.3")).toHaveAttribute("data-dimmed", "false");
    expect(within(panel()).getByRole("heading", { name: /Profile: bugfix/ })).toBeInTheDocument();
  });

  it("opens stage details and navigates to a related concept", async () => {
    renderPage();
    openPhase(2);
    clickInFlow(card("2.7") as HTMLElement);
    expect(within(panel()).getByRole("heading", { name: /2\.7 · Units Generation/ })).toBeInTheDocument();
    await userEvent.click(within(panel()).getByRole("button", { name: "Unit (unit of work)" }));
    expect(within(panel()).getByRole("heading", { name: "Unit (unit of work)" })).toBeInTheDocument();
    expect(within(panel()).getByRole("table")).toBeInTheDocument();
  });

  it("searches documents and marks the producing stage", async () => {
    renderPage();
    await userEvent.type(screen.getByRole("searchbox"), "rollback");
    expect(phase(4)).toHaveTextContent("1 marked");
    openPhase(4);
    expect(card("4.1")).toHaveAttribute("data-document-match", "true");
    expect(within(panel()).getByText("rollback-runbook.md")).toBeInTheDocument();
  });

  it("highlights rework endpoints and closes the panel", async () => {
    renderPage();
    await userEvent.click(screen.getByRole("button", { name: "The architecture doesn't work in practice" }));
    expect(phase(2)).toHaveAttribute("aria-expanded", "true");
    expect(phase(3)).toHaveAttribute("aria-expanded", "true");
    expect(card("3.5")).toHaveAttribute("data-rework", "from");
    expect(card("2.6")).toHaveAttribute("data-rework", "to");
    await userEvent.click(within(panel()).getByRole("button", { name: "Close" }));
    expect(panel()).toHaveAttribute("data-open", "false");
  });

  it("switches UI and content to Thai and remembers the choice", async () => {
    renderPage();
    await userEvent.click(screen.getByRole("radio", { name: "ไทย" }));
    expect(within(panel("รายละเอียด")).getByRole("heading", { name: "วิธีใช้" })).toBeInTheDocument();
    openPhase(1);
    clickInFlow(card("1.1") as HTMLElement);
    expect(within(panel("รายละเอียด")).getByText("feature, enterprise, mvp, poc")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("th");
    expect(localStorage.getItem("aidlc.locale")).toBe("th");
  });

  it("opens a sample beside the panel when a document name is clicked", async () => {
    renderPage();
    openPhase(2);
    clickInFlow(card("2.3") as HTMLElement);
    const button = within(panel()).getByRole("button", { name: "Show a sample of requirements.md" });
    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    const drawer = screen.getByRole("complementary", { name: "Sample file" });
    expect(within(drawer).getByRole("heading", { name: "requirements.md" })).toBeInTheDocument();
    expect(within(drawer).getAllByText(/FR-1 Track stock per SKU/).length).toBeGreaterThan(0);
    await userEvent.click(within(drawer).getByRole("tab", { name: "requirements-analysis-questions.md" }));
    expect(within(drawer).getByRole("heading", { name: "requirements-analysis-questions.md" })).toBeInTheDocument();
    await userEvent.click(within(drawer).getByRole("button", { name: "Close sample" }));
    expect(screen.queryByRole("complementary", { name: "Sample file" })).not.toBeInTheDocument();
    expect(card("2.3")).toBeInTheDocument();
  });

  it("leaves names without a sample as plain text", async () => {
    renderPage();
    openPhase(2);
    clickInFlow(card("2.3") as HTMLElement);
    clickInFlow(card("2.4") as HTMLElement);
    expect(within(panel()).queryByRole("button", { name: /Show a sample of stories\.md/ })).not.toBeInTheDocument();
    expect(within(panel()).getByText("stories.md")).toBeInTheDocument();
  });
});
