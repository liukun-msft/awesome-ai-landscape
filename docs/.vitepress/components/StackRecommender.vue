<script setup lang="ts">
import { ref, computed } from "vue";
import { withBase } from "vitepress";
import allData from "../data.json";

type Goal = "chatbot" | "agent" | "rag" | "coding" | "self-host";
type Stack = "python" | "typescript" | "nocode";
type Deploy = "cloud" | "self-hosted" | "enterprise";

const goal = ref<Goal>("agent");
const stack = ref<Stack>("python");
const deploy = ref<Deploy>("cloud");
const copied = ref(false);

const projectMap = new Map((allData as any).projects.map((p: any) => [p.slug, p]));

const goalOptions: Array<{ id: Goal; icon: string; title: string; desc: string }> = [
  { id: "agent", icon: "🤖", title: "Autonomous AI Agent", desc: "Multi-step reasoning, MCP tools, memory & sandboxes" },
  { id: "rag", icon: "📚", title: "RAG Knowledge Base", desc: "Document ingestion, vector search & answer evaluation" },
  { id: "chatbot", icon: "💬", title: "Streaming AI App / Chatbot", desc: "Fast chat UI, model routing & cost visibility" },
  { id: "coding", icon: "💻", title: "AI Coding Workflow", desc: "IDE/CLI coding agents supercharged with dev MCPs" },
  { id: "self-host", icon: "🖥️", title: "Self-Hosted Open Model", desc: "Local dev, LoRA fine-tuning & GPU serving" },
];

const stackOptions: Array<{ id: Stack; title: string; desc: string }> = [
  { id: "python", title: "Python", desc: "FastAPI, ML/data teams, richest AI ecosystem" },
  { id: "typescript", title: "TypeScript / JS", desc: "Next.js, Node.js, full-stack web teams" },
  { id: "nocode", title: "Visual / Low-Code", desc: "Ship workflows fast without heavy backend code" },
];

const deployOptions: Array<{ id: Deploy; title: string; desc: string }> = [
  { id: "cloud", title: "Cloud API First", desc: "Fastest time to ship with managed APIs" },
  { id: "self-hosted", title: "Open-Source Self-Hosted", desc: "Full data privacy, BYOK, zero vendor lock-in" },
  { id: "enterprise", title: "Production Scale", desc: "Strict governance, high throughput & observability" },
];

interface LayerRec {
  layer: string;
  primary: string;
  alternatives: string[];
  reason: string;
}

