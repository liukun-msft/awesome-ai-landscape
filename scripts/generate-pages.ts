import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import { fileURLToPath } from "url";

// --- Types ---

interface Project {
  name: string;
  slug: string;
  repo: string;
  repo_note?: string;
  website?: string;
  category: string;
  subcategory: string;
  type: "open-source" | "open-weights" | "commercial";
  language: string[];
  license: string;
  pricing: "open-source" | "freemium" | "paid";
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  status: "active" | "maintained" | "stale" | "archived";
  review: string;
  pros: string[];
  cons: string[];
  best_for: string;
  avoid_when: string;
  use_cases: string[];
  related?: string[];
  last_verified?: string;
}

interface Subcategory {
  id: string;
  name: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  subcategories: Subcategory[];
}

interface PathStep {
  title: string;
  projects: string[];
  note: string;
}

interface LearningPath {
  id: string;
  name: string;
  description: string;
  difficulty: string;
  steps: PathStep[];
}

interface ComparisonColumn {
  key: string;
  label: string;
}

interface ComparisonVerdict {
  scenario: string;
  pick: string;
  reason: string;
}

interface Comparison {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  updated: string;
  projects: Array<{ slug: string; [key: string]: string }>;
  columns: ComparisonColumn[];
  verdicts: ComparisonVerdict[];
}

// --- Paths ---

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const DOCS_DIR = path.join(ROOT, "docs");
const PROJECTS_DATA_DIR = path.join(DATA_DIR, "projects");
const SITE_URL = "https://liukun-msft.github.io/awesome-ai-landscape";

// --- Helpers ---

function formatStars(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return String(count);
}

function escapeTableCell(text: string): string {
  return text.replace(/\|/g, "\\|").replace(/\n/g, " ").trim();
}

function typeLabel(type: Project["type"]): string {
  if (type === "open-source") return "Open Source";
  if (type === "open-weights") return "Open Weights";
  return "Commercial";
}

function pricingLabel(pricing: Project["pricing"]): string {
  if (pricing === "open-source") return "Free / Open Source";
  if (pricing === "freemium") return "Freemium";
  return "Paid / Usage-based";
}

function ensureCleanDir(dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith(".md")) {
      fs.unlinkSync(path.join(dir, f));
    }
  }
}

// --- Load data ---

function loadProjects(): Project[] {
  const files = fs
    .readdirSync(PROJECTS_DATA_DIR)
    .filter((f) => f.endsWith(".yaml"))
    .sort();
  return files.map((f) => {
    const content = fs.readFileSync(path.join(PROJECTS_DATA_DIR, f), "utf-8");
    return yaml.load(content) as Project;
  });
}

function loadCategories(): Category[] {
  const content = fs.readFileSync(path.join(DATA_DIR, "categories.yaml"), "utf-8");
  return (yaml.load(content) as { categories: Category[] }).categories;
}

function loadLearningPaths(): LearningPath[] {
  const content = fs.readFileSync(path.join(DATA_DIR, "learning-paths.yaml"), "utf-8");
  return (yaml.load(content) as { paths: LearningPath[] }).paths;
}

function loadComparisons(): Comparison[] {
  const filePath = path.join(DATA_DIR, "comparisons.yaml");
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf-8");
  return (yaml.load(content) as { comparisons: Comparison[] }).comparisons;
}

function loadStars(): Record<string, number> {
  const content = fs.readFileSync(path.join(DATA_DIR, "stars.json"), "utf-8");
  return JSON.parse(content);
}

// --- Validate ---

