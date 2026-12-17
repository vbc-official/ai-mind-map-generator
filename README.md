# AI Mind Map Generator

> **EN:** Transform topics and notes into structured hierarchical mind maps and Mermaid diagrams | **VI:** Chuyển chủ đề và ghi chú thành sơ đồ tư duy phân cấp trực quan
> **Target Users / Đối tượng:** Students, Planners, Teams / Sinh viên, Người lập kế hoạch | **Group:** Global Bilingual | **Categories:** `Design, Education, Documents`

Transform topics and notes into structured hierarchical mind maps and Mermaid diagrams. Chuyển chủ đề và ghi chú thành sơ đồ tư duy phân cấp trực quan.

---

## When to Use / Khi nào sử dụng

- **Hệ thống hóa kiến thức / Study & exam revision**: Breaking down textbooks, lectures, or certifications into memorable branches.
- **Lập kế hoạch & Brainstorm / Project kickoff & ideation**: Organizing goals, stakeholders, risks, deliverables, and timelines.
- **Tóm tắt ghi chú / Meeting or book synthesis**: Turning unstructured bullet dumps into a logical hierarchy.
- **Xuất sơ đồ trực quan / Visual Mermaid diagram**: Generating copy-pasteable `mindmap` code for Notion, GitHub, Obsidian, or Markdown viewers.
- **Không dùng khi / Out of scope**: Sequential step-by-step process logic with yes/no branches (use a flowchart skill instead).

## Workflow / Quy trình thực hiện

1. **Define the Central Node (Xác định nút trung tâm)**:
2. **Cluster into MECE Main Branches (Phân nhóm nhánh chính chuẩn MECE)**:
3. **Expand Sub-nodes & Actionable Leaves (Triển khai nhánh phụ & lá chi tiết)**:
4. **Apply Mermaid `mindmap` Syntax Rules (Chuẩn hóa cú pháp Mermaid)**:
5. **Provide Parallel Markdown Outline (Cung cấp dàn ý Markdown song song)**:
6. **Add Study/Execution Takeaways (Bổ sung điểm nhấn hành động)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-mind-map-generator/SKILL.md](./skills/ai-mind-map-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-mind-map-generator/references/templates.md](./skills/ai-mind-map-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-mind-map-generator.git
```

### Antigravity (Plugin)
Copy `ai-mind-map-generator/` into your plugins directory / Chép thư mục `ai-mind-map-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-mind-map-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-mind-map-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-mind-map-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-mind-map-generator/SKILL.md` and bilingual templates in `skills/ai-mind-map-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Hệ thống hóa kiến thức / Study & exam revision: Breaking down textbooks, lectures, or certifications into memorable branches"*
- *"Lập kế hoạch & Brainstorm / Project kickoff & ideation: Organizing goals, stakeholders, risks, deliverables, and timelines"*
- *"Tóm tắt ghi chú / Meeting or book synthesis: Turning unstructured bullet dumps into a logical hierarchy"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