const recommendation = computed<{ layers: LayerRec[]; warning: string; comparisonLink?: { text: string; href: string } }>(() => {
  const layers: LayerRec[] = [];
  let warning = "Start simple: measure real quality with Langfuse or Ragas before adding multi-agent complexity.";
  let comparisonLink: { text: string; href: string } | undefined;

  if (goal.value === "coding") {
    comparisonLink = { text: "Compare AI Coding Agents side-by-side →", href: "/comparisons/coding-agents" };
    layers.push({
      layer: "Primary Coding Agent",
      primary: deploy.value === "self-hosted" ? "cline" : stack.value === "nocode" ? "cursor" : "claude-code",
      alternatives: deploy.value === "self-hosted" ? ["aider", "continue-dev"] : ["cursor", "codex-cli", "cline"],
      reason:
        deploy.value === "self-hosted"
          ? "100% Apache-2.0 open source in VS Code with full BYOK & local Ollama support."
          : "Deepest multi-file refactoring and native MCP tooling; pair with Cursor if you want fast IDE Tab completions.",
    });
    layers.push({
      layer: "Essential Dev MCP Servers",
      primary: "context7",
      alternatives: ["github-mcp-server", "playwright-mcp"],
      reason: "Eliminates stale library docs (Context7), connects GitHub PR/CI context, and enables real browser verification.",
    });
    layers.push({
      layer: "Model / Gateway Backend",
      primary: deploy.value === "self-hosted" ? "ollama" : deploy.value === "enterprise" ? "litellm" : "claude",
      alternatives: deploy.value === "self-hosted" ? ["qwen", "deepseek"] : ["openrouter", "gpt-4"],
      reason:
        deploy.value === "self-hosted"
          ? "Run Qwen-Coder or DeepSeek locally with zero source code leaving your machine."
          : "Route across flagship coding models with spend controls and fallback reliability.",
    });
    warning = "Do not enable 50+ MCP tools simultaneously — keep toolsets focused so your coding agent stays sharp and avoids prompt bloat.";
    return { layers, warning, comparisonLink };
  }

  if (goal.value === "self-host") {
    comparisonLink = { text: "Compare LLM Serving Engines side-by-side →", href: "/comparisons/llm-serving" };
    layers.push({
      layer: "Open-Weight Model",
      primary: "qwen",
      alternatives: ["deepseek", "llama", "mistral"],
      reason: "Apache-2.0 weights across edge-to-cluster sizes with leading coding & multilingual scores; DeepSeek for deep reasoning.",
    });
    layers.push({
      layer: "Inference Engine",
      primary: deploy.value === "enterprise" ? "vllm" : deploy.value === "cloud" ? "sglang" : "ollama",
      alternatives: deploy.value === "enterprise" ? ["sglang", "tgi"] : ["llamacpp", "vllm"],
      reason:
        deploy.value === "self-hosted"
          ? "Ollama gives a 1-minute local setup; graduate to vLLM or SGLang once you serve concurrent GPU users."
          : "Continuous batching and prefix caching maximize tokens-per-dollar on data-center GPUs.",
    });
    layers.push({
      layer: "Fine-Tuning & Chat Portal",
      primary: "unsloth",
      alternatives: ["open-webui", "litellm"],
      reason: "Fine-tune LoRA adapters with 70% less VRAM and expose an internal team portal via Open WebUI.",
    });
    warning = "Always benchmark prompt engineering + RAG before fine-tuning — fine-tuning teaches style/format better than volatile facts.";
    return { layers, warning, comparisonLink };
  }

  // Model / Gateway layer for chatbot, agent, rag
  layers.push({
    layer: "Model & Gateway",
    primary: deploy.value === "self-hosted" ? "ollama" : deploy.value === "enterprise" ? "litellm" : "claude",
    alternatives:
      deploy.value === "self-hosted"
        ? ["vllm", "qwen", "deepseek"]
        : ["openai-api", "gemini", "openrouter"],
    reason:
      deploy.value === "enterprise"
        ? "LiteLLM enforces per-team budgets, virtual keys, and multi-provider failover behind one OpenAI-compatible API."
        : deploy.value === "self-hosted"
          ? "Keep all inference private on your own hardware with OpenAI-compatible local endpoints."
          : "Start with frontier commercial APIs to prove product value before optimizing model costs.",
  });

  if (goal.value === "rag") {
    comparisonLink = { text: "Compare Vector Databases for RAG →", href: "/comparisons/vector-databases" };
    layers.push({
      layer: "Document & Web Ingestion",
      primary: "unstructured",
      alternatives: ["firecrawl"],
      reason: "Clean layout-aware extraction for PDFs/Office files (Unstructured) and live web pages (Firecrawl).",
    });
    layers.push({
      layer: "Vector Store",
      primary: deploy.value === "enterprise" ? "qdrant" : deploy.value === "cloud" ? "pgvector" : "pgvector",
      alternatives: deploy.value === "enterprise" ? ["milvus", "weaviate", "pinecone"] : ["qdrant", "chromadb"],
      reason:
        deploy.value === "enterprise"
          ? "Rust-powered Qdrant delivers blazing filtered hybrid search for multi-tenant production RAG."
          : "Start with pgvector inside Postgres to avoid dual-write sync bugs and extra database ops.",
    });
    layers.push({
      layer: "RAG Orchestration",
      primary: stack.value === "nocode" ? "dify" : stack.value === "typescript" ? "mastra" : "llamaindex",
      alternatives: stack.value === "nocode" ? ["flowise"] : ["haystack", "langchain"],
      reason:
        stack.value === "nocode"
          ? "Dify provides built-in visual chunking, hybrid retrieval, and instant API publishing."
          : "Purpose-built indexing, reranking, and query pipelines tailored to your language stack.",
    });
    layers.push({
      layer: "Evaluation & Tracing",
      primary: "ragas",
      alternatives: ["langfuse", "arize-phoenix"],
      reason: "Measure faithfulness and context recall automatically on every chunking or prompt tweak.",
    });
    warning = "80% of RAG failures come from poor document parsing and chunking — fix ingestion and hybrid search before blaming the LLM.";
  } else if (goal.value === "agent") {
    comparisonLink = { text: "Compare AI Agent Frameworks →", href: "/comparisons/agent-frameworks" };
    layers.push({
      layer: "Agent Framework",
      primary:
        stack.value === "nocode"
          ? "n8n"
          : stack.value === "typescript"
            ? "mastra"
            : deploy.value === "enterprise"
              ? "langgraph"
              : "pydantic-ai",
      alternatives:
        stack.value === "nocode"
          ? ["dify", "flowise"]
          : stack.value === "typescript"
            ? ["vercel-ai-sdk", "langgraph"]
            : ["langgraph", "openai-agents-sdk", "crewai"],
      reason:
        stack.value === "nocode"
          ? "400+ business connectors plus native AI Agent and MCP nodes."
          : stack.value === "typescript"
            ? "Idiomatic TypeScript agents, workflows, memory, and local trace studio."
            : deploy.value === "enterprise"
              ? "Explicit graph state machines with durable checkpoints and human-in-the-loop interrupts."
              : "Clean FastAPI-like type safety and testability with zero framework bloat.",
    });
    layers.push({
      layer: "Tools, MCP & Capabilities",
      primary: stack.value === "typescript" ? "mcp-typescript-sdk" : "fastmcp",
      alternatives: ["composio", "playwright-mcp", "e2b", "mem0"],
      reason: "Standardize tool access with MCP, add E2B if executing untrusted code, and Mem0 for persistent user memory.",
    });
    layers.push({
      layer: "Safety & Observability",
      primary: "langfuse",
      alternatives: ["arize-phoenix", "guardrails", "instructor"],
      reason: "Step-by-step agent trace visibility catches infinite loops, tool errors, and runaway token bills.",
    });
    warning = "Use deterministic workflows for fixed steps and reserve autonomous loops only where dynamic planning truly adds value.";
  } else {
    // chatbot
    layers.push({
      layer: "App SDK / Interface",
      primary:
        stack.value === "nocode"
          ? "open-webui"
          : stack.value === "typescript"
            ? "vercel-ai-sdk"
            : "pydantic-ai",
      alternatives:
        stack.value === "nocode"
          ? ["dify", "flowise"]
          : stack.value === "typescript"
            ? ["mastra", "langchain"]
            : ["langchain", "instructor"],
      reason:
        stack.value === "typescript"
          ? "Best-in-class streaming UI hooks for React/Next.js/Vue across 30+ providers."
          : stack.value === "nocode"
            ? "Deploy a polished self-hosted ChatGPT-style interface in minutes."
            : "Typed Python backend with clean streaming and structured outputs.",
    });
    layers.push({
      layer: "Memory & Observability",
      primary: "langfuse",
      alternatives: ["mem0", "arize-phoenix"],
      reason: "Track user feedback, latency, and token spend from day one; add Mem0 for long-term personalization.",
    });
  }

  return { layers, warning, comparisonLink };
});

