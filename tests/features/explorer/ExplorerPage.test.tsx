// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ExplorerPage } from "@/features/explorer";

const card = (id: string) => document.querySelector(`[data-stage-id="${id}"]`)!;
const panel = () => screen.getByRole("complementary", { name: "รายละเอียด" });

describe("ExplorerPage", () => {
  it("renders all phases and stages with the home panel", () => {
    render(<ExplorerPage />);
    expect(document.querySelectorAll("[data-stage-id]")).toHaveLength(33);
    expect(within(panel()).getByRole("heading", { name: "วิธีใช้" })).toBeInTheDocument();
  });

  it("dims stages outside the chosen profile and lists its documents", async () => {
    render(<ExplorerPage />);
    await userEvent.click(screen.getByRole("button", { name: "bugfix (6)" }));
    expect(card("1.1")).toHaveAttribute("data-dimmed", "true");
    expect(card("2.3")).toHaveAttribute("data-dimmed", "false");
    expect(within(panel()).getByRole("heading", { name: /Profile: bugfix/ })).toBeInTheDocument();
  });

  it("opens stage details and navigates to a related concept", async () => {
    render(<ExplorerPage />);
    await userEvent.click(card("2.7") as HTMLElement);
    expect(within(panel()).getByRole("heading", { name: /2\.7 · Units Generation/ })).toBeInTheDocument();
    await userEvent.click(within(panel()).getByRole("button", { name: "Unit (unit of work)" }));
    expect(within(panel()).getByRole("heading", { name: "Unit (unit of work)" })).toBeInTheDocument();
    expect(within(panel()).getByRole("table")).toBeInTheDocument();
  });

  it("searches documents and marks the producing stage", async () => {
    render(<ExplorerPage />);
    await userEvent.type(screen.getByRole("searchbox"), "rollback");
    expect(card("4.1")).toHaveAttribute("data-document-match", "true");
    expect(within(panel()).getByText("rollback-runbook.md")).toBeInTheDocument();
  });

  it("highlights rework endpoints and closes the panel", async () => {
    render(<ExplorerPage />);
    await userEvent.click(screen.getByRole("button", { name: "Architecture ใช้งานจริงไม่ได้" }));
    expect(card("3.5")).toHaveAttribute("data-rework", "from");
    expect(card("2.6")).toHaveAttribute("data-rework", "to");
    await userEvent.click(within(panel()).getByRole("button", { name: "ปิด" }));
    expect(panel()).toHaveAttribute("data-open", "false");
  });
});