function validate(
  projects: Project[],
  categories: Category[],
  paths: LearningPath[],
  comparisons: Comparison[]
): void {
  const categoryMap = new Map(categories.map((c) => [c.id, c]));
  const slugs = new Set<string>();
  const validTypes = new Set(["open-source", "open-weights", "commercial"]);
  const validPricing = new Set(["open-source", "freemium", "paid"]);

  for (const p of projects) {
    if (!p.name || !p.slug || !p.repo || !p.category || !p.review) {
      throw new Error(`Project "${p.name || "unknown"}" is missing required core fields`);
    }
    const cat = categoryMap.get(p.category);
    if (!cat) {
      throw new Error(`Project "${p.slug}" has unknown category "${p.category}"`);
    }
    const subIds = new Set(cat.subcategories.map((s) => s.id));
    if (!p.subcategory || !subIds.has(p.subcategory)) {
      throw new Error(
        `Project "${p.slug}" has invalid subcategory "${p.subcategory}" for category "${p.category}"`
      );
    }
    if (!validTypes.has(p.type)) {
      throw new Error(`Project "${p.slug}" has invalid type "${p.type}"`);
    }
    if (!validPricing.has(p.pricing)) {
      throw new Error(`Project "${p.slug}" has invalid pricing "${p.pricing}"`);
    }
    if (!Array.isArray(p.language) || p.language.length === 0) {
      throw new Error(`Project "${p.slug}" must specify at least one language`);
    }
    if (!Array.isArray(p.pros) || p.pros.length === 0 || !Array.isArray(p.cons) || p.cons.length === 0) {
      throw new Error(`Project "${p.slug}" must include pros and cons`);
    }
    if (!p.best_for || !p.avoid_when) {
      throw new Error(`Project "${p.slug}" must include best_for and avoid_when`);
    }
    if (!Array.isArray(p.use_cases) || p.use_cases.length === 0) {
      throw new Error(`Project "${p.slug}" must specify at least one use_case`);
    }
    if (!Array.isArray(p.tags) || p.tags.length === 0) {
      throw new Error(`Project "${p.slug}" must specify at least one tag`);
    }
    if (slugs.has(p.slug)) {
      throw new Error(`Duplicate project slug: "${p.slug}"`);
    }
    slugs.add(p.slug);
  }

  for (const p of projects) {
    for (const rel of p.related || []) {
      if (!slugs.has(rel)) {
        throw new Error(`Project "${p.slug}" references unknown related project "${rel}"`);
      }
    }
  }

  for (const lp of paths) {
    for (const step of lp.steps) {
      for (const s of step.projects) {
        if (!slugs.has(s)) {
          throw new Error(`Learning path "${lp.id}" references unknown project "${s}"`);
        }
      }
    }
  }

  for (const comp of comparisons) {
    for (const row of comp.projects) {
      if (!slugs.has(row.slug)) {
        throw new Error(`Comparison "${comp.id}" references unknown project "${row.slug}"`);
      }
    }
    for (const v of comp.verdicts) {
      if (!slugs.has(v.pick)) {
        throw new Error(`Comparison "${comp.id}" verdict references unknown project "${v.pick}"`);
      }
    }
  }
}

// --- Generate pages ---

function generateProjectPages(
  projects: Project[],
  categories: Category[],
  stars: Record<string, number>
): void {
  const dir = path.join(DOCS_DIR, "projects");
  ensureCleanDir(dir);

  const projectMap = new Map(projects.map((p) => [p.slug, p]));
  const categoryMap = new Map(categories.map((c) => [c.id, c]));

  // Build symmetric related adjacency so every detail page shows both outgoing and incoming links
  const relatedMap = new Map<string, Set<string>>();
  for (const p of projects) relatedMap.set(p.slug, new Set());
  for (const p of projects) {
    for (const rel of p.related || []) {
      relatedMap.get(p.slug)!.add(rel);
      relatedMap.get(rel)?.add(p.slug);
    }
  }

  for (const p of projects) {
    const starCount = stars[p.slug] || 0;
    const cat = categoryMap.get(p.category)!;
    const sub = cat.subcategories.find((s) => s.id === p.subcategory);

    const relatedSlugs = Array.from(relatedMap.get(p.slug) || []).sort((a, b) => {
      return (stars[b] || 0) - (stars[a] || 0);
    });

    const relatedMd = relatedSlugs
      .map((slug) => {
        const rp = projectMap.get(slug)!;
        const rStars = stars[slug] ? ` (⭐ ${formatStars(stars[slug])})` : "";
        return `- **[${rp.name}](/projects/${slug})**${rStars} — ${rp.best_for}`;
      })
      .join("\n");

    const repoCell = p.repo_note
      ? `[${p.repo}](https://github.com/${p.repo}) *(${p.repo_note})*`
      : `[${p.repo}](https://github.com/${p.repo})`;

    const content = `---
title: "${p.name.replace(/"/g, '\\"')}"
description: "${p.best_for.replace(/"/g, '\\"')}"
---

<script setup>
import StarBadge from '../.vitepress/components/StarBadge.vue'
</script>

# ${p.name}

<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0 20px;">
  <StarBadge :count="${starCount}" type="${p.type}" ${p.repo_note ? `note="${p.repo_note.replace(/"/g, "&quot;")}"` : ""} />
  <span style="padding:2px 10px;border-radius:12px;background:var(--vp-c-brand-soft);color:var(--vp-c-brand-1);font-size:0.85em;font-weight:500;">${typeLabel(p.type)}</span>
  <span style="padding:2px 10px;border-radius:12px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-2);font-size:0.85em;">${p.license}</span>
</div>

