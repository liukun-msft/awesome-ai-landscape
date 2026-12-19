<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from "vue";
import { withBase } from "vitepress";
import allData from "../data.json";

const svgRef = ref<SVGSVGElement | null>(null);
const selectedCategory = ref("all");
const selectedPathId = ref("none");
const searchQuery = ref("");
const activeProject = ref<any | null>(null);
const tooltip = ref<{ show: boolean; x: number; y: number; project: any | null }>({
  show: false,
  x: 0,
  y: 0,
  project: null,
});

const isMounted = ref(false);
let simulation: any = null;
let svgSelection: any = null;
let zoomBehavior: any = null;
let nodeSelection: any = null;
let linkSelection: any = null;
let labelSelection: any = null;
let adjacencyMap = new Map<string, Set<string>>();
let graphNodes: any[] = [];
let lastWidth = 0;
let resizeTimer: ReturnType<typeof setTimeout> | null = null;

const categoryColors: Record<string, string> = {
  llm: "#d97706",
  framework: "#5672cd",
  agent: "#0d9488",
  mcp: "#7c6aef",
  skill: "#db2777",
  infra: "#0284c7",
};

const categories = (allData as any).categories || [];
const learningPaths = (allData as any).paths || [];
const projectMap = new Map((allData as any).projects.map((p: any) => [p.slug, p]));

const filteredProjects = computed(() => {
  if (selectedCategory.value === "all") return (allData as any).projects;
  return (allData as any).projects.filter((p: any) => p.category === selectedCategory.value);
});

const highlightedPathSlugs = computed<Set<string>>(() => {
  if (selectedPathId.value === "none") return new Set();
  const lp = learningPaths.find((p: any) => p.id === selectedPathId.value);
  if (!lp) return new Set();
  const set = new Set<string>();
  for (const step of lp.steps) {
    for (const s of step.projects) set.add(s);
  }
  return set;
});

const activePathInfo = computed(() =>
  learningPaths.find((p: any) => p.id === selectedPathId.value) || null
);

const searchMatches = computed<Set<string>>(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return new Set();
  return new Set(
    filteredProjects.value
      .filter(
        (p: any) =>
          p.name.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q) ||
          p.tags.some((t: string) => t.toLowerCase().includes(q))
      )
      .map((p: any) => p.slug)
  );
});

const activeRelatedProjects = computed(() => {
  if (!activeProject.value) return [];
  const neighbors = adjacencyMap.get(activeProject.value.slug) || new Set();
  return Array.from(neighbors)
    .map((slug) => projectMap.get(slug))
    .filter(Boolean)
    .sort((a: any, b: any) => b.stars - a.stars);
});

function nodeRadius(p: any): number {
  if (p.type === "commercial") {
    return Math.max(15, Math.min(24, Math.log10((p.stars || 25000) + 1) * 4.5));
  }
  return Math.max(9, Math.min(28, Math.log10((p.stars || 100) + 1) * 5.2));
}

function formatStars(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return String(count);
}

function getCategoryName(id: string): string {
  return categories.find((c: any) => c.id === id)?.name || id;
}

function applyHighlight(hoveredSlug: string | null = null) {
  if (!nodeSelection || !linkSelection || !labelSelection) return;

  const focusSlug = hoveredSlug || activeProject.value?.slug || null;
  const hasSearch = searchQuery.value.trim().length > 0;
  const hasPath = selectedPathId.value !== "none";

  let highlightedNodes: Set<string> | null = null;
  if (focusSlug) {
    highlightedNodes = new Set([focusSlug, ...(adjacencyMap.get(focusSlug) || [])]);
  } else if (hasSearch) {
    highlightedNodes = searchMatches.value;
  } else if (hasPath) {
    highlightedNodes = highlightedPathSlugs.value;
  }

  nodeSelection
    .transition()
    .duration(150)
    .attr("opacity", (d: any) => {
      if (!highlightedNodes) return 1;
      return highlightedNodes.has(d.slug) ? 1 : 0.16;
    })
    .attr("stroke-width", (d: any) => {
      if (d.slug === focusSlug) return 3.5;
      if (highlightedNodes && highlightedNodes.has(d.slug)) return 2.5;
      return 1.5;
    });

  labelSelection
    .transition()
    .duration(150)
    .attr("opacity", (d: any) => {
      if (!highlightedNodes) return 0.9;
      return highlightedNodes.has(d.slug) ? 1 : 0.14;
    })
    .attr("font-weight", (d: any) => (d.slug === focusSlug ? "700" : "500"));

  linkSelection
    .transition()
    .duration(150)
    .attr("stroke-opacity", (d: any) => {
      const s = typeof d.source === "object" ? d.source.slug : d.source;
      const t = typeof d.target === "object" ? d.target.slug : d.target;
      if (focusSlug) {
        return s === focusSlug || t === focusSlug ? 0.9 : 0.06;
      }
      if (highlightedNodes) {
        return highlightedNodes.has(s) && highlightedNodes.has(t) ? 0.85 : 0.07;
      }
      return 0.45;
    })
    .attr("stroke-width", (d: any) => {
      const s = typeof d.source === "object" ? d.source.slug : d.source;
      const t = typeof d.target === "object" ? d.target.slug : d.target;
      if (focusSlug && (s === focusSlug || t === focusSlug)) return 2.4;
      if (highlightedNodes && highlightedNodes.has(s) && highlightedNodes.has(t)) return 2.2;
      return 1.3;
    });
}

