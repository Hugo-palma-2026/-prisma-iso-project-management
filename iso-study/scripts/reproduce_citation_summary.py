#!/usr/bin/env python3
"""Derive aggregate citation results from the original private coding workbook."""
import argparse
import json
import random
from collections import Counter
from itertools import groupby
from operator import itemgetter
from pathlib import Path
from statistics import correlation, mean, median


def ranks(values):
    result = [0.0] * len(values)
    position = 1
    ordered = sorted(enumerate(values), key=itemgetter(1))
    for _, group in groupby(ordered, key=itemgetter(1)):
        tied = list(group)
        average = position + (len(tied) - 1) / 2
        for index, _ in tied:
            result[index] = average
        position += len(tied)
    return result


def summarize(workbook, permutations, seed):
    from openpyxl import load_workbook

    source = load_workbook(workbook, read_only=True, data_only=True)
    try:
        rows = [row for row in source["Coding"].iter_rows(min_row=2, values_only=True) if row[5] == 1]
    finally:
        source.close()
    if len(rows) != 20 or len({r[0] for r in rows}) != 20:
        raise ValueError("Expected the 20 distinct included rows from the final coding workbook.")
    citations = [int(row[4]) for row in rows]
    vei = [sum(row[6:10]) for row in rows]
    breadth = [sum(row[10:20]) for row in rows]
    citation_ranks = ranks(citations)
    evidence_ranks = ranks(vei)
    observed = correlation(citation_ranks, evidence_ranks)
    rng = random.Random(seed)
    extreme = 0
    for _ in range(permutations):
        rng.shuffle(evidence_ranks)
        if abs(correlation(citation_ranks, evidence_ranks)) >= abs(observed) - 1e-12:
            extreme += 1
    positive = Counter(row[1] for row, count in zip(rows, citations) if count > 0)
    return {
        "included_documents": len(rows),
        "documents_cited": sum(positive.values()),
        "documents_cited_by_database": dict(sorted(positive.items())),
        "citations_total": sum(citations),
        "median_citations": median(citations),
        "mean_validity_evidence_index": mean(vei),
        "spearman_citations_vs_validity": observed,
        "spearman_citations_vs_domain_breadth": correlation(citation_ranks, ranks(breadth)),
        "citation_validity_permutation_p": (extreme + 1) / (permutations + 1),
        "permutations": permutations,
        "reconstruction_seed": seed,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--workbook", type=Path, required=True, help="Original private editable tables workbook")
    parser.add_argument("--output", type=Path, required=True, help="Aggregate JSON output")
    parser.add_argument("--permutations", type=int, default=100000)
    parser.add_argument("--seed", type=int, default=20261212)
    args = parser.parse_args()
    if args.permutations < 1:
        parser.error("--permutations must be positive.")
    result = summarize(args.workbook, args.permutations, args.seed)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(f"Spearman's rho: {result['spearman_citations_vs_validity']:.3f}")


if __name__ == "__main__":
    main()
