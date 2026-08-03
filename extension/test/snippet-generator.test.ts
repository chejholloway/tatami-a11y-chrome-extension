import { describe, it, expect } from "vitest";

describe("Code Snippet Generator Unit Tests", () => {
  const mockViolation = {
    id: "color-contrast",
    impact: "serious" as const,
    description: "Ensure sufficient contrast ratio",
    help: "Element has insufficient contrast",
    helpUrl: "https://example.com/contrast",
    nodes: [{ target: ["div", ".content"], html: '<div class="content">Text</div>' }],
  };

  describe("generateFixSnippet", () => {
    it("should generate correct snippet for color-contrast", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const result = generateFixSnippet(mockViolation);

      expect(result.violationId).toBe("color-contrast");
      expect(result.language).toBe("javascript");
      expect(result.description).toContain("contrast");
      expect(result.snippet).toContain("color-contrast");
      expect(result.snippet).toContain("4.5:1");
      expect(result.snippet).toContain("7:1");
      expect(result.snippet).toContain("#1a1a1a");
      expect(result.snippet).toContain("#fff");
    });

    it("should generate correct snippet for keyboard", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = { ...mockViolation, id: "keyboard", description: "Keyboard accessible" };
      const result = generateFixSnippet(violation);

      expect(result.violationId).toBe("keyboard");
      expect(result.language).toBe("javascript");
      expect(result.snippet).toContain("tabindex");
      expect(result.snippet).toContain("keydown");
      expect(result.snippet).toContain("Enter");
      expect(result.snippet).toContain(" ");
      expect(result.snippet).toContain("boxShadow");
    });

    it("should generate correct snippet for aria-required-attr", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = { ...mockViolation, id: "aria-required-attr" };
      const result = generateFixSnippet(violation);

      expect(result.violationId).toBe("aria-required-attr");
      expect(result.snippet).toContain("aria-label");
      expect(result.snippet).toContain("aria-labelledby");
    });

    it("should generate correct snippet for aria-valid-attr", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = { ...mockViolation, id: "aria-valid-attr" };
      const result = generateFixSnippet(violation);

      expect(result.violationId).toBe("aria-valid-attr");
      expect(result.snippet).toContain("removeAttribute");
      expect(result.snippet).toContain("aria-expanded");
    });

    it("should generate correct HTML snippet for label", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = { ...mockViolation, id: "label" };
      const result = generateFixSnippet(violation);

      expect(result.violationId).toBe("label");
      expect(result.language).toBe("html");
      expect(result.snippet).toContain("<label");
      expect(result.snippet).toContain("for=");
      expect(result.snippet).toContain("aria-label");
      expect(result.snippet).toContain("aria-labelledby");
    });

    it("should generate correct HTML snippet for heading-order", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = { ...mockViolation, id: "heading-order" };
      const result = generateFixSnippet(violation);

      expect(result.violationId).toBe("heading-order");
      expect(result.language).toBe("html");
      expect(result.snippet).toContain("<h1>");
      expect(result.snippet).toContain("<h2>");
      expect(result.snippet).toContain("<h3>");
      expect(result.snippet).toContain("never skip levels");
    });

    it("should generate correct HTML snippet for image-alt", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = { ...mockViolation, id: "image-alt" };
      const result = generateFixSnippet(violation);

      expect(result.violationId).toBe("image-alt");
      expect(result.language).toBe("html");
      expect(result.snippet).toContain("alt=");
      expect(result.snippet).toContain('role="presentation"');
      expect(result.snippet).toContain("aria-describedby");
    });

    it("should generate correct HTML snippet for landmark-one-main", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = { ...mockViolation, id: "landmark-one-main" };
      const result = generateFixSnippet(violation);

      expect(result.violationId).toBe("landmark-one-main");
      expect(result.language).toBe("html");
      expect(result.snippet).toContain("<main>");
      expect(result.snippet).toContain("<header>");
      expect(result.snippet).toContain("<footer>");
    });

    it("should generate correct HTML snippet for region", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = { ...mockViolation, id: "region" };
      const result = generateFixSnippet(violation);

      expect(result.violationId).toBe("region");
      expect(result.language).toBe("html");
      expect(result.snippet).toContain('role="region"');
      expect(result.snippet).toContain("aria-label");
      expect(result.snippet).toContain("aria-labelledby");
    });

    it("should generate fallback snippet for unknown violation", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = {
        ...mockViolation,
        id: "unknown-rule",
        help: "Unknown help",
        helpUrl: "https://example.com/unknown",
      };
      const result = generateFixSnippet(violation);

      expect(result.violationId).toBe("unknown-rule");
      expect(result.snippet).toContain("unknown-rule");
      expect(result.snippet).toContain("Unknown help");
      expect(result.snippet).toContain("https://example.com/unknown");
      expect(result.snippet).toContain("TODO");
    });

    it("should include element info in snippet", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = {
        ...mockViolation,
        nodes: [{ target: ["div"], html: "<button>Click</button>" }],
      };
      const result = generateFixSnippet(violation);

      expect(result.snippet).toContain("<button>Click</button>");
    });

    it("should handle empty nodes array", async () => {
      const { generateFixSnippet } = await import("../snippet-generator.ts");
      const violation = { ...mockViolation, nodes: [] };
      const result = generateFixSnippet(violation);

      expect(result.snippet).toContain("unknown");
    });
  });

  describe("getAllFixTemplates", () => {
    it("should return all template IDs", async () => {
      const { getAllFixTemplates } = await import("../snippet-generator.ts");
      const templates = getAllFixTemplates();

      expect(templates).toBeDefined();
      expect(typeof templates).toBe("object");

      const expectedIds = [
        "color-contrast",
        "keyboard",
        "aria-required-attr",
        "aria-valid-attr",
        "label",
        "heading-order",
        "image-alt",
        "landmark-one-main",
        "region",
      ];

      expectedIds.forEach((id) => {
        expect(templates[id]).toBeDefined();
        expect(typeof templates[id]).toBe("string");
        expect(templates[id].length).toBeGreaterThan(0);
      });
    });

    it("should return valid JavaScript/HTML snippets", async () => {
      const { getAllFixTemplates } = await import("../snippet-generator.ts");
      const templates = getAllFixTemplates();

      Object.values(templates).forEach((snippet) => {
        expect(snippet).toBeDefined();
        expect(snippet.length).toBeGreaterThan(50); // Reasonable minimum length
      });
    });
  });
});
