import { describe, expect, it } from "vitest";
import { CatalogFactory } from "@/core/catalog";
import { DetailResolver } from "@/features/details";
import { ExplorerState } from "@/features/explorer";
import { catalogFixture } from "../../fixtures/catalogFixture";

const catalog = CatalogFactory.create(catalogFixture);
const resolver = new DetailResolver(catalog);
const base = ExplorerState.initial();

describe("DetailResolver", () => {
  it("shows home when nothing is chosen", () => {
    expect(resolver.resolve(base).kind).toBe("home");
  });

  it("prefers the explicit selection over filters", () => {
    const state = base.withProfile("full").toggleRole("PO").withQuery("md").select({ kind: "stage", id: "2.1" });
    const view = resolver.resolve(state);
    expect(view.kind).toBe("stage");
    if (view.kind === "stage") {
      expect(view.profiles.map((p) => p.key)).toEqual(["full", "lite"]);
      expect(view.reworkCases.map((r) => r.key)).toEqual(["scope", "retry"]);
    }
  });

  it("resolves term and rework selections", () => {
    expect(resolver.resolve(base.select({ kind: "term", key: "unit" })).kind).toBe("term");
    expect(resolver.resolve(base.select({ kind: "rework", key: "scope" })).kind).toBe("rework");
  });

  it("falls back to home when a selection key is unknown", () => {
    expect(resolver.resolve(base.select({ kind: "term", key: "ghost" })).kind).toBe("home");
  });

  it("orders filters: search, then roles, then profile", () => {
    expect(resolver.resolve(base.withProfile("full").toggleRole("PO").withQuery("md")).kind).toBe("search");
    expect(resolver.resolve(base.withProfile("full").toggleRole("PO")).kind).toBe("roles");
    expect(resolver.resolve(base.withProfile("full")).kind).toBe("profile");
  });

  it("summarises a profile with its stages, documents and gates", () => {
    const view = resolver.resolve(base.withProfile("lite"));
    expect(view.kind).toBe("profile");
    if (view.kind === "profile") {
      expect(view.stages.map((s) => s.id)).toEqual(["0.1", "2.1"]);
      expect(view.documentCount).toBe(3);
      expect(view.gates.map((g) => g.status)).toEqual(["skipped"]);
    }
  });
});
