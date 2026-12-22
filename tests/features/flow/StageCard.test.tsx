// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Stage } from "@/core/domain";
import { StageCard } from "@/features/flow";
import { l } from "../../support/l";

const stage = new Stage({ id: "2.3", name: "Requirements Analysis", condition: l("all"), documents: ["requirements.md"], lead: "product", support: "—", humanDuty: l("PO"), roles: ["PO"] });
const plain = { dimmed: false, selected: false, roleMatch: false, documentMatch: false, rework: null } as const;

describe("StageCard", () => {
  it("shows id, name and a document count, and reports clicks", async () => {
    const onSelect = vi.fn();
    render(<StageCard stage={stage} highlight={plain} onSelect={onSelect} />);
    const card = screen.getByRole("button", { name: /2\.3.*Requirements Analysis/ });
    expect(card).toHaveTextContent("1 document");
    await userEvent.click(card);
    expect(onSelect).toHaveBeenCalledWith("2.3");
  });

  it("exposes highlight flags as data attributes and pressed state", () => {
    render(<StageCard stage={stage} highlight={{ ...plain, dimmed: true, selected: true, rework: "from" }} onSelect={() => {}} />);
    const card = screen.getByRole("button");
    expect(card).toHaveAttribute("aria-pressed", "true");
    expect(card).toHaveAttribute("data-dimmed", "true");
    expect(card).toHaveAttribute("data-rework", "from");
    expect(card).toHaveAttribute("data-stage-id", "2.3");
  });
});
