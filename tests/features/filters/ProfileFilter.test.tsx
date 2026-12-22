// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Profile } from "@/core/domain";
import { ProfileFilter } from "@/features/filters";
import { l } from "../../support/l";

const profiles = [
  new Profile({ key: "bugfix", command: "c", useWhen: l("u"), depth: "d", avoidWhen: l("a"), stageIds: ["2.1", "3.5"] }),
  new Profile({ key: "poc", command: "c", useWhen: l("u"), depth: "d", avoidWhen: l("a"), stageIds: ["1.1"] }),
];

describe("ProfileFilter", () => {
  it("renders an 'all' chip plus one chip per profile with its stage count", () => {
    render(<ProfileFilter profiles={profiles} selectedKey={null} onSelect={() => {}} />);
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "bugfix (2)" })).toHaveAttribute("aria-pressed", "false");
  });

  it("reports the chosen key, and null for 'all'", async () => {
    const onSelect = vi.fn();
    render(<ProfileFilter profiles={profiles} selectedKey="poc" onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("button", { name: "bugfix (2)" }));
    await userEvent.click(screen.getByRole("button", { name: "All" }));
    expect(onSelect.mock.calls).toEqual([["bugfix"], [null]]);
  });
});
