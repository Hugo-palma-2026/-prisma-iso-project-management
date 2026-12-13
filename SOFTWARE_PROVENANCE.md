# Instrument source and adaptation

The English ISO review release is adapted from the user-supplied `prisma-automatico.html`.

| Source | Role |
|---|---|
| `prisma-automatico.html` | Authoritative upstream HTML for the instrument’s browser workflow, card layout, CSS, file picker and drag-and-drop import, PRISMA reporting, reviewer agreement and downloads. SHA-256: `17c9311ee56d21c6dd4448d77db9aa40d80af802acfca1c7d1089ed4cccb4bf6`. |
| Final manuscript and execution-aligned protocol | Authority for the ISO-specific eligibility, sources, publication years, filter ordering, decision rules, reporting and analyses. |
| Archived core Scopus and Lens CSVs | Used privately to verify counts at each automatic pre-screening stage. |
| Final screening and coding workbooks | Authority for reviewer decisions, final inclusion, full-text accounting, IEV and the manuscript figures. |

The adaptation uses the upstream layout and flow while replacing its generic topic settings, import assumptions, screening logic and report text with the verified ISO workflow. The English build uses a browser-native download mechanism. The software release is a reproduction and audit of the recorded review. Imported CSVs are compared against the archived counts and do not overwrite the reviewers’ decisions. Original source files and provider exports are preserved in the private companion. The public package contains derived data and aggregate citation outputs.