function getProject(slug: string): any {
  return projectMap.get(slug);
}

async function copyMarkdown() {
  const lines = [
    `# Recommended AI Stack (${goalOptions.find((g) => g.id === goal.value)?.title})`,
    `- **Language / Mode:** ${stackOptions.find((s) => s.id === stack.value)?.title}`,
    `- **Deployment:** ${deployOptions.find((d) => d.id === deploy.value)?.title}`,
    "",
    ...recommendation.value.layers.map((l) => {
      const p = getProject(l.primary);
      const alts = l.alternatives.map((s) => getProject(s)?.name || s).join(", ");
      return `- **${l.layer}:** [${p?.name || l.primary}](https://github.com/${p?.repo || ""}) *(Alternatives: ${alts})* — ${l.reason}`;
    }),
    "",
    `> **Tip:** ${recommendation.value.warning}`,
    "",
    `_Generated with [Awesome AI Landscape](https://liukun-msft.github.io/awesome-ai-landscape/recommender/)_`,
  ];

  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
  } catch {
    // Fallback ignored in restricted environments
  }
}
</script>

<template>
  <div class="recommender">
    <section class="step-block">
      <h3>1. What are you building?</h3>
      <div class="option-grid">
        <button
          v-for="opt in goalOptions"
          :key="opt.id"
          :class="['opt-card', { active: goal === opt.id }]"
          @click="goal = opt.id"
        >
          <span class="opt-icon">{{ opt.icon }}</span>
          <strong>{{ opt.title }}</strong>
          <small>{{ opt.desc }}</small>
        </button>
      </div>
    </section>

    <section class="step-block">
      <h3>2. Preferred language or workflow</h3>
      <div class="option-grid three">
        <button
          v-for="opt in stackOptions"
          :key="opt.id"
          :class="['opt-card', { active: stack === opt.id }]"
          @click="stack = opt.id"
        >
          <strong>{{ opt.title }}</strong>
          <small>{{ opt.desc }}</small>
        </button>
      </div>
    </section>

    <section class="step-block">
      <h3>3. Deployment &amp; operational preference</h3>
      <div class="option-grid three">
        <button
          v-for="opt in deployOptions"
          :key="opt.id"
          :class="['opt-card', { active: deploy === opt.id }]"
          @click="deploy = opt.id"
        >
          <strong>{{ opt.title }}</strong>
          <small>{{ opt.desc }}</small>
        </button>
      </div>
    </section>

    <section class="result-panel">
      <div class="result-header">
        <div>
          <h3>Recommended Architecture Stack</h3>
          <p class="result-sub">Tailored from 70 curated AI projects with opinionated trade-offs</p>
        </div>
        <button class="copy-btn" @click="copyMarkdown">
          {{ copied ? "✓ Copied Markdown!" : "📋 Copy as Markdown" }}
        </button>
      </div>

      <div class="layer-list">
        <div v-for="item in recommendation.layers" :key="item.layer" class="layer-card">
          <div class="layer-label">{{ item.layer }}</div>
          <div class="layer-main">
            <a
              v-if="getProject(item.primary)"
              :href="withBase(`/projects/${item.primary}`)"
              class="primary-pick"
            >
              {{ getProject(item.primary).name }}
              <span class="pick-tag">Top Pick</span>
            </a>
            <p class="layer-reason">{{ item.reason }}</p>
            <div class="layer-alts" v-if="item.alternatives.length">
              <span>Also consider:</span>
              <a
                v-for="alt in item.alternatives"
                :key="alt"
                :href="withBase(`/projects/${alt}`)"
                class="alt-link"
              >
                {{ getProject(alt)?.name || alt }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="result-warning">
        <strong>⚡ Engineering Watch-out:</strong> {{ recommendation.warning }}
      </div>

      <div class="result-footer" v-if="recommendation.comparisonLink">
        <a :href="withBase(recommendation.comparisonLink.href)" class="compare-link">
          {{ recommendation.comparisonLink.text }}
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.recommender {
  margin-top: 20px;
}

.step-block {
  margin-bottom: 24px;
}

.step-block h3 {
  margin: 0 0 10px;
  font-size: 1.05em;
}

.option-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 10px;
}

