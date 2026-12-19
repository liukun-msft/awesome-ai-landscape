<script setup lang="ts">
import { withBase } from "vitepress";

interface Project {
  name: string;
  slug: string;
  repo: string;
  category: string;
  subcategory?: string;
  type?: string;
  language?: string[];
  license?: string;
  pricing?: string;
  tags: string[];
  difficulty: string;
  status: string;
  review: string;
  best_for?: string;
  stars: number;
}

defineProps<{
  project: Project;
}>();

function formatStars(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return String(count);
}

function difficultyColor(d: string): string {
  if (d === "beginner") return "var(--vp-c-green-1)";
  if (d === "intermediate") return "var(--vp-c-yellow-1)";
  return "var(--vp-c-red-1)";
}

function typeBadge(t?: string): string {
  if (t === "commercial") return "Commercial";
  if (t === "open-weights") return "Open Weights";
  return "OSS";
}
</script>

<template>
  <a :href="withBase(`/projects/${project.slug}`)" class="project-card">
    <div class="card-header">
      <h3>{{ project.name }}</h3>
      <span
        class="stars"
        :class="{ commercial: project.type === 'commercial' }"
        v-if="project.stars > 0"
      >
        <template v-if="project.type === 'commercial'">Commercial</template>
        <template v-else>&#11088; {{ formatStars(project.stars) }}</template>
      </span>
    </div>
    <p class="review">{{ project.best_for || project.review.split('\n')[0] }}</p>
    <div class="card-meta" v-if="project.language && project.language.length">
      <span class="type-pill" :class="project.type || 'open-source'">{{ typeBadge(project.type) }}</span>
      <span v-for="lang in project.language.slice(0, 2)" :key="lang" class="lang-pill">
        {{ lang }}
      </span>
    </div>
    <div class="card-footer">
      <span
        class="difficulty"
        :style="{ color: difficultyColor(project.difficulty) }"
      >
        {{ project.difficulty }}
      </span>
      <div class="tags">
        <span v-for="tag in project.tags.slice(0, 3)" :key="tag" class="tag">
          {{ tag }}
        </span>
      </div>
    </div>
  </a>
</template>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 16px;
  text-decoration: none;
  color: inherit;
  background: var(--vp-c-bg);
  transition: border-color 0.2s, box-shadow 0.2s, transform 0.15s;
}

.project-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 8px;
}

.card-header h3 {
  margin: 0;
  font-size: 1.05em;
  line-height: 1.3;
}

.stars {
  font-size: 0.82em;
  color: var(--vp-c-text-2);
  white-space: nowrap;
  font-weight: 600;
}

.stars.commercial {
  padding: 1px 7px;
  border-radius: 8px;
  background: var(--vp-c-default-soft);
  font-weight: 500;
}

.review {
  font-size: 0.88em;
  color: var(--vp-c-text-2);
  margin: 0 0 12px;
  line-height: 1.5;
  flex: 1;
}

.card-meta {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.type-pill {
  font-size: 0.72em;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.type-pill.commercial {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}

.lang-pill {
  font-size: 0.72em;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--vp-c-divider);
}

.difficulty {
  font-size: 0.78em;
  font-weight: 600;
  text-transform: capitalize;
}

.tags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.tag {
  font-size: 0.72em;
  padding: 2px 7px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}
</style>
