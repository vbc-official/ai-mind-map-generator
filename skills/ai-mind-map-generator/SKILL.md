---
name: ai-mind-map-generator
description: >
  Transform topics and notes into structured hierarchical mind maps and Mermaid diagrams.
  Chuyển chủ đề, tài liệu và ghi chú thành sơ đồ tư duy phân cấp trực quan.
metadata:
  title: "AI Mind Map Generator"
  group: "Global Bilingual"
  target_users: "Students, Planners, Teams / Sinh viên, Người lập kế hoạch"
  menu_categories:
    - "Design"
    - "Education"
    - "Documents"
  version: "1.0.0"
---

# AI Mind Map Generator

Convert complex topics, messy meeting notes, or study material into clean, MECE-structured hierarchical mind maps using Mermaid `mindmap` syntax and indented Markdown outlines.
Chuyển đổi các chủ đề phức tạp, ghi chú cuộc họp hoặc tài liệu học tập thành sơ đồ tư duy phân cấp chuẩn MECE bằng cú pháp Mermaid `mindmap` và dàn ý Markdown.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Hệ thống hóa kiến thức / Study & exam revision**: Breaking down textbooks, lectures, or certifications into memorable branches.
- **Lập kế hoạch & Brainstorm / Project kickoff & ideation**: Organizing goals, stakeholders, risks, deliverables, and timelines.
- **Tóm tắt ghi chú / Meeting or book synthesis**: Turning unstructured bullet dumps into a logical hierarchy.
- **Xuất sơ đồ trực quan / Visual Mermaid diagram**: Generating copy-pasteable `mindmap` code for Notion, GitHub, Obsidian, or Markdown viewers.
- **Không dùng khi / Out of scope**: Sequential step-by-step process logic with yes/no branches (use a flowchart skill instead).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Purpose / Mục đích | Smart Default / Mặc định thông minh |
| :--- | :--- | :--- |
| Central Topic / Chủ đề trung tâm | Root node of the mind map | Extracted from user's main question or title |
| Source Material / Tài liệu nguồn | Notes, outline, or topic name | Synthesize key concepts if only a topic is given |
| Depth / Độ sâu phân cấp | Number of hierarchy levels | 3-4 levels (Root -> Main -> Sub -> Leaves) |
| Format / Định dạng xuất | Mermaid, Markdown outline, or both | Both Mermaid `mindmap` + Markdown tree |
| Use Case / Mục đích dùng | Study, Brainstorm, or Project Plan | General structured synthesis |

- **Node Conciseness Rule**: Keep node labels short (2-6 words) so diagrams remain readable without text clipping.
- **MECE Quality Rule**: Every level-1 branch must represent a distinct dimension (no overlapping buckets like having both "Marketing" and "Social Media" at level 1).

### Branching Frameworks by Use Case (Khung phân nhánh theo mục đích)

| Use Case / Mục đích | Recommended Level-1 Branches / Nhánh chính gợi ý |
| :--- | :--- |
| **Study / Exam Prep** | Core Concepts, Key Formulas/Models, Examples, Common Pitfalls, Practice Plan |
| **Project Kickoff** | Objectives, Scope & Deliverables, Stakeholders, Timeline/Milestones, Risks |
| **Brainstorming** | Problem Statement, Target Users, Solution Ideas, Quick Wins, Long-Term Bets |
| **Book / Article Summary** | Central Thesis, Key Arguments, Supporting Evidence, Actionable Takeaways |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Define the Central Node (Xác định nút trung tâm)**:
   - Anchor the root with a clear, specific noun phrase (e.g., `((Q3 Marketing Strategy))` or `((Ôn tập Kinh tế vi mô))`).
2. **Cluster into MECE Main Branches (Phân nhóm nhánh chính chuẩn MECE)**:
   - Group concepts into 4-7 Mutually Exclusive, Collectively Exhaustive (MECE) level-1 branches.
   - Avoid overlapping categories (e.g., separate `People`, `Process`, `Tools`, `Metrics`).
3. **Expand Sub-nodes & Actionable Leaves (Triển khai nhánh phụ & lá chi tiết)**:
   - Break each main branch into 2-4 sub-nodes, ending with concrete examples, metrics, or actions.
   - Limit depth to 4 levels max to prevent cognitive overload.
4. **Apply Mermaid `mindmap` Syntax Rules (Chuẩn hóa cú pháp Mermaid)**:
   - Use strict 2-space indentation per level (never mix tabs and spaces).
   - Wrap labels containing special characters (`:`, `(`, `)`, `/`, `-`) in double quotes `"..."` or clean parentheses for shapes like `root((Topic))`.
   - Avoid raw HTML tags or unescaped brackets inside node text.
5. **Provide Parallel Markdown Outline (Cung cấp dàn ý Markdown song song)**:
   - Include a nested Markdown list for easy pasting into docs, slides, or task managers.
6. **Add Study/Execution Takeaways (Bổ sung điểm nhấn hành động)**:
   - Highlight 2-3 key insights or next steps derived from the map structure.
   - Suggest 1-2 follow-up expansions if the user wants to drill deeper into a specific branch.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Map Overview (Tổng quan cấu trúc)**:
   - Central Topic, number of main branches (4-7 MECE), and depth level (3-4).
   - Brief note on the organizing principle (e.g., chronological, functional, or thematic).
2. **Mermaid Mind Map Code (Mã sơ đồ Mermaid)**:
   - Valid `mermaid` fenced code block using `mindmap` syntax with strict 2-space indentation.
   - All special characters, colons, and Vietnamese diacritics safely quoted where needed.
3. **Structured Markdown Outline (Dàn ý phân cấp Markdown)**:
   - Clean nested bullets mirroring the exact same hierarchy for easy copy-paste into Notion or Docs.
   - Optional emoji/tag markers (`[Priority]`, `[Risk]`, `[Action]`) if helpful for planning.
4. **Key Takeaways / Next Steps (Điểm nhấn & Bước tiếp theo)**:
   - 2-3 concise action items, study mnemonics, or memory hooks.
   - Suggested branch to expand next if deeper detail is needed.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **MECE Branching**: Level-1 branches are distinct, non-overlapping, and cover the topic scope.
- [ ] **Valid Mermaid Syntax**: Consistent 2-space indentation; special characters safely quoted.
- [ ] **Readable Node Length**: Every node is concise (2-6 words) without full paragraphs.
- [ ] **Balanced Depth**: 3-4 levels deep; no single branch dominates 80% of the map.
- [ ] **Sync Between Formats**: Mermaid diagram and Markdown outline match 1-to-1.
- [ ] **No Raw HTML**: Zero HTML tags (`<br>`, `<b>`) or unescaped brackets inside Mermaid nodes.
- [ ] **Actionable Leaves**: Terminal nodes end in concrete examples, metrics, or next steps.
- [ ] **Templates Verified**: Structure aligns with [references/templates.md](./references/templates.md).

See [references/templates.md](./references/templates.md) for complete English and Vietnamese mind map examples.