async function focusNode(slug: string) {
  const proj = projectMap.get(slug);
  if (!proj) return;
  activeProject.value = proj;
  applyHighlight(null);

  const d = graphNodes.find((n) => n.slug === slug);
  if (d && svgSelection && zoomBehavior && svgRef.value) {
    const d3 = await import("d3");
    const width = svgRef.value.clientWidth || 900;
    const height = 640;
    const scale = 1.5;
    const tx = width / 2 - d.x * scale;
    const ty = height / 2 - d.y * scale;
    svgSelection
      .transition()
      .duration(400)
      .call(zoomBehavior.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
  }
}

async function zoomBy(factor: number) {
  if (!svgSelection || !zoomBehavior) return;
  svgSelection.transition().duration(250).call(zoomBehavior.scaleBy, factor);
}

async function resetZoom() {
  if (!svgSelection || !zoomBehavior) return;
  const d3 = await import("d3");
  svgSelection.transition().duration(300).call(zoomBehavior.transform, d3.zoomIdentity);
}

function positionTooltip(event: MouseEvent, d: any) {
  const pad = 16;
  const tipWidth = 290;
  const tipHeight = 135;
  const x =
    event.clientX + pad + tipWidth > window.innerWidth
      ? Math.max(8, event.clientX - tipWidth - pad)
      : event.clientX + pad;
  const y =
    event.clientY + pad + tipHeight > window.innerHeight
      ? Math.max(8, event.clientY - tipHeight - pad)
      : event.clientY + pad;
  tooltip.value = { show: true, x, y, project: d };
}

async function buildGraph() {
  if (!svgRef.value || !isMounted.value) return;

  simulation?.stop();
  const d3 = await import("d3");

  const svg = d3.select(svgRef.value);
  svg.selectAll("*").remove();

  const width = svgRef.value.clientWidth || 900;
  const height = 640;
  lastWidth = width;

  const slugSet = new Set(filteredProjects.value.map((p: any) => p.slug));
  const nodes = filteredProjects.value.map((p: any) => ({ ...p }));
  graphNodes = nodes;

  // Deduplicate undirected edges properly regardless of alphabetical slug order
  const edgeKeys = new Set<string>();
  const links: Array<{ source: string; target: string }> = [];
  adjacencyMap = new Map();
  for (const p of nodes) adjacencyMap.set(p.slug, new Set());

  for (const p of filteredProjects.value as any[]) {
    for (const r of p.related || []) {
      if (!slugSet.has(r) || p.slug === r) continue;
      const [a, b] = p.slug < r ? [p.slug, r] : [r, p.slug];
      const key = `${a}--${b}`;
      if (!edgeKeys.has(key)) {
        edgeKeys.add(key);
        links.push({ source: a, target: b });
        adjacencyMap.get(a)?.add(b);
        adjacencyMap.get(b)?.add(a);
      }
    }
  }

  const g = svg.append("g");

  zoomBehavior = d3
    .zoom<SVGSVGElement, unknown>()
    .scaleExtent([0.35, 3.5])
    .on("zoom", (event: any) => g.attr("transform", event.transform));

  svgSelection = svg;
  svg.call(zoomBehavior);

  svg.on("click", (event: MouseEvent) => {
    if (event.target === svgRef.value) {
      activeProject.value = null;
      applyHighlight(null);
    }
  });

  linkSelection = g
    .append("g")
    .selectAll("line")
    .data(links)
    .join("line")
    .attr("stroke", "var(--vp-c-text-3)")
    .attr("stroke-width", 1.3)
    .attr("stroke-opacity", 0.45);

  nodeSelection = g
    .append("g")
    .selectAll("circle")
    .data(nodes, (d: any) => d.slug)
    .join("circle")
    .attr("r", (d: any) => nodeRadius(d))
    .attr("fill", (d: any) => categoryColors[d.category] || "#999")
    .attr("stroke", "var(--vp-c-bg)")
    .attr("stroke-width", 1.5)
    .attr("cursor", "pointer")
    .call(
      d3
        .drag<SVGCircleElement, any>()
        .on("start", (event: any, d: any) => {
          if (!event.active) simulation?.alphaTarget(0.25).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event: any, d: any) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event: any, d: any) => {
          if (!event.active) simulation?.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        })
    );

  nodeSelection
    .on("mouseenter", (event: MouseEvent, d: any) => {
      positionTooltip(event, d);
      applyHighlight(d.slug);
    })
    .on("mousemove", (event: MouseEvent, d: any) => {
      positionTooltip(event, d);
    })
    .on("mouseleave", () => {
      tooltip.value.show = false;
      applyHighlight(null);
    })
    .on("click", (event: MouseEvent, d: any) => {
      event.stopPropagation();
      tooltip.value.show = false;
      activeProject.value = d;
      applyHighlight(null);
    });

  labelSelection = g
    .append("g")
    .selectAll("text")
    .data(nodes, (d: any) => d.slug)
    .join("text")
    .text((d: any) => d.name)
    .attr("font-size", "11px")
    .attr("font-weight", "500")
    .attr("fill", "var(--vp-c-text-1)")
    .attr("text-anchor", "middle")
    .attr("dy", (d: any) => nodeRadius(d) + 13)
    .attr("pointer-events", "none");

  simulation = d3
    .forceSimulation(nodes)
    .force(
      "link",
      d3
        .forceLink(links)
        .id((d: any) => d.slug)
        .distance(88)
    )
    .force("charge", d3.forceManyBody().strength(-240))
    .force("center", d3.forceCenter(width / 2, height / 2))
    .force("x", d3.forceX(width / 2).strength(0.05))
    .force("y", d3.forceY(height / 2).strength(0.05))
    .force(
      "collision",
      d3.forceCollide().radius((d: any) => nodeRadius(d) + 14)
    )
    .on("tick", () => {
      linkSelection
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);
      nodeSelection.attr("cx", (d: any) => d.x).attr("cy", (d: any) => d.y);
      labelSelection.attr("x", (d: any) => d.x).attr("y", (d: any) => d.y);
    });

  applyHighlight(null);
}

