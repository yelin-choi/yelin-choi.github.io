# Project detail system

The site remains static HTML/CSS/JavaScript, compatible with GitHub Pages.

- `projects.js`: original project facts, descriptions, figures and commercial source records.
- `clinical-research.js`: clinical study records, responsibilities and knowledge.
- `project-content.js`: KR page schemas, source-backed overview, highlight labels, variable section order and takeaways. Add a new schema to reuse the layout. An EN data adapter can provide translated labels and copy to the same renderer.
- `project-detail.js`: shared Header, Overview, Key Highlights, numbered sections, section navigation, original-image links, accessible image dialog and footer navigation. Specialized study-table, duties-table and commercial-strategy renderers preserve the project-specific content.
- `project-detail.css`: detail-only type, width, spacing, highlights and responsive gallery styles. It does not restyle Home, Work or Experience.

## Project types

| IDs | Type | Structure after Overview and Key Highlights |
|---|---|---|
| 1, 2 | AI planning | The Problem, Key Decisions, Implementation & Validation, Outcomes, Key Takeaways |
| 3, 5 | Operations | The Problem, Strategy & Execution, Outcomes, Key Takeaways |
| 4 | Commercial | Strategy & Execution, Deliverables, Key Takeaways |
| 6 | Clinical | Clinical Trials, Responsibilities, Clinical Knowledge, Key Takeaways |

Long pages share one section-navigation component. Its labels and numbers are derived from the actual section definitions. Company and period appear once in the header, while role and scope appear in Overview. The final content section is always Key Takeaways.

## Content protection and source media

Existing numerical results, periods, source figures and all eight clinical studies are retained. Commercial and clinical highlights describe activity scope rather than sales or clinical efficacy. The additional operations details and five figure crops come from the supplied Hanmi portfolio's Project 02, pages 9–12. Reconstructed source diagrams are labeled `Reconstructed Sample`.

The five supplied commercial photos are copied into `assets/need-marketing/` without altering the originals. They document a brochure, research exhibition material, congress session, congress team activity and team activity. They do not establish authorship of the research or sales outcomes. The patient-video screenshot is not included because its HCP-referral purpose has not been established. Patient communications remain hidden until `serviceReferral: true` is explicitly established.

Images without a source use a compact text index, not an empty thumbnail or a preparation message. Gallery images retain their proportions with contain fitting; originals are available through a link and the shared dialog. Wide process diagrams keep their horizontal viewport on mobile.
