export type Impact = "critical" | "serious" | "moderate" | "minor";

export interface AuditViolation {
  id: string;
  impact: Impact;
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{ target: Array<string>; html: string }>;
}

export interface AuditResult {
  component: string;
  selector: string;
  violations: Array<AuditViolation>;
  /** Set when the check itself failed, so it is not mistaken for a clean result. */
  error?: string;
}

export interface AuditWarning {
  message: string;
  source: string;
  timestamp: number;
}

const IMPACTS: ReadonlyArray<string> = ["critical", "serious", "moderate", "minor"];

const asRecord = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
const asArray = (value: unknown): Array<unknown> => (Array.isArray(value) ? value : []);
const asText = (value: unknown): string => (typeof value === "string" ? value : "");

/**
 * Rebuilds scan results from known fields only. Results cross over from the
 * inspected page, which could tamper with them, and end up in extension HTML.
 */
export function normalizeResults(input: unknown): Array<AuditResult> {
  return asArray(input).map((item) => {
    const result = asRecord(item);
    const error = asText(result.error);
    return {
      component: asText(result.component),
      selector: asText(result.selector),
      violations: asArray(result.violations).map((entry) => {
        const violation = asRecord(entry);
        const impact = asText(violation.impact);
        const helpUrl = asText(violation.helpUrl);
        return {
          id: asText(violation.id),
          impact: (IMPACTS.includes(impact) ? impact : "minor") as Impact,
          description: asText(violation.description),
          help: asText(violation.help),
          helpUrl: /^https:\/\/[^\s"'<>]+$/.test(helpUrl)
            ? helpUrl
            : "https://www.w3.org/WAI/WCAG22/quickref/",
          nodes: asArray(violation.nodes).map((node) => ({
            target: asArray(asRecord(node).target).map(String),
            html: asText(asRecord(node).html),
          })),
        };
      }),
      ...(error ? { error } : {}),
    };
  });
}

/** Same as {@link normalizeResults}, for warnings captured in the page. */
export function normalizeWarnings(input: unknown): Array<AuditWarning> {
  return asArray(input).map((item) => {
    const warning = asRecord(item);
    return {
      message: asText(warning.message),
      source: asText(warning.source),
      timestamp: typeof warning.timestamp === "number" ? warning.timestamp : 0,
    };
  });
}
