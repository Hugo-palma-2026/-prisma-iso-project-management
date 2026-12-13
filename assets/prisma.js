"use strict";

const IsoPrisma = (() => {
  const DATABASES = ["Scopus", "Lens"];
  const STAGES = [
    ["identified", "Identified in database exports"],
    ["ineligible_document_type", "Ineligible document type"],
    ["ineligible_language", "Ineligible language"],
    ["outside_2020_2026", "Outside the publication period"],
    ["missing_lens_type_outside_period", "Lens records with missing type outside the period"],
    ["eligible_before_deduplication", "Eligible before deduplication"],
    ["duplicates", "Duplicates removed"],
    ["manual_screening", "Records for manual screening"]
  ];

  function parseCsv(text) {
    const clean = text.replace(/^\uFEFF/, "");
    const rows = [];
    let row = [];
    let value = "";
    let quoted = false;
    for (let i = 0; i < clean.length; i++) {
      const c = clean[i];
      if (quoted) {
        if (c === '"' && clean[i + 1] === '"') {
          value += '"';
          i++;
        } else if (c === '"') {
          quoted = false;
        } else {
          value += c;
        }
      } else if (c === '"' && value === "") {
        quoted = true;
      } else if (c === ",") {
        row.push(value);
        value = "";
      } else if (c === "\n" || c === "\r") {
        row.push(value);
        if (row.some(cell => cell.trim() !== "")) rows.push(row);
        row = [];
        value = "";
        if (c === "\r" && clean[i + 1] === "\n") i++;
      } else {
        value += c;
      }
    }
    if (quoted) throw new Error("Unterminated quoted field in CSV.");
    row.push(value);
    if (row.some(cell => cell.trim() !== "")) rows.push(row);
    if (!rows.length) throw new Error("The CSV file is empty.");
    const header = rows.shift().map(value => value.trim());
    return { header, records: rows.map((values, i) => {
      if (values.length !== header.length) throw new Error(`CSV row ${i + 2} does not match the header.`);
      return Object.fromEntries(header.map((column, j) => [column, values[j]]));
    }) };
  }

  function auditExports(scopusCsv, lensCsv) {
    const sources = [scopusCsv, lensCsv];
    const seenDoi = new Set();
    const seenTitles = new Set();
    const byDatabase = {};
    DATABASES.forEach((database, index) => {
      const scopus = database === "Scopus";
      const yearField = scopus ? "Year" : "Publication Year";
      const typeField = scopus ? "Document Type" : "Publication Type";
      const lang = "Language of Original Document";
      const allowed = scopus ? ["article", "review", "conference paper"] :
        ["journal article", "conference proceedings article", ""];
      const required = ["DOI", "Title", yearField, typeField, ...(scopus ? [lang] : [])];
      const {header, records} = parseCsv(sources[index]);
      if (!required.every(field => header.includes(field))) {
        throw new Error(`Select a ${database} core export with fields ${required.join(", ")}.`);
      }
      const count = Object.fromEntries(STAGES.map(([key]) => [key, 0]));
      byDatabase[database] = count;
      for (const record of records) {
        count.identified++;
        const type = record[typeField].trim().toLowerCase();
        const yearText = record[yearField].trim();
        if (yearText && !/^\d{4}$/.test(yearText)) throw new Error(`Invalid publication year in ${database}.`);
        const year = Number(yearText);
        if (!allowed.includes(type)) {
          count.ineligible_document_type++;
          continue;
        }
        if (scopus && !["english", "spanish"].includes(record[lang].trim().toLowerCase())) {
          count.ineligible_language++;
          continue;
        }
        if (year < 2020 || year > 2026) {
          const stage = !scopus && !type ? "missing_lens_type_outside_period" : "outside_2020_2026";
          count[stage]++;
          continue;
        }
        count.eligible_before_deduplication++;
        const doi = record.DOI.trim().toLowerCase().replace(/^https?:\/\/(?:dx\.)?doi\.org\/|^doi:\s*/, "");
        const title = record.Title.toLowerCase().replace(/ß/g, "ss").normalize("NFKD").replace(/[^a-z0-9]/g, "");
        const titleYear = `${title}:${year}`;
        if ((doi && seenDoi.has(doi)) || (title && seenTitles.has(titleYear))) {
          count.duplicates++;
          continue;
        }
        if (doi) seenDoi.add(doi);
        if (title) seenTitles.add(titleYear);
        count.manual_screening++;
      }
    });
    return byDatabase;
  }

  function screeningSummary(screening, coding) {
    const included = screening.filter(row => row.consensus === "Include");
    const unresolved = screening.filter(row => row.consensus === "Doubt").map(row => row.record_id);
    const excluded = screening.filter(row => row.consensus === "Exclude");
    const codes = new Set(coding.map(row => row.record_id));
    if (included.length !== codes.size || included.some(row => !codes.has(row.record_id)) ||
        new Set(screening.map(row => row.record_id)).size !== screening.length ||
        included.length + unresolved.length + excluded.length !== screening.length) {
      throw new Error("The screening decisions and coding records are inconsistent.");
    }
    const reasons = new Map();
    const ratings = [0, 0, 0, 0];
    for (const row of excluded) {
      const reason = row.exclusion_reason || "Reason not recorded";
      reasons.set(reason, (reasons.get(reason) || 0) + 1);
    }
    for (const row of screening) {
      if (![row.reviewer_1, row.reviewer_2].every(rating => ["Include", "Doubt", "Exclude"].includes(rating))) {
        throw new Error("The screening file includes an unsupported reviewer decision.");
      }
      const firstIncludes = row.reviewer_1 !== "Exclude";
      const secondIncludes = row.reviewer_2 !== "Exclude";
      ratings[(firstIncludes ? 0 : 2) + (secondIncludes ? 0 : 1)]++;
    }
    const [a, b, c, d] = ratings;
    const n = screening.length;
    const observed = (a + d) / n;
    const chance = ((a + b) * (a + c) + (c + d) * (b + d)) / (n * n);
    const kappa = (observed - chance) / (1 - chance);
    const se = Math.sqrt(observed * (1 - observed) / (n * (1 - chance) ** 2));
    return {
      recordsScreened: n, excluded: excluded.length, included: included.length,
      reportsSought: included.length + unresolved.length,
      unresolved, reasons: [...reasons.entries()].sort((left, right) => right[1] - left[1]),
      kappa, se, observed, ci: [kappa - 1.96 * se, kappa + 1.96 * se]
    };
  }

  return {DATABASES, STAGES, parseCsv, auditExports, screeningSummary};
})();
