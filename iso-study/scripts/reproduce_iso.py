#!/usr/bin/env python3
"""Reproduce the ISO study's reported selection flow and agreement from archived inputs."""
import argparse
import csv
import json
import math
import re
import unicodedata
from collections import Counter
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ("Scopus", "Lens")
STAGES = (
    "identified", "ineligible_document_type", "ineligible_language",
    "outside_2020_2026", "missing_lens_type_outside_period", "eligible_before_deduplication",
    "duplicates", "manual_screening",
)


def read_csv(path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def normalize_title(title):
    text = unicodedata.normalize("NFKD", title.casefold())
    return re.sub(r"[^a-z0-9]", "", text)


def normalize_doi(value):
    return re.sub(r"^https?://(?:dx\.)?doi\.org/|^doi:\s*", "", value.strip().casefold())


def reproduce_import(scopus, lens):
    """Apply the source-specific filters before matching eligible records, Scopus first."""
    counts = {source: dict.fromkeys(STAGES, 0) for source in SOURCES}
    seen_dois = set()
    seen_titles = set()
    for source, path in zip(SOURCES, (scopus, lens)):
        scopus_source = source == "Scopus"
        allowed_types = (
            {"article", "review", "conference paper"}
            if scopus_source else {"journal article", "conference proceedings article", ""}
        )
        year_field = "Year" if scopus_source else "Publication Year"
        type_field = "Document Type" if scopus_source else "Publication Type"
        summary = counts[source]
        for row in read_csv(path):
            summary["identified"] += 1
            year_text = row[year_field].strip()
            year = int(year_text) if year_text else None
            doc_type = row[type_field].strip().casefold()
            in_period = year is not None and 2020 <= year <= 2026
            if doc_type not in allowed_types:
                summary["ineligible_document_type"] += 1
                continue
            if scopus_source and row["Language of Original Document"].strip().casefold() not in {"english", "spanish"}:
                summary["ineligible_language"] += 1
                continue
            if not in_period:
                stage = "missing_lens_type_outside_period" if not scopus_source and not doc_type else "outside_2020_2026"
                summary[stage] += 1
                continue
            summary["eligible_before_deduplication"] += 1
            doi = normalize_doi(row["DOI"])
            title_key = (normalize_title(row["Title"]), year)
            if (doi and doi in seen_dois) or (title_key[0] and title_key in seen_titles):
                summary["duplicates"] += 1
                continue
            if doi:
                seen_dois.add(doi)
            if title_key[0]:
                seen_titles.add(title_key)
            summary["manual_screening"] += 1
    return counts


def agreement(rows):
    include = {"Include", "Doubt"}
    pairs = Counter((row["reviewer_1"] in include, row["reviewer_2"] in include) for row in rows)
    a, b, c, d = (pairs[pair] for pair in ((True, True), (True, False), (False, True), (False, False)))
    n = len(rows)
    observed = (a + d) / n
    expected = ((a + b) * (a + c) + (c + d) * (b + d)) / n**2
    kappa = (observed - expected) / (1 - expected)
    # This standard error mirrors the formula in the supplied screening workbook.
    se = math.sqrt(observed * (1 - observed) / (n * (1 - expected)**2))
    return {"n": n, "both_include": a, "r1_only": b, "r2_only": c, "both_exclude": d,
            "observed_agreement": observed, "expected_agreement": expected, "kappa": kappa,
            "standard_error": se, "ci95": [kappa - 1.96 * se, kappa + 1.96 * se],
            "pabak": 2 * observed - 1}


def wilson_interval(successes, n):
    z = 1.959963984540054
    p = successes / n
    denominator = 1 + z**2 / n
    center = (p + z**2 / (2 * n)) / denominator
    radius = z * math.sqrt(p * (1 - p) / n + z**2 / (4 * n**2)) / denominator
    return [max(0, center - radius), min(1, center + radius)]


def summarize(pre, screen, coding):
    by_source = {source: {row["stage"]: int(row[source.lower()]) for row in pre} for source in SOURCES}
    total = {stage: sum(by_source[source][stage] for source in SOURCES) for stage in STAGES}
    assert all(
        sum(counts[stage] for stage in STAGES[1:5]) + counts["eligible_before_deduplication"] == counts["identified"]
        and counts["eligible_before_deduplication"] - counts["duplicates"] == counts["manual_screening"]
        for counts in by_source.values()
    )
    reported = Counter(row["consensus"] for row in screen)
    unresolved = [row["record_id"] for row in screen if row["consensus"] == "Doubt"]
    excluded = Counter(row["exclusion_reason"] or "Reason not recorded" for row in screen if row["consensus"] == "Exclude")
    assert set(row["record_id"] for row in coding) == {row["record_id"] for row in screen if row["consensus"] == "Include"}
    assert len(screen) == total["manual_screening"] == sum(reported.values())
    assert len(coding) == reported["Include"] and sum(excluded.values()) == reported["Exclude"]
    assert Counter(row["database"] for row in screen) == {source: by_source[source]["manual_screening"] for source in SOURCES}
    validity = ("content", "construct", "reliability", "criterion")
    domains = [key for key in coding[0] if key.startswith("d") and key[1:2].isdigit()]
    index_values = Counter(sum(int(row[key]) for key in validity) for row in coding)
    domain_results = {}
    for key in domains:
        count = sum(int(row[key]) for row in coding)
        domain_results[key] = {"n": count, "percent": 100 * count / len(coding),
                               "wilson_ci95": wilson_interval(count, len(coding))}
    return {
        "identification": {"by_database": by_source, "total": total},
        "screening": {"records_screened": len(screen), "excluded": reported["Exclude"],
                      "exclusion_reasons": dict(excluded.most_common()),
                      "reports_sought": reported["Include"] + reported["Doubt"],
                      "reports_not_retrieved_recorded": 0, "reports_assessed_and_coded": len(coding),
                      "reports_excluded_after_full_text_recorded": 0,
                      "reports_without_full_text_decision": unresolved, "included": len(coding)},
        "agreement": {"all_records": agreement(screen),
                      **{batch: agreement([row for row in screen if row["batch"] == batch])
                         for batch in sorted({row["batch"] for row in screen})}},
        "charting": {"included_by_database": dict(Counter(row["database"] for row in coding)),
                    "validity_counts": {key: sum(int(row[key]) for row in coding) for key in validity},
                    "validity_index_distribution": dict(sorted(index_values.items())),
                    "domain_coverage": domain_results},
    }


def render_flow(results):
    t = results["identification"]["total"]
    s = results["screening"]
    by_database = results["identification"]["by_database"]
    automated = sum(t[key] for key in ("ineligible_document_type", "ineligible_language", "outside_2020_2026"))
    columns = (
        ([f"Records identified from databases (n = {t['identified']})",
          *[f"{source} (n = {by_database[source]['identified']})" for source in SOURCES]],
         [f"Duplicates removed (n = {t['duplicates']})",
          f"Marked ineligible by automation (n = {automated})",
          f"Document type = {t['ineligible_document_type']}, language = {t['ineligible_language']}, period = {t['outside_2020_2026']}",
          f"Removed for other reasons (n = {t['missing_lens_type_outside_period']})", "Lens records outside the period with missing type"]),
        ([f"Records screened (n = {s['records_screened']})"],
         [f"Records excluded (n = {s['excluded']})", *[f"{reason} (n = {n})" for reason, n in s["exclusion_reasons"].items()]]),
        ([f"Reports sought for retrieval (n = {s['reports_sought']})"],
         [f"Reports not retrieved (n = {s['reports_not_retrieved_recorded']} recorded)",
          f"Reports without a recorded full-text decision (n = {len(s['reports_without_full_text_decision'])})"]),
        ([f"Reports assessed and coded (n = {s['reports_assessed_and_coded']})"],
         [f"Reports excluded after full-text assessment (n = {s['reports_excluded_after_full_text_recorded']})"]),
        ([f"Documents included (n = {s['included']})"], []),
    )
    body = []
    previous_bottom = None
    y = 58
    for left, right in columns:
        heights = []
        for x, width, rows in ((25, 390, left), (460, 490, right)):
            if not rows:
                continue
            height = 24 + len(rows) * 23
            heights.append(height)
            body.append(f'<rect x="{x}" y="{y}" width="{width}" height="{height}" rx="6" fill="#f6f9fd" stroke="#234669"/>')
            for index, row in enumerate(rows):
                weight = "bold" if index == 0 else "normal"
                body.append(f'<text x="{x + 14}" y="{y + 27 + 23 * index}" font-weight="{weight}">{escape(row)}</text>')
        if right:
            body.append(f'<path d="M415 {y + 23}H456" class="arrow"/>')
        if previous_bottom is not None:
            body.append(f'<path d="M220 {previous_bottom}V{y - 4}" class="arrow"/>')
        previous_bottom = y + heights[0]
        y += max(heights) + 24
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="975" height="{y}" viewBox="0 0 975 {y}" role="img" aria-labelledby="flow-title" font-family="Arial,sans-serif" font-size="15" fill="#162d45">
<title id="flow-title">PRISMA 2020 flow for the ISO project management alignment review</title>
<style>.arrow{{fill:none;stroke:#234669;stroke-width:1.5;marker-end:url(#arrow)}}</style>
<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#234669"/></marker></defs>
<rect width="975" height="{y}" fill="#fff"/>
<text x="25" y="33" font-size="21" font-weight="bold">PRISMA 2020 flow for the ISO alignment review</text>
{chr(10).join(body)}
</svg>
"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--scopus", type=Path, help="Private core Scopus CSV")
    parser.add_argument("--lens", type=Path, help="Private core Lens CSV")
    parser.add_argument("--output", type=Path, required=True, help="Output directory")
    args = parser.parse_args()
    if (args.scopus is None) != (args.lens is None):
        parser.error("Provide both --scopus and --lens, or omit both.")
    data = ROOT / "data"
    pre = read_csv(data / "pre_screening_counts.csv")
    screen = read_csv(data / "screening_decisions.csv")
    coding = read_csv(data / "included_document_coding.csv")
    results = summarize(pre, screen, coding)
    if args.scopus is not None:
        actual = reproduce_import(args.scopus, args.lens)
        if actual != results["identification"]["by_database"]:
            raise SystemExit("Source exports differ from the archived stage counts. Observed: " + json.dumps(actual))
        print("Verified private exports against the archived pre-screening stage counts.")
    args.output.mkdir(parents=True, exist_ok=True)
    (args.output / "iso_review_summary.json").write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")
    (args.output / "iso_prisma_2020_flow.svg").write_text(render_flow(results), encoding="utf-8")
    print(f"Verified {len(screen)} screening decisions and {len(coding)} included records.")
    print(f"Cohen's kappa: {results['agreement']['all_records']['kappa']:.3f}")


if __name__ == "__main__":
    main()
