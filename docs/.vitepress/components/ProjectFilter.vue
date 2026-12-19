<script setup lang="ts">
import { ref, computed } from "vue";
import allData from "../data.json";
import ProjectCard from "./ProjectCard.vue";

const props = defineProps<{
  category: string;
}>();

const search = ref("");
const selectedSubcategory = ref("all");
const selectedType = ref("all");
const selectedDifficulty = ref("all");
const sortBy = ref("stars");

const categoryInfo = computed(() =>
  (allData as any).categories.find((c: any) => c.id === props.category)
);

const subcategories = computed(() => categoryInfo.value?.subcategories || []);

const categoryProjects = computed(() =>
  (allData as any).projects.filter((p: any) => p.category === props.category)
);

const projects = computed(() => {
  let filtered = [...categoryProjects.value];

  if (selectedSubcategory.value !== "all") {
    filtered = filtered.filter((p: any) => p.subcategory === selectedSubcategory.value);
  }

  if (selectedType.value !== "all") {
    filtered = filtered.filter((p: any) => p.type === selectedType.value);
  }

  if (selectedDifficulty.value !== "all") {
    filtered = filtered.filter((p: any) => p.difficulty === selectedDifficulty.value);
  }

  if (search.value.trim()) {
    const q = search.value.trim().toLowerCase();
    filtered = filtered.filter(
      (p: any) =>
        p.name.toLowerCase().includes(q) ||
        (p.best_for || "").toLowerCase().includes(q) ||
        (p.review || "").toLowerCase().includes(q) ||
        (p.language || []).some((l: string) => l.toLowerCase().includes(q)) ||
        p.tags.some((t: string) => t.toLowerCase().includes(q))
    );
  }

  if (sortBy.value === "stars") {
    filtered.sort((a: any, b: any) => b.stars - a.stars);
  } else if (sortBy.value === "name") {
    filtered.sort((a: any, b: any) => a.name.localeCompare(b.name));
  }

  return filtered;
});

const hasActiveFilters = computed(
  () =>
    search.value.trim() !== "" ||
    selectedSubcategory.value !== "all" ||
    selectedType.value !== "all" ||
    selectedDifficulty.value !== "all"
);

function resetFilters() {
  search.value = "";
  selectedSubcategory.value = "all";
  selectedType.value = "all";
  selectedDifficulty.value = "all";
}

function subCount(subId: string): number {
  return categoryProjects.value.filter((p: any) => p.subcategory === subId).length;
}
</script>

<template>
  <div class="project-filter">
    <div v-if="subcategories.length > 0" class="sub-pills">
      <button
        :class="['sub-pill', { active: selectedSubcategory === 'all' }]"
        @click="selectedSubcategory = 'all'"
      >
        All ({{ categoryProjects.length }})
      </button>
      <button
        v-for="sub in subcategories"
        :key="sub.id"
        :class="['sub-pill', { active: selectedSubcategory === sub.id }]"
        @click="selectedSubcategory = sub.id"
      >
        {{ sub.name }} ({{ subCount(sub.id) }})
      </button>
    </div>

    <div class="controls">
      <input
        v-model="search"
        type="text"
        placeholder="Search by name, tag, language, or use case..."
        class="search-input"
      />
      <select v-model="selectedType" class="select">
        <option value="all">All types</option>
        <option value="open-source">Open Source</option>
        <option value="open-weights">Open Weights</option>
        <option value="commercial">Commercial</option>
      </select>
      <select v-model="selectedDifficulty" class="select">
        <option value="all">All levels</option>
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>
      <select v-model="sortBy" class="select">
        <option value="stars">Sort by stars</option>
        <option value="name">Sort by name</option>
      </select>
    </div>

    <div class="results-bar">
      <span>Showing <strong>{{ projects.length }}</strong> of {{ categoryProjects.length }} projects</span>
      <button v-if="hasActiveFilters" class="reset-btn" @click="resetFilters">
        Clear filters
      </button>
    </div>

    <div class="project-grid">
      <ProjectCard v-for="p in projects" :key="p.slug" :project="p" />
    </div>
    <p v-if="projects.length === 0" class="no-results">
      No projects match your filters.
      <button class="reset-inline" @click="resetFilters">Reset filters</button>
    </p>
  </div>
</template>

<style scoped>
.project-filter {
  margin-top: 20px;
}

.sub-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.sub-pill {
  padding: 5px 12px;
  border-radius: 16px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.84em;
  cursor: pointer;
  transition: all 0.15s;
}

.sub-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.sub-pill.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
  font-weight: 500;
}

.controls {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.search-input {
  flex: 1;
  min-width: 220px;
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.9em;
}

.select {
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.88em;
}

.results-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  font-size: 0.85em;
  color: var(--vp-c-text-2);
}

.reset-btn,
.reset-inline {
  background: none;
  border: none;
  color: var(--vp-c-brand-1);
  cursor: pointer;
  font-size: 0.9em;
  padding: 0;
  text-decoration: underline;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
}

.no-results {
  text-align: center;
  color: var(--vp-c-text-2);
  padding: 36px 16px;
}
</style>