function handleResize() {
  if (!svgRef.value) return;
  const nextWidth = svgRef.value.clientWidth;
  if (Math.abs(nextWidth - lastWidth) < 24) return;
  if (resizeTimer) clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => buildGraph(), 200);
}

onMounted(() => {
  isMounted.value = true;
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const pathParam = params.get("path");
    if (pathParam && learningPaths.some((lp: any) => lp.id === pathParam)) {
      selectedPathId.value = pathParam;
    }
  }
  buildGraph();
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  simulation?.stop();
  if (resizeTimer) clearTimeout(resizeTimer);
  window.removeEventListener("resize", handleResize);
});

watch(selectedCategory, () => {
  activeProject.value = null;
  buildGraph();
});

watch([selectedPathId, searchQuery], () => {
  if (selectedPathId.value !== "none" && selectedCategory.value !== "all") {
    selectedCategory.value = "all";
    return;
  }
  applyHighlight(null);
});
</script>

<template>
  <div class="ecosystem-map-container">
    <div class="toolbar">
      <div class="map-controls">
        <button
          :class="['cat-btn', { active: selectedCategory === 'all' }]"
          @click="selectedCategory = 'all'"
        >
          All ({{ (allData as any).projects.length }})
        </button>
        <button
          v-for="cat in categories"
          :key="cat.id"
          :class="['cat-btn', { active: selectedCategory === cat.id }]"
          @click="selectedCategory = cat.id"
        >
          <span class="btn-dot" :style="{ background: categoryColors[cat.id] }"></span>
          {{ cat.name }}
        </button>
      </div>

      <div class="secondary-controls">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Find node (e.g. FastMCP, LangGraph, Qdrant)..."
          class="map-search"
        />
        <select v-model="selectedPathId" class="path-select">
          <option value="none">Highlight Learning Path: None</option>
          <option v-for="lp in learningPaths" :key="lp.id" :value="lp.id">
            Path: {{ lp.name }}
          </option>
        </select>
        <div class="zoom-group">
          <button class="zoom-btn" @click="zoomBy(1.3)" title="Zoom in">+</button>
          <button class="zoom-btn" @click="zoomBy(0.75)" title="Zoom out">−</button>
          <button class="zoom-btn reset" @click="resetZoom" title="Reset view">Reset</button>
        </div>
      </div>
    </div>

    <div v-if="activePathInfo" class="path-banner">
      <div>
        <strong>Highlighted Path: {{ activePathInfo.name }}</strong>
        <span> — {{ activePathInfo.description }}</span>
      </div>
      <div class="path-banner-actions">
        <a :href="withBase(`/paths/${activePathInfo.id}`)" class="banner-link">Open Step-by-Step Guide →</a>
        <button class="banner-clear" @click="selectedPathId = 'none'">Clear</button>
      </div>
    </div>

    <div class="map-stage" :class="{ 'has-drawer': !!activeProject }">
      <div class="map-wrapper">
        <svg ref="svgRef" class="ecosystem-svg"></svg>
        <div class="map-hint">Hover to highlight neighbors · Click any node to inspect · Drag or scroll to zoom</div>
      </div>

      <aside v-if="activeProject" class="detail-drawer">
        <div class="drawer-header">
          <div>
            <span
              class="drawer-cat"
              :style="{ background: categoryColors[activeProject.category] }"
            >
              {{ getCategoryName(activeProject.category) }}
            </span>
            <h3>{{ activeProject.name }}</h3>
          </div>
          <button class="drawer-close" @click="activeProject = null; applyHighlight(null)" aria-label="Close">
            ✕
          </button>
        </div>

        <div class="drawer-badges">
          <span class="d-badge" v-if="activeProject.type !== 'commercial'">
            ⭐ {{ formatStars(activeProject.stars) }}
          </span>
          <span class="d-badge">{{ activeProject.type }}</span>
          <span class="d-badge">{{ activeProject.license }}</span>
          <span class="d-badge" v-for="l in (activeProject.language || []).slice(0, 2)" :key="l">{{ l }}</span>
        </div>

        <p class="drawer-review">{{ activeProject.review }}</p>

        <div class="drawer-callout best" v-if="activeProject.best_for">
          <strong>Best for:</strong> {{ activeProject.best_for }}
        </div>
        <div class="drawer-callout avoid" v-if="activeProject.avoid_when">
          <strong>Avoid when:</strong> {{ activeProject.avoid_when }}
        </div>

        <div class="drawer-section" v-if="activeProject.pros?.length">
          <h4>Key Pros</h4>
          <ul>
            <li v-for="item in activeProject.pros" :key="item">✅ {{ item }}</li>
          </ul>
        </div>

        <div class="drawer-section" v-if="activeRelatedProjects.length">
          <h4>Connected Tools ({{ activeRelatedProjects.length }})</h4>
          <div class="drawer-related">
            <button
              v-for="rel in activeRelatedProjects"
              :key="rel.slug"
              class="rel-chip"
              @click="focusNode(rel.slug)"
            >
              <span class="btn-dot" :style="{ background: categoryColors[rel.category] }"></span>
              {{ rel.name }}
            </button>
          </div>
        </div>

        <div class="drawer-actions">
          <a :href="withBase(`/projects/${activeProject.slug}`)" class="primary-btn">
            Full Review &amp; Cons →
          </a>
          <a
            :href="`https://github.com/${activeProject.repo}`"
            target="_blank"
            rel="noopener"
            class="secondary-btn"
          >
            GitHub ↗
          </a>
        </div>
      </aside>
    </div>

    <div
      v-if="tooltip.show && tooltip.project"
      class="tooltip"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-head">
        <strong>{{ tooltip.project.name }}</strong>
        <span class="tooltip-stars">
          <template v-if="tooltip.project.type === 'commercial'">Commercial</template>
          <template v-else>⭐ {{ formatStars(tooltip.project.stars) }}</template>
        </span>
      </div>
      <p>{{ tooltip.project.best_for || tooltip.project.review.split('\n')[0] }}</p>
      <small>Click to open decision card</small>
    </div>

    <div class="legend">
      <div v-for="cat in categories" :key="cat.id" class="legend-item">
        <span class="legend-dot" :style="{ background: categoryColors[cat.id] }"></span>
        {{ cat.name }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.ecosystem-map-container {
  position: relative;
  margin-top: 16px;
}

.toolbar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 12px;
}

