import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-mind-map-generator",
  "title": "AI Mind Map Generator - Transform topics and notes into structured hierarchical mind maps and Mermaid diagrams | Chuyển chủ đề và ghi chú thành sơ đồ tư duy phân cấp trực quan",
  "description": "Transform topics and notes into structured hierarchical mind maps and Mermaid diagrams. Chuyển chủ đề và ghi chú thành sơ đồ tư duy phân cấp trực quan. Target: Students, Planners, Teams / Sinh viên, Người lập kế hoạch.",
  "prompts": [
    "Hệ thống hóa kiến thức / Study & exam revision: Breaking down textbooks, lectures, or certifications into memorable branches",
    "Lập kế hoạch & Brainstorm / Project kickoff & ideation: Organizing goals, stakeholders, risks, deliverables, and timelines",
    "Tóm tắt ghi chú / Meeting or book synthesis: Turning unstructured bullet dumps into a logical hierarchy"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
