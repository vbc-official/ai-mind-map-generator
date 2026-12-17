#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
