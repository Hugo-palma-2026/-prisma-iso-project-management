"use strict";

const select = id => document.getElementById(id);

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function metric(list, name, value) {
  const group = element("div");
  group.append(element("dt", name), element("dd", String(value)));
  list.append(group);
}

function makeTable(headers, rows) {
  const table = element("table");
  const header = table.createTHead().insertRow();
  for (const title of headers) {
    const th = element("th", title);
    th.scope = "col";
    header.append(th);
  }
  const body = table.createTBody();
  for (const values of rows) {
    const row = body.insertRow();
    const first = element("th", values[0]);
    first.scope = "row";
    row.append(first);
    for (const value of values.slice(1)) row.insertCell().textContent = value;
  }
  return table;
}

function stageRows(byDatabase) {
  return IsoPrisma.STAGES.map(([key, name]) => {
    const counts = IsoPrisma.DATABASES.map(source => byDatabase[source][key]);
    return [name, ...counts, counts.reduce((a, b) => a + b, 0)];
  });
}

function csv(rows) {
  return rows.map(row => row.map(value => '"' + String(value).replaceAll('"', '""') + '"').join(",")).join("\n") + "\n";
}

function save(name, contents, mime) {
  const url = URL.createObjectURL(new Blob([contents], {type: mime + ";charset=utf-8"}));
  const anchor = element("a");
  anchor.href = url;
  anchor.download = name;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function importedType(record) {
  if (record.header.includes("Document Type") && record.header.includes("Year")) return "Scopus";
  if (record.header.includes("Publication Type") && record.header.includes("Publication Year")) return "Lens";
  throw new Error("Choose an original Scopus or Lens CSV export with the database-specific header.");
}

function initImport(source) {
  const files = {Scopus: null, Lens: null};
  const form = select("verify");
  const button = form.querySelector('button[type="submit"]');
  const status = select("verification");
  const panel = select("audit-panel");
  const differences = select("differences");
  const headers = ["Stage", ...IsoPrisma.DATABASES, "Total"];
  let imported = null;
  let update = 0;

  function clearAudit() {
    imported = null;
    panel.hidden = true;
    differences.hidden = true;
  }

  function list() {
    select("selected-files").textContent = IsoPrisma.DATABASES.map(
      database => database + ": " + (files[database]?.name ?? "No file selected")
    ).join(" · ");
  }

  for (const database of IsoPrisma.DATABASES) {
    const input = select(database.toLowerCase());
    input.addEventListener("change", () => {
      update++;
      clearAudit();
      files[database] = input.files[0] || null;
      status.textContent = "";
      list();
    });
  }
  async function receive(supplied) {
    if (!supplied.length) return;
    const current = ++update;
    const incoming = {};
    try {
      for (const file of supplied) {
        const type = importedType(IsoPrisma.parseCsv(await file.text()));
        if (incoming[type]) throw new Error("Choose only one CSV file per database.");
        incoming[type] = file;
      }
      if (current !== update) return;
      for (const database of Object.keys(incoming)) {
        files[database] = incoming[database];
        select(database.toLowerCase()).value = "";
      }
      clearAudit();
      status.textContent = "";
      list();
    } catch (error) {
      if (current === update) status.textContent = error.message;
    }
  }

  const drop = select("drop");
  const picker = select("picker");
  drop.addEventListener("click", () => picker.click());
  picker.addEventListener("change", () => {
    receive(Array.from(picker.files));
    picker.value = "";
  });
  drop.addEventListener("dragover", event => { event.preventDefault(); drop.classList.add("on"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("on"));
  drop.addEventListener("drop", event => {
    event.preventDefault();
    drop.classList.remove("on");
    receive(Array.from(event.dataTransfer.files));
  });
  select("clear").addEventListener("click", () => {
    update++;
    form.reset();
    for (const database of IsoPrisma.DATABASES) files[database] = null;
    clearAudit();
    status.textContent = "";
    list();
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const current = update;
    const input = {...files};
    button.disabled = true;
    clearAudit();
    try {
      if (!input.Scopus || !input.Lens) throw new Error("Select both original core CSV exports.");
      const [scopus, lens] = await Promise.all(IsoPrisma.DATABASES.map(database => input[database].text()));
      if (current !== update) return;
      const calculated = IsoPrisma.auditExports(scopus, lens);
      const mismatch = [];
      for (const database of IsoPrisma.DATABASES) {
        for (const [key, stage] of IsoPrisma.STAGES) {
          const expected = source[database][key];
          const actual = calculated[database][key];
          if (expected !== actual) mismatch.push(`${database} · ${stage} · archived ${expected}, imported ${actual}`);
        }
      }
      imported = stageRows(calculated);
      select("imported-counts").replaceChildren(makeTable(headers, imported));
      panel.hidden = false;
      status.textContent = mismatch.length ?
        "The imported counts differ from the archived review. Manual decisions below are from the original review." :
        "Both exports reproduce all eight pre-screening stage counts for Scopus and Lens.";
      differences.textContent = mismatch.join("\n");
      differences.hidden = !mismatch.length;
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
  select("download-import").addEventListener("click", () => {
    if (imported) save("iso_imported_pre_screening_counts.csv", csv([headers, ...imported]), "text/csv");
  });
  list();
}

function initStudy() {
  const {audit, screening, coding, queries, flow} = ISO_REVIEW_DATA;
  const source = audit.identification;
  const declared = audit.screening;
  const archivedAgreement = audit.agreement.all_records;
  const stats = IsoPrisma.screeningSummary(IsoPrisma.parseCsv(screening).records, IsoPrisma.parseCsv(coding).records);
  if (source.total.manual_screening !== stats.recordsScreened ||
      declared.reports_sought !== stats.reportsSought ||
      declared.excluded !== stats.excluded || declared.included !== stats.included ||
      declared.reports_without_full_text_decision.join() !== stats.unresolved.join() ||
      Math.abs(archivedAgreement.kappa - stats.kappa) > 1e-10) {
    throw new Error("The archived counts, screening decisions and coding files are inconsistent.");
  }
  for (const [key, value] of [
    ["Identified", source.total.identified], ["Duplicates", source.total.duplicates],
    ["Screened by reviewers", stats.recordsScreened], ["Reports sought", stats.reportsSought],
    ["Without full-text decision", stats.unresolved.length], ["Included", stats.included]
  ]) metric(select("headline"), key, value);
  for (const [key, value] of [
    ["Cohen’s κ", stats.kappa.toFixed(3)], ["Standard error", stats.se.toFixed(3)],
    ["95% confidence interval", stats.ci.map(point => point.toFixed(3)).join("–")],
    ["Observed agreement", `${(100 * stats.observed).toFixed(1)}%`]
  ]) metric(select("agreement"), key, value);
  select("agreement-table").append(makeTable(["Reviewer 1", "Reviewer 2 include", "Reviewer 2 exclude"], [
    ["Include", archivedAgreement.both_include, archivedAgreement.r1_only],
    ["Exclude", archivedAgreement.r2_only, archivedAgreement.both_exclude]
  ]));
  select("counts").append(makeTable(["Stage", ...IsoPrisma.DATABASES, "Total"], stageRows(source.by_database)));

  const decisions = select("decisions");
  decisions.append(element("h3", `Reasons for ${stats.excluded} title and abstract exclusions`));
  const reasons = element("ul");
  for (const [reason, count] of stats.reasons) reasons.append(element("li", `${reason} (n = ${count})`));
  decisions.append(reasons);
  decisions.append(element("h3", "Full-text report accounting"));
  decisions.append(element("p", `${declared.reports_not_retrieved_recorded} reports recorded as not retrieved. ${stats.included} reports assessed and coded. ${declared.reports_excluded_after_full_text_recorded} full-text exclusions recorded.`));
  decisions.append(element("p", `Reports without a recorded full-text decision: ${stats.unresolved.join(", ")}.`));

  const queryRows = IsoPrisma.parseCsv(queries).records;
  for (const row of queryRows) {
    select("queries").append(element("h3", `${row.database} (${row.interface})`), element("pre", row.search_query));
  }
  const report = [
    ["Study scope", "Project management alignment with ISO 21500, ISO 21502 and ISO 10006 in organisations, 2020–2026."],
    ["Search and pre-screening", `The core searches identified ${source.total.identified} records (Scopus ${source.by_database.Scopus.identified}, Lens ${source.by_database.Lens.identified}). Document type, Scopus language and publication period filters preceded duplicate removal. ${source.total.duplicates} duplicates were removed by DOI or normalised title and year.`],
    ["Screening and full text", `${stats.recordsScreened} unique records were independently screened by two reviewers. They excluded ${stats.excluded} at title and abstract, sought ${stats.reportsSought} reports and assessed and coded ${stats.included}. ${stats.unresolved.length} reports had no recorded full-text decision. ${declared.reports_not_retrieved_recorded} were recorded as not retrieved, and ${declared.reports_excluded_after_full_text_recorded} full-text exclusions were recorded.`],
    ["Agreement", `Cohen’s κ was ${stats.kappa.toFixed(3)} with Doubt coded as Include (95% CI ${stats.ci.map(n => n.toFixed(3)).join("–")}).`],
    ["Coding and analysis", "The review charts ten project-management domains and scores reported validity evidence for content, construct, reliability and criterion validity (IEV, 0–4). Citation and domain coverage analyses follow the manuscript."],
    ["Registration and disclosures", "Exact database search dates, OSF registration details and author declarations require confirmation. See the execution-aligned protocol and Supplements S1–S4."]
  ];
  const summary = select("pro");
  for (const [heading, content] of report) summary.append(element("h3", heading), element("p", content));
  const title = "PRISMA Study Summary | ISO 21500 and ISO 10006";
  select("fw").innerHTML = flow;
  select("download-flow").onclick = () => save("iso_prisma_2020_flow.svg", flow, "image/svg+xml");
  select("download-log").onclick = () => save("iso_screening_decisions.csv", screening, "text/csv");
  select("download-audit").onclick = () => save("iso_review_audit.json", JSON.stringify(audit, null, 2), "application/json");
  select("download-coding").onclick = () => save("iso_included_document_coding.csv", coding, "text/csv");
  select("download-report").onclick = () => {
    const queryContent = select("queries").innerHTML;
    save("iso_prisma_study_summary.html", `<!doctype html><html lang="en"><meta charset="utf-8"><title>${title}</title><style>body{font:16px/1.5 system-ui;max-width:1000px;margin:2rem auto;padding:0 1rem}pre{white-space:pre-wrap}svg{max-width:100%;height:auto}</style><h1>${title}</h1>${summary.innerHTML}<h2>Exact query strings</h2>${queryContent}<h2>PRISMA flow</h2>${flow}</html>`, "text/html");
  };
  select("download-text").onclick = () => save("iso_prisma_study_summary.md",
    "# " + title + "\n\n" + report.map(([h, p]) => `## ${h}\n\n${p}`).join("\n\n") +
    "\n\n## Exact query strings\n\n" + queryRows.map(row => `### ${row.database}\n\n${row.search_query}`).join("\n\n") + "\n",
    "text/markdown");
  initImport(source.by_database);
}

try {
  initStudy();
} catch (error) {
  select("error").hidden = false;
  select("error").textContent = error.message;
}
