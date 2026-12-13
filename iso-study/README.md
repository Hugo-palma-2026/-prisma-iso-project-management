# ISO project management alignment review reproducibility files

The final manuscript studies literature that names ISO 21500, ISO 21502 or ISO 10006 and reports or discusses organizational project management alignment. The core searches covered 2020–2026. The Lens query is fielded to title and abstract and the Scopus query includes keywords. Exact search dates and OSF registration remain unverified in the supplied files.

## Inputs and outputs

| File | Contents |
|---|---|
| `data/search_strategies.csv` | Full Scopus and Lens core queries from Supplement S1. |
| `data/pre_screening_counts.csv` | Source-specific counts from the final flow. Eligible counts are calculated before duplicate removal. |
| `data/screening_decisions.csv` | All 96 unique records with local ID, database, year, DOI where available, batch, reviewer decisions, consensus, stored exclusion reason and derived full-text status. A reason stored for a Doubt record does not count toward the 70 exclusions. |
| `data/included_document_coding.csv` | Study-generated binary validity evidence and domain codes for the 20 included documents. |
| `data/domain_codebook.csv`, `data/coding_rules.csv` | Operational definition for each of the ten domains and the coding rules. |
| `data/ISO_Review_Public_Workbook.xlsx` | Editable copy of the public study data, aggregate domain coverage and an Excel chart. |
| `results/iso_review_summary.json` | Recalculated selection, agreement, validity evidence and domain coverage results. |
| `results/iso_prisma_2020_flow.svg`, `results/iso_prisma_2020_flow.pdf` | Editable vector flow diagram and print version. |
| `protocol/Supplements_S1-S3_Public.docx`, `protocol/S4_PRISMA_2020_Reporting_Checklist.docx` | Public search, coding and record-level appendices and a checklist cross-referenced to the supplied manuscript. |

## Reproduce the public results

From the repository root, use Python 3.9 or later. The script uses the Python standard library.

```sh
python iso-study/scripts/reproduce_iso.py --output reproduced
```

This command checks the selection accounting against the screening and coding data, recalculates binary Cohen’s κ and its interval using the original workbook formula, tallies validity evidence and domain coverage, and regenerates the flow SVG. The reported κ is 0.804 (SE 0.072, 95% CI 0.663–0.944), with Doubt recoded as Include. Calibration κ was 0.600, below the 0.70 threshold. No repeat calibration is recorded. The flow shows six reports without a separately recorded full-text decision (R006, R012, R029, R084, R088 and R094).

If you can access authorized copies of the original 81- and 254-record exports, use:

```sh
python iso-study/scripts/reproduce_iso.py --scopus /path/to/Scopus_RQVF.csv --lens /path/to/lens_RQVF.csv --output reproduced
```

The raw check verifies counts by source and stage. It applies document type, Scopus-only language and period filters before deduplication, retaining the Scopus record for a cross-source match. An export-specific detail is that the Lens type gate accepts `journal article` and `conference proceedings article`, and passes missing-type records to the period check. It excludes the single Lens record labelled `review` as a standalone value, yielding 68 Lens type exclusions. The 56 missing-type records outside the eligible dated window stay in the separate reason group reported by the manuscript. No raw export values are written into the output. The public script covers the documented core flow, screening agreement and charting summaries. The aggregate citation summary is [available as JSON](results/iso_citation_summary.json). To recalculate the principal citation results from an authorized copy of the original workbook, install openpyxl and run:

```sh
python -m pip install openpyxl
python iso-study/scripts/reproduce_citation_summary.py   --workbook /path/to/Editable_Tables_and_Figures_VF.xlsx   --output reproduced/iso_citation_summary.json
```

The script outputs aggregate results. It uses a fixed reconstruction seed for the Monte Carlo permutation test because the original seed was unavailable. The release scripts cover the primary citation associations, rather than every analysis in the manuscript.

## Regenerate manuscript Figures 4 and 5

With a copy of the authorized working workbook (either the original or the revised workbook), use Python with `matplotlib` and `openpyxl` installed.

```sh
python iso-study/scripts/generate_figures_4_5.py --workbook /path/to/Editable_Tables_and_Figures_ISO_Updated.xlsx --output figures
```

Figure 4 orders the 20 included rows by descending domain count and then by ascending record ID. Figure 5 groups citations into 0, 1, 2–5, 6–10 and ≥11. Each series uses its own denominator (96 screened records and 20 included documents). Labels above bars give the record counts. The generator exports PNG at 720 dpi and vector SVG and PDF. Figure 4 contains per-document citation counts and should stay with the authorized manuscript materials. Figure 5 uses aggregate counts and is included in the public release.

## Browser mirror of the pre-screening verification

The [English PRISMA Automatic instrument](../index.html) is adapted from the study’s supplied `prisma-automatico.html`. It reproduces the pre-screening accounting from the core exports and presents the fixed reviewer log. It generates explicit audit outputs for imported files and document outputs for the archived review.
