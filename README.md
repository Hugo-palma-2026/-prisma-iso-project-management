# PRISMA Automatic for the ISO 21500 and ISO 10006 review

Companion to *A Scientometric Mapping of How the Alignment of Project Management with ISO 21500 and ISO 10006 Is Assessed (2020–2026)*. The study also searched for ISO 21502, as specified in the manuscript and protocol. This English release is adapted from the supplied `prisma-automatico.html`.

## Open the instrument

Open `index.html` in a browser. Keep `assets/` and `iso-study/` beside it. Alternatively, use the single-file edition, `PRISMA_Automatic_ISO_EN.html`, which also works offline. The standalone file supplies the archived flow, counts, screening decisions, included-document coding and report downloads. The repository edition also links the associated Word supplements and Excel workbook.

Use **Import database exports** to select or drop authorized copies of the core Scopus and Lens CSVs. Click **Process and compare with the archive** to recalculate document type, Scopus language, publication period, and duplicate-removal counts. The imported counts can be downloaded independently. CSV files stay on the device. The archived completed review is shown upon launch and its manual decisions come from the final reviewer log.

| Final review stage | Count |
|---|---:|
| Identified (Scopus 81 and Lens 254) | 335 |
| Duplicates removed | 25 |
| Records marked ineligible by automation | 158 |
| Lens records with missing type outside the eligible period | 56 |
| Screened by reviewers | 96 |
| Excluded at title and abstract | 70 |
| Full-text reports sought | 26 |
| Included and coded | 20 |
| Reports without a recorded full-text decision | 6 |

Binary Cohen’s κ was 0.804, with Doubt coded as Include. The instrument is limited to the study methods and recorded results.

## Repository contents

- [Instrument provenance](SOFTWARE_PROVENANCE.md) and [citation information](CITATION.md).
- [Study methods, data and reproduction instructions](iso-study/README.md).
- `iso-study/data/` has public derived screening and charting data, coding rules, search strings and a workbook.
- `iso-study/protocol/` has public Supplements S1–S3 and the S4 reporting checklist.
- `iso-study/results/` has the PRISMA SVG/PDF, derived audit and citation summaries, and Figure 5 aggregate outputs.
- `iso-study/scripts/` has Python reproduction and figure-generation scripts.

The package can be hosted from the repository root using GitHub Pages. The original bibliographic exports and document-level citation counts are held with the private working materials. Exact search dates, OSF registration and author disclosures require confirmation. Confirm dataset version, contributor details and the applicable licences before deposit.
