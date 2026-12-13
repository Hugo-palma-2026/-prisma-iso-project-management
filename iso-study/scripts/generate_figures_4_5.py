#!/usr/bin/env python3
"""Export manuscript Figures 4 and 5 from the original ISO coding workbook."""
import argparse
import csv
import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Patch, Rectangle
from matplotlib.ticker import MultipleLocator, PercentFormatter
from openpyxl import load_workbook

CITATION_CLASSES = (
    ("0", 0, 0), ("1", 1, 1), ("2–5", 2, 5), ("6–10", 6, 10), ("≥11", 11, None),
)
ADDRESSED = "#254c74"
NOT_ADDRESSED = "#eef2f6"
INK = "#152b40"
SCREENED = "#8995a2"


def inputs(path):
    workbook = load_workbook(path, read_only=True, data_only=True)
    try:
        if "Figure 4 Sort Keys" in workbook.sheetnames:
            label_values = (row[2] for row in workbook["Figure 4 Sort Keys"].iter_rows(
                min_row=2, values_only=True))
        else:
            label_values = (row[0] for row in workbook["Figure Data"].iter_rows(
                min_row=47, max_row=66, values_only=True))
        labels = {}
        for label in label_values:
            if isinstance(label, str) and label.startswith("R"):
                labels[label.split(maxsplit=1)[0]] = " ".join(label.split())
        domains = [row[1] for row in workbook["T1 Domains"].iter_rows(min_row=2, values_only=True)]
        rows = [row for row in workbook["Coding"].iter_rows(min_row=2, values_only=True)
                if isinstance(row[0], str) and len(row[0]) == 4
                and row[0].startswith("R") and row[0][1:].isdigit()]
    finally:
        workbook.close()
    if len(rows) != 96 or len({row[0] for row in rows}) != 96:
        raise ValueError("The final coding workbook must have 96 unique screened records.")
    if any(type(row[4]) is not int or row[4] < 0 or row[5] not in (0, 1) for row in rows):
        raise ValueError("Each screened record needs a nonnegative citation count and a binary inclusion flag.")
    included = [row for row in rows if row[5] == 1]
    if len(included) != 20 or len(domains) != 10:
        raise ValueError("The final coding workbook must have 20 included records and ten domains.")
    if any(value not in (0, 1) for row in included for value in row[6:20]):
        raise ValueError("The included records need binary codes for all domains and validity evidence types.")
    included.sort(key=lambda row: (-sum(row[10:20]), row[0]))
    matrix = [{"id": row[0], "label": labels.get(row[0], row[0]), "domains": row[10:20],
               "iev": sum(row[6:10]), "citations": row[4]} for row in included]
    distribution = []
    for label, lower, upper in CITATION_CLASSES:
        def count(records):
            return sum(row[4] >= lower and (upper is None or row[4] <= upper) for row in records)
        distribution.append({"class": label, "screened": count(rows), "included": count(included)})
    return domains, matrix, distribution


