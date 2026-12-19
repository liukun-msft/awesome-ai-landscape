<script setup lang="ts">
import { withBase } from "vitepress";
import allData from "../data.json";

interface Step {
  title: string;
  projects: string[];
  note: string;
}

defineProps<{
  steps: Step[];
}>();

const projectMap = new Map((allData as any).projects.map((p: any) => [p.slug, p]));

function getProject(slug: string): any {
  return projectMap.get(slug);
}

function formatStars(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return String(count);
}
</script>

<template>
  <div class="learning-path">
    <div v-for="(step, i) in steps" :key="i" class="step">
      <div class="step-indicator">
        <div class="step-number">{{ i + 1 }}</div>
        <div v-if="i < steps.length - 1" class="step-line"></div>
      </div>
      <div class="step-content">
        <h3>Step {{ i + 1 }}: {{ step.title }}</h3>
        <p class="step-note">{{ step.note }}</p>
        <div class="step-projects" v-if="step.projects.length > 0">
          <a
            v-for="slug in step.projects"
            :key="slug"
            :href="withBase(`/projects/${slug}`)"
            class="step-project-card"
            :title="getProject(slug)?.best_for || ''"
          >
            <span class="proj-name">{{ getProject(slug)?.name || slug }}</span>
            <span class="proj-meta" v-if="getProject(slug)">
              <template v-if="getProject(slug).type === 'commercial'">Commercial</template>
              <template v-else>⭐ {{ formatStars(getProject(slug).stars) }}</template>
            </span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.learning-path {
  margin: 28px 0;
}

.step {
  display: flex;
  gap: 16px;
}

.step-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 38px;
}

.step-number {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.95em;
  flex-shrink: 0;
}

.step-line {
  width: 2px;
  flex: 1;
  background: var(--vp-c-divider);
  margin: 6px 0;
}

.step-content {
  flex: 1;
  padding-bottom: 28px;
}

.step-content h3 {
  margin: 6px 0 8px;
  font-size: 1.15em;
}

.step-note {
  font-size: 0.93em;
  color: var(--vp-c-text-2);
  margin: 0 0 12px;
  line-height: 1.6;
}

.step-projects {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.step-project-card {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.86em;
  text-decoration: none;
  transition: all 0.15s;
}

.step-project-card:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.proj-name {
  font-weight: 600;
}

.proj-meta {
  font-size: 0.82em;
  color: var(--vp-c-text-2);
}
</style>
