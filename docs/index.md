---
layout: home

hero:
  name: "Awesome AI Landscape"
  tagline: "Opinionated pros/cons reviews, side-by-side comparisons, interactive D3 map & 3-step stack recommender for 70+ AI tools"
  actions:
    - theme: brand
      text: Explore the Ecosystem Map
      link: /landscape/
    - theme: alt
      text: 3-Step Stack Recommender
      link: /recommender/
    - theme: alt
      text: Side-by-Side Comparisons
      link: /comparisons/

features:
  - icon: "\uD83E\uDDE0"
    title: Large Language Models
    details: "GPT-4o/o-series, Claude, Gemini, DeepSeek V3/R1, Qwen, Llama, Mistral — proprietary vs open-weight trade-offs"
    link: /categories/llm
  - icon: "\uD83D\uDD27"
    title: App Frameworks
    details: "LangGraph, PydanticAI, Mastra, CrewAI, OpenAI Agents SDK, LlamaIndex, Vercel AI SDK, LiteLLM"
    link: /categories/framework
  - icon: "\uD83E\uDD16"
    title: AI Agents & Platforms
    details: "Claude Code, Cursor, Codex CLI, Cline, Aider, OpenHands, Dify, n8n, Open WebUI"
    link: /categories/agent
  - icon: "\uD83D\uDD0C"
    title: MCP Ecosystem (11+ Tools)
    details: "FastMCP, Official SDKs, Playwright MCP, Context7, GitHub MCP, MCP Inspector, Composio, mcp-go"
    link: /categories/mcp
  - icon: "\uD83E\uDDE9"
    title: Skills & Plugins
    details: "Browser Use, Firecrawl, E2B, Mem0, Unstructured, Instructor, Guardrails — reusable agent superpowers"
    link: /categories/skill
  - icon: "\uD83C\uDFD7\uFE0F"
    title: Infrastructure
    details: "Ollama, llama.cpp, vLLM, SGLang, Unsloth, pgvector, Qdrant, Milvus, Langfuse, Arize Phoenix, Ragas"
    link: /categories/infra
---

<div class="home-content">

## Side-by-Side Comparisons

Skip the hype and compare the top contenders directly with clear engineering verdicts:

| Guide | What's Compared |
|-------|----------------|
| **[AI Coding Agents Compared](/comparisons/coding-agents)** | Claude Code vs Cursor vs Codex CLI vs Cline vs Aider vs OpenHands |
| **[AI Agent Frameworks Compared](/comparisons/agent-frameworks)** | LangGraph vs PydanticAI vs Mastra vs CrewAI vs AutoGen vs OpenAI Agents SDK |
| **[Vector Databases for RAG](/comparisons/vector-databases)** | pgvector vs Qdrant vs Weaviate vs ChromaDB vs Milvus vs Pinecone |
| **[Local & Production LLM Serving](/comparisons/llm-serving)** | Ollama vs llama.cpp vs vLLM vs SGLang vs TGI |

## Why Awesome AI Landscape?

The AI ecosystem ships faster than anyone can benchmark alone. This project is built as an **opinionated decision guide**, not another link dump:

| Feature | What You Get |
|---------|-------------|
| **Pros, Cons & "Avoid When"** | Every one of the 70+ projects includes honest trade-offs, languages, license, and pricing |
| **Interactive Architecture Map** | D3.js graph with neighbor highlighting, inline decision drawer, search, and learning-path overlays |
| **3-Step Stack Recommender** | Pick your goal, language, and deployment preference to generate a copyable Markdown stack |
| **Live Star Counts** | Fresh GitHub stars fetched automatically on every daily Pages build |

## Learning Paths

Not sure where to start? Follow a visual step-by-step path (or highlight it directly on the [Ecosystem Map](/landscape/)):

- **[Build Your First AI Chatbot](/paths/build-chatbot)** — Beginner friendly, from model gateway to streaming UI & tracing
- **[Build an AI Agent](/paths/build-agent)** — Orchestration, FastMCP tools, browser/sandbox execution & memory
- **[Build a RAG Pipeline](/paths/build-rag)** — Document ingestion, pgvector/Qdrant retrieval & Ragas quality evals
- **[Deploy Your Own Open Model](/paths/deploy-open-model)** — Run locally with Ollama/llama.cpp, fine-tune with Unsloth, serve on vLLM/SGLang
- **[Build a Coding Assistant](/paths/build-coding-assistant)** — Compare coding agents and supercharge them with Context7 & Playwright MCP

</div>

<style>
.home-content {
  max-width: 920px;
  margin: 0 auto;
  padding: 40px 24px 64px;
}

.home-content h2 {
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 32px;
  margin-top: 32px;
}

.home-content table {
  width: 100%;
  margin: 16px 0;
}

.home-content ul {
  line-height: 2;
}
</style>