def figure4(domains, matrix):
    fig = plt.figure(figsize=(5.9, 6.25), facecolor="white")
    ax = fig.add_axes([.01, .115, .98, .86])
    ax.set_xlim(0, 16.9)
    ax.set_ylim(20.6, -1.6)
    ax.axis("off")
    ax.text(.08, -.66, "Included document", weight="bold", fontsize=10, color=INK, va="center")
    x_domains = 6.10
    for index in range(len(domains)):
        ax.text(x_domains + index * .79, -.66, f"D{index + 1}", ha="center", va="center",
                weight="bold", fontsize=9.5, color=INK)
    for x, title in ((14.55, "IEV"), (16.05, "Cit.")):
        ax.text(x, -.66, title, ha="center", va="center", weight="bold", fontsize=9.5, color=INK)
    ax.hlines(-.14, 0, 16.8, colors="#a0aebb", linewidth=.7)
    previous_total = None
    for y, row in enumerate(matrix, 1):
        total = sum(row["domains"])
        if previous_total is not None and previous_total != total:
            ax.hlines(y - 1.0, 0, 16.8, colors="#cfd8e1", linewidth=.65)
        previous_total = total
        center = y - .5
        ax.text(.08, center, row["label"], va="center", fontsize=8.7, color=INK)
        for index, covered in enumerate(row["domains"]):
            x = x_domains + index * .79
            ax.add_patch(Rectangle((x - .34, center - .34), .68, .68,
                                   facecolor=ADDRESSED if covered else NOT_ADDRESSED,
                                   edgecolor="#d3dde7" if not covered else ADDRESSED, linewidth=.35))
        for x, value in ((14.55, row["iev"]), (16.05, row["citations"])):
            ax.text(x, center, str(value), ha="center", va="center", fontsize=9, color=INK)
    ax.legend(handles=[Patch(facecolor=ADDRESSED, label="Addressed"),
                       Patch(facecolor=NOT_ADDRESSED, edgecolor="#d3dde7", label="Unaddressed")],
              loc="upper left", bbox_to_anchor=(0, .013), frameon=False, ncol=2,
              borderaxespad=0, fontsize=8.5, handlelength=1.15)
    fig.text(.014, .052, "D1 Governance  ·  D2 Business case  ·  D3 Life cycle  ·  D4 Integrated planning", fontsize=8.0, color=INK)
    fig.text(.014, .030, "D5 Resources  ·  D6 Stakeholders  ·  D7 Risks  ·  D8 Control", fontsize=8.0, color=INK)
    fig.text(.014, .008, "D9 Organisational change  ·  D10 Benefits", fontsize=8.0, color=INK)
    return fig


def figure5(distribution):
    fig, ax = plt.subplots(figsize=(5.9, 3.48), facecolor="white")
    fig.subplots_adjust(left=.13, right=.985, top=.95, bottom=.19)
    x = list(range(len(distribution)))
    width = .33
    for offset, key, total, color, label in (
        (-width / 2, "screened", 96, SCREENED, "Screened records (n = 96)"),
        ( width / 2, "included", 20, ADDRESSED, "Included documents (n = 20)"),
    ):
        counts = [row[key] for row in distribution]
        bars = ax.bar([i + offset for i in x], [count / total for count in counts],
                      width=width, color=color, label=label, zorder=3)
        ax.bar_label(bars, labels=[str(n) for n in counts], padding=3, fontsize=9.4, color=INK)
    ax.set(xticks=x, xticklabels=[row["class"] for row in distribution],
           ylabel="Share of records (%)", xlabel="Citations received", ylim=(0, .82))
    ax.yaxis.set_major_locator(MultipleLocator(.1))
    ax.yaxis.set_major_formatter(PercentFormatter(xmax=1, decimals=0, symbol=""))
    ax.grid(axis="y", color="#d8e0e8", linewidth=.6, zorder=0)
    ax.tick_params(axis="both", colors=INK, labelsize=9.5, length=3, width=.6)
    ax.spines[["top", "right"]].set_visible(False)
    ax.spines[["bottom", "left"]].set_color("#718497")
    ax.spines[["bottom", "left"]].set_linewidth(.65)
    ax.xaxis.label.set_color(INK)
    ax.yaxis.label.set_color(INK)
    ax.legend(loc="upper right", frameon=False, fontsize=9.2, handlelength=1.35)
    return fig


def write_figure(fig, output, name):
    for ext in ("png", "pdf", "svg"):
        kwargs = {"dpi": 720} if ext == "png" else {}
        fig.savefig(output / f"{name}.{ext}", facecolor="white", **kwargs)
    plt.close(fig)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--workbook", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()
    domains, matrix, distribution = inputs(args.workbook)
    args.output.mkdir(parents=True, exist_ok=True)
    plt.rcParams.update({"font.family": "DejaVu Sans", "pdf.fonttype": 42, "svg.fonttype": "path"})
    write_figure(figure4(domains, matrix), args.output, "Figure_4_Domain_Coverage_Matrix")
    write_figure(figure5(distribution), args.output, "Figure_5_Citation_Distribution")
    (args.output / "figure_5_aggregate_counts.json").write_text(
        json.dumps(distribution, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    with (args.output / "figure_5_aggregate_counts.csv").open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=["class", "screened", "included"])
        writer.writeheader()
        writer.writerows(distribution)


if __name__ == "__main__":
    main()
