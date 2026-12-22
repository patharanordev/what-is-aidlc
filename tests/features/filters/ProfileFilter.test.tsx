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
  it("renders an 'all' option plus one per profile with its stage count, as a single-choice group", () => {
    render(<ProfileFilter profiles={profiles} selectedKey={null} onSelect={() => {}} />);
    expect(screen.getByRole("radiogroup", { name: "Profile" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "All" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "bugfix (2)" })).toHaveAttribute("aria-checked", "false");
  });

  it("reports the chosen key, and null for 'all' or when the chosen profile is clicked again", async () => {
    const onSelect = vi.fn();
    const { rerender } = render(<ProfileFilter profiles={profiles} selectedKey="poc" onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("radio", { name: "bugfix (2)" }));
    await userEvent.click(screen.getByRole("radio", { name: "All" }));
    rerender(<ProfileFilter profiles={profiles} selectedKey="poc" onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("radio", { name: "poc (1)" }));
    expect(onSelect.mock.calls).toEqual([["bugfix"], [null], [null]]);
  });
});