.map-controls {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.cat-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  cursor: pointer;
  font-size: 0.84em;
  transition: all 0.15s;
}

.cat-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.cat-btn.active {
  background: var(--vp-c-brand-1);
  color: #fff;
  border-color: var(--vp-c-brand-1);
}

.btn-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}

.secondary-controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}

.map-search {
  flex: 1;
  min-width: 210px;
  padding: 7px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.88em;
}

.path-select {
  padding: 7px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.86em;
}

.zoom-group {
  display: inline-flex;
  gap: 4px;
}

.zoom-btn {
  padding: 6px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  cursor: pointer;
  font-size: 0.86em;
  font-weight: 600;
}

.zoom-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.path-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  margin-bottom: 12px;
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-text-1);
  font-size: 0.88em;
}

.path-banner-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.banner-link {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
}

.banner-clear {
  background: none;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  padding: 2px 8px;
  cursor: pointer;
  font-size: 0.85em;
  color: var(--vp-c-text-2);
}

.map-stage {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  align-items: start;
}

.map-stage.has-drawer {
  grid-template-columns: minmax(0, 1fr) 340px;
}

@media (max-width: 960px) {
  .map-stage.has-drawer {
    grid-template-columns: 1fr;
  }
}

.map-wrapper {
  position: relative;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.ecosystem-svg {
  width: 100%;
  height: 640px;
  display: block;
}

.map-hint {
  position: absolute;
  bottom: 10px;
  left: 12px;
  font-size: 0.78em;
  color: var(--vp-c-text-3);
  background: var(--vp-c-bg);
  padding: 3px 9px;
  border-radius: 6px;
  opacity: 0.9;
  pointer-events: none;
}

.detail-drawer {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 18px;
  background: var(--vp-c-bg);
  max-height: 640px;
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 10px;
}

.drawer-cat {
  display: inline-block;
  font-size: 0.72em;
  font-weight: 600;
  color: #fff;
  padding: 2px 8px;
  border-radius: 10px;
  margin-bottom: 6px;
}

.drawer-header h3 {
  margin: 0;
  font-size: 1.2em;
  line-height: 1.25;
}

.drawer-close {
  background: none;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  width: 28px;
  height: 28px;
  cursor: pointer;
  color: var(--vp-c-text-2);
  flex-shrink: 0;
}

.drawer-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}