| | |
|---|---|
| **Repository** | ${repoCell} |
| **Category** | [${cat.name}](/categories/${cat.id})${sub ? ` / ${sub.name}` : ""} |
| **Type & Pricing** | ${typeLabel(p.type)} · ${pricingLabel(p.pricing)} |
| **Languages** | ${p.language.map((l) => `\`${l}\``).join(" ")} |
| **License** | ${p.license} |
| **Difficulty** | ${p.difficulty} |
| **Status** | ${p.status}${p.last_verified ? ` *(verified ${p.last_verified})*` : ""} |
| **Tags** | ${p.tags.map((t) => `\`${t}\``).join(" ")} |
${p.website ? `| **Website** | [${p.website}](${p.website}) |` : ""}

## Opinionated Review

${p.review.trim()}

## Decision Guide

::: tip Best For
${p.best_for}
:::

::: warning Avoid When
${p.avoid_when}
:::

### Pros

${p.pros.map((item) => `- ✅ ${item}`).join("\n")}

### Cons & Trade-offs

${p.cons.map((item) => `- ⚠️ ${item}`).join("\n")}

## Use Cases

${p.use_cases.map((uc) => `- \`${uc}\``).join("\n")}

${relatedMd ? `## Related Projects\n\n${relatedMd}\n` : ""}`;

    fs.writeFileSync(path.join(dir, `${p.slug}.md`), content);
  }
}

function generateCategoryPages(categories: Category[], projects: Project[]): void {
  const dir = path.join(DOCS_DIR, "categories");
  ensureCleanDir(dir);

  for (const cat of categories) {
    const count = projects.filter((p) => p.category === cat.id).length;
    const content = `---
title: "${cat.name}"
description: "${cat.description}"
---

<script setup>
import ProjectFilter from '../.vitepress/components/ProjectFilter.vue'
</script>

# ${cat.name}

${cat.description} — **${count} curated projects** with opinionated reviews, pros/cons, and trade-offs.

<ProjectFilter category="${cat.id}" />
`;
    fs.writeFileSync(path.join(dir, `${cat.id}.md`), content);
  }
}

function generatePathPages(paths: LearningPath[]): void {
  const dir = path.join(DOCS_DIR, "paths");
  ensureCleanDir(dir);

  for (const lp of paths) {
    const stepsJson = JSON.stringify(lp.steps, null, 2);
    const content = `---
title: "${lp.name}"
description: "${lp.description}"
---

<script setup>
import LearningPath from '../.vitepress/components/LearningPath.vue'
const steps = ${stepsJson}
</script>

# ${lp.name}

<p style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
  <span style="padding:3px 12px;border-radius:12px;background:var(--vp-c-brand-soft);color:var(--vp-c-brand-1);font-size:0.85em;font-weight:600;text-transform:capitalize;">${lp.difficulty}</span>
  <a href="/awesome-ai-landscape/landscape/?path=${lp.id}" style="font-size:0.9em;">🗺️ View this path on the Ecosystem Map →</a>
</p>

${lp.description}

<LearningPath :steps="steps" />
`;
    fs.writeFileSync(path.join(dir, `${lp.id}.md`), content);
  }
}

function generateComparisonPages(
  comparisons: Comparison[],
  projects: Project[],
  stars: Record<string, number>
): void {
  const dir = path.join(DOCS_DIR, "comparisons");
  ensureCleanDir(dir);

  const projectMap = new Map(projects.map((p) => [p.slug, p]));

  // Index page
  const cards = comparisons
    .map((c) => {
      const names = c.projects.map((r) => projectMap.get(r.slug)!.name).join(" · ");
      return `### [${c.title}](/comparisons/${c.id})\n\n${c.summary.trim()}\n\n**Compared:** ${names}\n`;
    })
    .join("\n---\n\n");

  const indexContent = `---
title: "Side-by-Side Comparisons"
description: "Opinionated technical comparisons across AI coding agents, agent frameworks, vector databases, and LLM serving engines."
---

# Side-by-Side Comparisons

Cut through marketing claims with direct, opinionated architecture comparisons and clear "when to pick what" verdicts.

${cards}
`;
  fs.writeFileSync(path.join(dir, "index.md"), indexContent);

  // Individual comparison pages
  for (const c of comparisons) {
    const headers = ["Project", "Stars / Type", ...c.columns.map((col) => col.label)];
    const sep = headers.map(() => "---");

    const rows = c.projects.map((row) => {
      const p = projectMap.get(row.slug)!;
      const starText =
        p.type === "commercial"
          ? `Commercial${stars[p.slug] ? ` (${formatStars(stars[p.slug])}★ repo)` : ""}`
          : `⭐ ${formatStars(stars[p.slug] || 0)} (${typeLabel(p.type)})`;
      const cells = [
        `**[${p.name}](/projects/${p.slug})**`,
        starText,
        ...c.columns.map((col) => escapeTableCell(row[col.key] || "—")),
      ];
      return `| ${cells.join(" | ")} |`;
    });

    const verdictsMd = c.verdicts
      .map((v) => {
        const pick = projectMap.get(v.pick)!;
        return `::: tip ${v.scenario} → ${pick.name}\n${v.reason} — [Read full ${pick.name} review →](/projects/${pick.slug})\n:::`;
      })
      .join("\n\n");

    const pageContent = `---
title: "${c.title}"
description: "${c.subtitle}"
---

# ${c.title}

*${c.subtitle} · Last updated ${c.updated}*

${c.summary.trim()}

## Comparison Matrix

| ${headers.join(" | ")} |
| ${sep.join(" | ")} |
${rows.join("\n")}

## Quick Verdicts

${verdictsMd}

---

👉 Still undecided? Try the interactive **[3-Step Stack Recommender](/recommender/)** or explore how these tools connect in the **[Ecosystem Map](/landscape/)**.
`;
    fs.writeFileSync(path.join(dir, `${c.id}.md`), pageContent);
  }
}