.option-grid.three {
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}

.opt-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: 4px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: all 0.15s;
}

.opt-card:hover {
  border-color: var(--vp-c-brand-1);
}

.opt-card.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  box-shadow: 0 0 0 1px var(--vp-c-brand-1);
}

.opt-icon {
  font-size: 1.3em;
}

.opt-card small {
  color: var(--vp-c-text-2);
  font-size: 0.8em;
  line-height: 1.35;
}

.result-panel {
  margin-top: 28px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 20px;
  background: var(--vp-c-bg-soft);
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.result-header h3 {
  margin: 0;
  font-size: 1.25em;
}

.result-sub {
  margin: 4px 0 0;
  font-size: 0.85em;
  color: var(--vp-c-text-2);
}

.copy-btn {
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
  font-size: 0.85em;
  font-weight: 600;
}

.copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.layer-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.layer-card {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 12px;
  padding: 14px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

@media (max-width: 680px) {
  .layer-card {
    grid-template-columns: 1fr;
  }
}

.layer-label {
  font-size: 0.82em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--vp-c-text-2);
  padding-top: 2px;
}

.primary-pick {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 1.05em;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.pick-tag {
  font-size: 0.7em;
  padding: 2px 7px;
  border-radius: 10px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.layer-reason {
  margin: 6px 0 8px;
  font-size: 0.88em;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}

.layer-alts {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 0.82em;
  color: var(--vp-c-text-3);
}

.alt-link {
  padding: 2px 8px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.alt-link:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.result-warning {
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 8px;
  background: var(--vp-c-yellow-soft);
  font-size: 0.88em;
  line-height: 1.5;
}

.result-footer {
  margin-top: 14px;
  text-align: right;
}

.compare-link {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-size: 0.92em;
}
</style>