.d-badge {
  font-size: 0.76em;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.drawer-review {
  font-size: 0.88em;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  margin: 0 0 12px;
  white-space: pre-line;
}

.drawer-callout {
  font-size: 0.83em;
  line-height: 1.45;
  padding: 8px 10px;
  border-radius: 6px;
  margin-bottom: 8px;
}

.drawer-callout.best {
  background: var(--vp-c-green-soft);
}

.drawer-callout.avoid {
  background: var(--vp-c-yellow-soft);
}

.drawer-section {
  margin-top: 12px;
}

.drawer-section h4 {
  font-size: 0.85em;
  margin: 0 0 6px;
  color: var(--vp-c-text-1);
}

.drawer-section ul {
  margin: 0;
  padding-left: 0;
  list-style: none;
  font-size: 0.82em;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.drawer-section li {
  margin-bottom: 4px;
}

.drawer-related {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.rel-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.78em;
  cursor: pointer;
}

.rel-chip:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.drawer-actions {
  display: flex;
  gap: 8px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--vp-c-divider);
}

.primary-btn {
  flex: 1;
  text-align: center;
  padding: 8px 12px;
  border-radius: 6px;
  background: var(--vp-c-brand-1);
  color: #fff !important;
  text-decoration: none;
  font-size: 0.85em;
  font-weight: 600;
}

.secondary-btn {
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1) !important;
  text-decoration: none;
  font-size: 0.85em;
  font-weight: 500;
}

.tooltip {
  position: fixed;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 10px 12px;
  max-width: 290px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.16);
  pointer-events: none;
  z-index: 200;
}

.tooltip-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.tooltip-stars {
  font-size: 0.8em;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.tooltip p {
  font-size: 0.83em;
  margin: 4px 0;
  color: var(--vp-c-text-2);
  line-height: 1.4;
}

.tooltip small {
  color: var(--vp-c-brand-1);
  font-size: 0.78em;
}

.legend {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 12px;
  padding: 8px 0;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84em;
  color: var(--vp-c-text-2);
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
</style>
