import { describe, it, expect } from "vitest";
import { normalizeResults, normalizeWarnings } from "../results";

describe("normalizeResults", () => {
  it("keeps a valid result unchanged", () => {
    const result = {
      component: "modal",
      selector: "#modal",
      violations: [
        {
          id: "image-alt",
          impact: "critical",
          description: "d",
          help: "h",
          helpUrl: "https://dequeuniversity.com/rules/axe/4.12/image-alt",
          nodes: [{ target: ["img"], html: "<img>" }],
        },
      ],
    };
    expect(normalizeResults([result])).toEqual([result]);
  });

  it("drops impact and URL values that could break out of the markup", () => {
    const [result] = normalizeResults([
      {
        component: "modal",
        violations: [{ impact: '"><img src=x>', helpUrl: "javascript:alert(1)" }],
      },
    ]);
    expect(result.violations[0].impact).toBe("minor");
    expect(result.violations[0].helpUrl).toMatch(/^https:\/\/www\.w3\.org\//);
  });

  it("keeps the error of a failed check", () => {
    expect(normalizeResults([{ component: "tabs", error: "boom" }])[0].error).toBe("boom");
  });

  it("survives input that is not a list", () => {
    expect(normalizeResults(undefined)).toEqual([]);
    expect(normalizeWarnings({ length: 3 })).toEqual([]);
  });
});
