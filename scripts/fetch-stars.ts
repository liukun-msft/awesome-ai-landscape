import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const PROJECTS_DIR = path.join(ROOT, "data", "projects");
const STARS_PATH = path.join(ROOT, "data", "stars.json");

interface ProjectMinimal {
  slug: string;
  repo: string;
}

async function main(): Promise<void> {
  const existing: Record<string, number> = fs.existsSync(STARS_PATH)
    ? JSON.parse(fs.readFileSync(STARS_PATH, "utf-8"))
    : {};

  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".yaml"))
    .sort();

  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "awesome-ai-landscape-bot",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const nextStars: Record<string, number> = {};
  let updated = 0;
  let fallback = 0;

  for (const f of files) {
    const project = yaml.load(
      fs.readFileSync(path.join(PROJECTS_DIR, f), "utf-8")
    ) as ProjectMinimal;

    try {
      const res = await fetch(`https://api.github.com/repos/${project.repo}`, {
        headers,
      });
      if (res.ok) {
        const data = (await res.json()) as { stargazers_count: number };
        nextStars[project.slug] = data.stargazers_count;
        updated++;
        continue;
      }
      console.warn(
        `[warn] ${project.slug} (${project.repo}): HTTP ${res.status}, keeping cached value`
      );
    } catch (err) {
      console.warn(
        `[warn] ${project.slug} (${project.repo}): ${(err as Error).message}, keeping cached value`
      );
    }

    if (typeof existing[project.slug] === "number") {
      nextStars[project.slug] = existing[project.slug];
      fallback++;
    }
  }

  const sorted = Object.fromEntries(
    Object.entries(nextStars).sort(([a], [b]) => a.localeCompare(b))
  );
  fs.writeFileSync(STARS_PATH, JSON.stringify(sorted, null, 2) + "\n");
  console.log(
    `Star counts synced: ${updated} live, ${fallback} cached fallback (${files.length} projects total).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
