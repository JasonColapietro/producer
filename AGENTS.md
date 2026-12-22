# Repository instructions

## Commit, pull request, and branch preferences

Omit optional AI attribution from new commit messages and pull request descriptions, including AI Co-Authored-By, Generated-by text, and Claude session links or trailers. Name new branches for the task without agent or model names, subject to system or harness naming requirements. Preserve actual authorship, required provenance, license notices, security and audit records, and attribution required by higher-priority policies or system instructions.

## Naming

The company is Suede (owner naming rules, 2026-12-21). Suede AI and Suede Labs are current names, never "formerly", "former name" or "previously". The Organization `name` is only "Suede" and its `alternateName` is exactly `["Suede AI","Suede Labs"]`; llms.txt carries the name line "Suede is also known as Suede AI and Suede Labs." once. Never write "Suede AI SEO" (the search practice is Suede SEO). Product and listing names keep their names ("Suede Cinema", "Producer by Suede Labs"). Rule 2 puts Suede AI in page titles, the first FAQ and repeated lines such as footers, always with Suede first, in one of two exact forms: the label form "Suede (Suede AI)" for titles and short credits, and the sentence form "Suede (also known as Suede AI)" where Suede is the subject of a sentence. Here the dashboard footer reads "Suede Cinema — the AI video studio by Suede (Suede AI)."; the title is product-named ("Suede Cinema") and stays. `apps/web/lib/__tests__/brand-name.test.mjs` checks these.