function generateDataJson(
  projects: Project[],
  categories: Category[],
  paths: LearningPath[],
  comparisons: Comparison[],
  stars: Record<string, number>
): void {
  const data = {
    projects: projects.map((p) => ({
      ...p,
      stars: stars[p.slug] || 0,
    })),
    categories,
    paths,
    comparisons: comparisons.map((c) => ({
      id: c.id,
      title: c.title,
      subtitle: c.subtitle,
      projectSlugs: c.projects.map((r) => r.slug),
    })),
  };
  const outPath = path.join(DOCS_DIR, ".vitepress", "data.json");
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2));
}

function syncReadmeProjectsTable(
  projects: Project[],
  categories: Category[],
  stars: Record<string, number>
): void {
  const readmePath = path.join(ROOT, "README.md");
  if (!fs.existsSync(readmePath)) return;
  const readme = fs.readFileSync(readmePath, "utf-8");
  const startMarker = "<!-- PROJECTS_TABLE_START -->";
  const endMarker = "<!-- PROJECTS_TABLE_END -->";

  if (!readme.includes(startMarker) || !readme.includes(endMarker)) {
    return;
  }

  const sections = categories.map((cat) => {
    const catProjects = projects
      .filter((p) => p.category === cat.id)
      .sort((a, b) => (stars[b.slug] || 0) - (stars[a.slug] || 0));

    const rows = catProjects.map((p) => {
      const starDisplay =
        p.type === "commercial"
          ? `Commercial`
          : `⭐ ${formatStars(stars[p.slug] || 0)}`;
      const langDisplay = p.language.slice(0, 2).join(", ");
      const bestFor = escapeTableCell(p.best_for);
      return `| **[${p.name}](${SITE_URL}/projects/${p.slug})** ([repo](https://github.com/${p.repo})) | ${starDisplay} | ${langDisplay} | ${bestFor} |`;
    });

    return `<details${cat.id === "mcp" || cat.id === "agent" ? " open" : ""}>
<summary><strong>${cat.name}</strong> (${catProjects.length} projects) — ${cat.description}</summary>

| Project | Stars / Type | Stack | Best For |
|---|---|---|---|
${rows.join("\n")}

</details>`;
  });

  const block = `${startMarker}\n${sections.join("\n\n")}\n${endMarker}`;
  const updated = readme.replace(
    new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`),
    block
  );

  if (updated !== readme) {
    fs.writeFileSync(readmePath, updated);
    console.log("Synced README.md project directory table.");
  }
}

// --- Main ---

function main(): void {
  console.log("Loading data...");
  const projects = loadProjects();
  const categories = loadCategories();
  const paths = loadLearningPaths();
  const comparisons = loadComparisons();
  const stars = loadStars();

  console.log(
    `Found ${projects.length} projects, ${categories.length} categories, ${paths.length} paths, ${comparisons.length} comparisons`
  );

  console.log("Validating...");
  validate(projects, categories, paths, comparisons);

  console.log("Generating project pages...");
  generateProjectPages(projects, categories, stars);

  console.log("Generating category pages...");
  generateCategoryPages(categories, projects);

  console.log("Generating learning path pages...");
  generatePathPages(paths);

  console.log("Generating comparison pages...");
  generateComparisonPages(comparisons, projects, stars);

  console.log("Generating data.json...");
  generateDataJson(projects, categories, paths, comparisons, stars);

  syncReadmeProjectsTable(projects, categories, stars);

  console.log("Done!");
}

main();
