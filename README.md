<div align="center">

# Awesome AI Landscape

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![GitHub stars](https://img.shields.io/github/stars/liukun-msft/awesome-ai-landscape?style=social)](https://github.com/liukun-msft/awesome-ai-landscape/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![CI](https://github.com/liukun-msft/awesome-ai-landscape/actions/workflows/ci.yml/badge.svg)](https://github.com/liukun-msft/awesome-ai-landscape/actions/workflows/ci.yml)
[![Deploy](https://github.com/liukun-msft/awesome-ai-landscape/actions/workflows/deploy.yml/badge.svg)](https://github.com/liukun-msft/awesome-ai-landscape/actions/workflows/deploy.yml)

**An opinionated decision guide & interactive D3.js architecture map for the modern AI ecosystem.**

70 curated projects · 6 categories · 4 deep comparisons · 5 learning paths · 3-step stack recommender

[**Explore Live Site**](https://liukun-msft.github.io/awesome-ai-landscape/) · [**Interactive Ecosystem Map**](https://liukun-msft.github.io/awesome-ai-landscape/landscape/) · [**3-Step Stack Recommender**](https://liukun-msft.github.io/awesome-ai-landscape/recommender/) · [**Side-by-Side Comparisons**](https://liukun-msft.github.io/awesome-ai-landscape/comparisons/)

<br />

<a href="https://liukun-msft.github.io/awesome-ai-landscape/landscape/">
  <img src="docs/public/og-image.svg" alt="Awesome AI Landscape Interactive Map Preview" width="880" />
</a>

</div>

---

## Why This Project?

Most awesome lists are endless walls of links without context. **Awesome AI Landscape** is built to help engineers make real architecture choices in minutes:

- **Honest decision guides, not marketing blurbs** — Every project has Pros, Cons, **Best For**, **Avoid When**, language stack, license, and open-source vs. commercial clarity.
- **Side-by-side comparison matrices** — Direct trade-off tables for AI Coding Agents, Agent Frameworks, Vector Databases, and LLM Serving Engines.
- **Interactive D3.js architecture map** — Hover to highlight connected stacks, click any node for an inline decision drawer, search nodes, or overlay an entire Learning Path.
- **3-Step Stack Recommender** — Pick your goal, language, and deployment model to get a pragmatic architecture stack you can copy as Markdown.
- **Always fresh without noisy git history** — Live GitHub star counts are refreshed automatically at Pages deploy time.

---

## Side-by-Side Comparisons

| Guide | Contenders Compared |
|---|---|
| **[AI Coding Agents Compared](https://liukun-msft.github.io/awesome-ai-landscape/comparisons/coding-agents)** | Claude Code vs Cursor vs Codex CLI vs Cline vs Aider vs OpenHands |
| **[AI Agent Frameworks Compared](https://liukun-msft.github.io/awesome-ai-landscape/comparisons/agent-frameworks)** | LangGraph vs PydanticAI vs Mastra vs CrewAI vs AutoGen vs OpenAI Agents SDK |
| **[Vector Databases for RAG](https://liukun-msft.github.io/awesome-ai-landscape/comparisons/vector-databases)** | pgvector vs Qdrant vs Weaviate vs ChromaDB vs Milvus vs Pinecone |
| **[Local & Production LLM Serving](https://liukun-msft.github.io/awesome-ai-landscape/comparisons/llm-serving)** | Ollama vs llama.cpp vs vLLM vs SGLang vs TGI |

---

## Full Project Directory (70 Projects)

> Browse right here with `Ctrl+F`, or jump to the **[interactive site](https://liukun-msft.github.io/awesome-ai-landscape/)** for subcategory filters, pros/cons, and the D3 graph.

<!-- PROJECTS_TABLE_START -->
<details>
<summary><strong>Large Language Models</strong> (9 projects) — Foundation models, open-weight releases, and hosted model APIs</summary>

| Project | Stars / Type | Stack | Best For |
|---|---|---|---|
| **[DeepSeek (V3 / R1)](https://liukun-msft.github.io/awesome-ai-landscape/projects/deepseek)** ([repo](https://github.com/deepseek-ai/DeepSeek-V3)) | ⭐ 105.0k | Python | High-value reasoning, coding, and math workloads with permissive open weights |
| **[OpenAI GPT (GPT-4o / o-series)](https://liukun-msft.github.io/awesome-ai-landscape/projects/gpt-4)** ([repo](https://github.com/openai/openai-cookbook)) | Commercial | API | General-purpose commercial apps needing strong multimodal support and broad ecosystem compatibility |
| **[Anthropic Claude](https://liukun-msft.github.io/awesome-ai-landscape/projects/claude)** ([repo](https://github.com/anthropics/anthropic-cookbook)) | Commercial | API | Coding agents, long-document analysis, and precision instruction following |
| **[OpenAI API](https://liukun-msft.github.io/awesome-ai-landscape/projects/openai-api)** ([repo](https://github.com/openai/openai-python)) | Commercial | Python, TypeScript | Fastest zero-to-one LLM integration using the industry-standard OpenAI client schema |
| **[Qwen (Qwen2.5 / Qwen3)](https://liukun-msft.github.io/awesome-ai-landscape/projects/qwen)** ([repo](https://github.com/QwenLM/Qwen2.5)) | ⭐ 27.8k | Python | Multilingual apps, local coding models, and commercial open-weight deployments needing Apache-2.0 |
| **[Google Gemini](https://liukun-msft.github.io/awesome-ai-landscape/projects/gemini)** ([repo](https://github.com/google-gemini/cookbook)) | Commercial | API | Long-context document/video analysis, multimodal apps, and budget-conscious API workloads |
| **[Mistral](https://liukun-msft.github.io/awesome-ai-landscape/projects/mistral)** ([repo](https://github.com/mistralai/mistral-inference)) | ⭐ 10.8k | Python | European enterprises and latency-sensitive deployments wanting compact Apache-2.0 models |
| **[Meta Llama](https://liukun-msft.github.io/awesome-ai-landscape/projects/llama)** ([repo](https://github.com/meta-llama/llama-models)) | ⭐ 7.7k | Python | Self-hosted open-weight deployments and custom fine-tuning with maximum tooling compatibility |
| **[Anthropic API](https://liukun-msft.github.io/awesome-ai-landscape/projects/anthropic-api)** ([repo](https://github.com/anthropics/anthropic-sdk-python)) | Commercial | Python, TypeScript | Production Claude integrations leveraging prompt caching and native tool-use features |

</details>

<details>
<summary><strong>App Frameworks</strong> (14 projects) — SDKs, agent orchestration libraries, and multi-provider gateways</summary>

| Project | Stars / Type | Stack | Best For |
|---|---|---|---|
| **[Hugging Face Transformers](https://liukun-msft.github.io/awesome-ai-landscape/projects/transformers)** ([repo](https://github.com/huggingface/transformers)) | ⭐ 170.0k | Python | ML engineers running custom training, LoRA fine-tuning, research, and multimodal pipelines |
| **[LangChain](https://liukun-msft.github.io/awesome-ai-landscape/projects/langchain)** ([repo](https://github.com/langchain-ai/langchain)) | ⭐ 150.9k | Python, TypeScript | Rapid prototyping when you need plug-and-play connectors across many data sources and tools |
| **[LiteLLM](https://liukun-msft.github.io/awesome-ai-landscape/projects/litellm)** ([repo](https://github.com/BerriAI/litellm)) | ⭐ 65.3k | Python | Teams routing across OpenAI, Anthropic, Bedrock, Gemini, and local models via one API |
| **[CrewAI](https://liukun-msft.github.io/awesome-ai-landscape/projects/crewai)** ([repo](https://github.com/crewAIInc/crewAI)) | ⭐ 62.0k | Python | Quickly assembling role-based multi-agent teams for research, content, and ops workflows |
| **[AutoGen](https://liukun-msft.github.io/awesome-ai-landscape/projects/autogen)** ([repo](https://github.com/microsoft/autogen)) | ⭐ 62.0k | Python, C# | Research and enterprise multi-agent conversational systems with sandboxed code execution |
| **[LlamaIndex](https://liukun-msft.github.io/awesome-ai-landscape/projects/llamaindex)** ([repo](https://github.com/run-llama/llama_index)) | ⭐ 53.3k | Python, TypeScript | Complex enterprise RAG pipelines over heterogeneous documents, tables, and knowledge bases |
| **[LangGraph](https://liukun-msft.github.io/awesome-ai-landscape/projects/langgraph)** ([repo](https://github.com/langchain-ai/langgraph)) | ⭐ 46.5k | Python, TypeScript | Production agents requiring deterministic control flow, persistence, and human approval gates |
| **[OpenAI Agents SDK](https://liukun-msft.github.io/awesome-ai-landscape/projects/openai-agents-sdk)** ([repo](https://github.com/openai/openai-agents-python)) | ⭐ 31.3k | Python, TypeScript | Teams wanting a minimal, production-friendly multi-agent SDK with clean handoffs |
| **[Mastra](https://liukun-msft.github.io/awesome-ai-landscape/projects/mastra)** ([repo](https://github.com/mastra-ai/mastra)) | ⭐ 30.3k | TypeScript | Full-stack JavaScript/TypeScript teams building production agent backends and workflows |
| **[Semantic Kernel](https://liukun-msft.github.io/awesome-ai-landscape/projects/semantic-kernel)** ([repo](https://github.com/microsoft/semantic-kernel)) | ⭐ 28.9k | C#, Python | .NET, Java, and Azure-centric enterprise teams embedding AI into existing services |
| **[Vercel AI SDK](https://liukun-msft.github.io/awesome-ai-landscape/projects/vercel-ai-sdk)** ([repo](https://github.com/vercel/ai)) | ⭐ 28.6k | TypeScript | Full-stack web developers building responsive, streaming AI interfaces in TypeScript |
| **[Haystack](https://liukun-msft.github.io/awesome-ai-landscape/projects/haystack)** ([repo](https://github.com/deepset-ai/haystack)) | ⭐ 27.3k | Python | Engineering teams building maintainable, production-grade search and RAG pipelines in Python |
| **[PydanticAI](https://liukun-msft.github.io/awesome-ai-landscape/projects/pydantic-ai)** ([repo](https://github.com/pydantic/pydantic-ai)) | ⭐ 21.8k | Python | Python backend teams wanting clean, maintainable, strongly-typed production agents |
| **[OpenRouter](https://liukun-msft.github.io/awesome-ai-landscape/projects/openrouter)** ([repo](https://github.com/OpenRouterTeam/openrouter-runner)) | Commercial | API | Indie developers and teams testing or routing across dozens of models with zero ops |

</details>

<details open>
<summary><strong>AI Agents</strong> (14 projects) — Autonomous coding assistants, general agents, and visual workflow platforms</summary>

| Project | Stars / Type | Stack | Best For |
|---|---|---|---|
| **[n8n](https://liukun-msft.github.io/awesome-ai-landscape/projects/n8n)** ([repo](https://github.com/n8n-io/n8n)) | ⭐ 214.5k | TypeScript | Automating real business ops across Slack, CRM, email, databases, and AI agents |
| **[AutoGPT](https://liukun-msft.github.io/awesome-ai-landscape/projects/autogpt)** ([repo](https://github.com/Significant-Gravitas/AutoGPT)) | ⭐ 188.6k | Python, TypeScript | Non-technical builders exploring visual continuous agent automations |
| **[Dify](https://liukun-msft.github.io/awesome-ai-landscape/projects/dify)** ([repo](https://github.com/langgenius/dify)) | ⭐ 163.3k | Python, TypeScript | Product teams wanting a fast self-hosted visual platform for RAG apps and AI workflows |
| **[Open WebUI](https://liukun-msft.github.io/awesome-ai-landscape/projects/open-webui)** ([repo](https://github.com/open-webui/open-webui)) | ⭐ 161.4k | Python, TypeScript | Self-hosting a polished internal ChatGPT alternative backed by local or gateway models |
| **[Claude Code](https://liukun-msft.github.io/awesome-ai-landscape/projects/claude-code)** ([repo](https://github.com/anthropics/claude-code)) | Commercial | CLI, TypeScript | Senior engineers tackling complex multi-file refactors, debugging, and terminal-native workflows |
| **[OpenAI Codex CLI](https://liukun-msft.github.io/awesome-ai-landscape/projects/codex-cli)** ([repo](https://github.com/openai/codex)) | ⭐ 139.0k | Rust, TypeScript | Developers using OpenAI models who want a fast, auditable, sandboxed CLI coding agent |
| **[OpenHands (formerly OpenDevin)](https://liukun-msft.github.io/awesome-ai-landscape/projects/openhands)** ([repo](https://github.com/All-Hands-AI/OpenHands)) | ⭐ 95.8k | Python, TypeScript | Automated background issue solving, CI bots, and coding-agent architecture research |
| **[Cline](https://liukun-msft.github.io/awesome-ai-landscape/projects/cline)** ([repo](https://github.com/cline/cline)) | ⭐ 72.3k | TypeScript | Developers and enterprises wanting an open-source, auditable, model-agnostic coding agent in VS Code |
| **[Flowise](https://liukun-msft.github.io/awesome-ai-landscape/projects/flowise)** ([repo](https://github.com/FlowiseAI/Flowise)) | ⭐ 55.6k | TypeScript | Rapid visual prototyping of LangChain flows and lightweight embeddable chatbots |
| **[Aider](https://liukun-msft.github.io/awesome-ai-landscape/projects/aider)** ([repo](https://github.com/Aider-AI/aider)) | ⭐ 50.5k | Python | Git-disciplined engineers wanting open-source BYOK pair programming with clean commit history |
| **[Continue](https://liukun-msft.github.io/awesome-ai-landscape/projects/continue-dev)** ([repo](https://github.com/continuedev/continue)) | ⭐ 36.7k | TypeScript | JetBrains users and privacy-sensitive teams wanting open-source IDE autocomplete & chat |
| **[Cursor](https://liukun-msft.github.io/awesome-ai-landscape/projects/cursor)** ([repo](https://github.com/getcursor/cursor)) | Commercial | IDE | Developers who live in their IDE and want fast inline edits plus visual diff review |
| **[SWE-agent](https://liukun-msft.github.io/awesome-ai-landscape/projects/swe-agent)** ([repo](https://github.com/princeton-nlp/SWE-agent)) | ⭐ 21.0k | Python | AI researchers and engineers building or benchmarking autonomous bug-fixing agents |
| **[Orkas](https://liukun-msft.github.io/awesome-ai-landscape/projects/orkas)** ([repo](https://github.com/Orkas-AI/Orkas)) | ⭐ 6.4k | TypeScript, JavaScript | Individuals coordinating research, writing, or analysis across a project's files |

</details>

<details open>
<summary><strong>MCP Ecosystem</strong> (11 projects) — Model Context Protocol servers, SDKs, debuggers, and gateways</summary>

| Project | Stars / Type | Stack | Best For |
|---|---|---|---|
| **[MCP Servers (Official)](https://liukun-msft.github.io/awesome-ai-landscape/projects/mcp-servers)** ([repo](https://github.com/modelcontextprotocol/servers)) | ⭐ 93.0k | TypeScript, Python | Learning official MCP patterns and adding foundational local tools to any MCP client |
| **[Context7](https://liukun-msft.github.io/awesome-ai-landscape/projects/context7)** ([repo](https://github.com/upstash/context7)) | ⭐ 66.6k | TypeScript | Every developer using AI coding agents with fast-evolving frameworks and SDKs |
| **[Playwright MCP](https://liukun-msft.github.io/awesome-ai-landscape/projects/playwright-mcp)** ([repo](https://github.com/microsoft/playwright-mcp)) | ⭐ 41.2k | TypeScript | Giving coding agents and QA assistants fast, reliable browser control and live UI verification |
| **[GitHub MCP Server](https://liukun-msft.github.io/awesome-ai-landscape/projects/github-mcp-server)** ([repo](https://github.com/github/github-mcp-server)) | ⭐ 35.4k | Go | Automating PR reviews, issue triage, and CI failure investigation from MCP clients |
| **[Composio](https://liukun-msft.github.io/awesome-ai-landscape/projects/composio)** ([repo](https://github.com/ComposioHQ/composio)) | ⭐ 31.6k | TypeScript, Python | SaaS startups building multi-tenant agents that act across customers Slack, Gmail, CRM, and GitHub |
| **[FastMCP](https://liukun-msft.github.io/awesome-ai-landscape/projects/fastmcp)** ([repo](https://github.com/PrefectHQ/fastmcp)) | ⭐ 29.1k | Python | Python developers shipping production MCP servers with minimal boilerplate |
| **[MCP Python SDK](https://liukun-msft.github.io/awesome-ai-landscape/projects/mcp-python-sdk)** ([repo](https://github.com/modelcontextprotocol/python-sdk)) | ⭐ 25.2k | Python | Python developers wanting the official, minimal-dependency MCP client and server SDK |
| **[MCP TypeScript SDK](https://liukun-msft.github.io/awesome-ai-landscape/projects/mcp-typescript-sdk)** ([repo](https://github.com/modelcontextprotocol/typescript-sdk)) | ⭐ 13.9k | TypeScript | TypeScript/Node.js developers building canonical MCP servers and custom MCP clients |
| **[MCP Inspector](https://liukun-msft.github.io/awesome-ai-landscape/projects/mcp-inspector)** ([repo](https://github.com/modelcontextprotocol/inspector)) | ⭐ 11.5k | TypeScript | Testing, inspecting, and debugging any MCP server before connecting it to an LLM client |
| **[mcp-go](https://liukun-msft.github.io/awesome-ai-landscape/projects/mcp-go)** ([repo](https://github.com/mark3labs/mcp-go)) | ⭐ 9.3k | Go | Cloud-native, Kubernetes, and CLI teams distributing fast single-binary MCP servers |
| **[mcpo (MCP-to-OpenAPI)](https://liukun-msft.github.io/awesome-ai-landscape/projects/mcpo)** ([repo](https://github.com/open-webui/mcpo)) | ⭐ 4.4k | Python | Exposing MCP tools over HTTP/OpenAPI to Open WebUI or legacy REST-only AI platforms |

</details>

<details>
<summary><strong>Skills & Plugins</strong> (7 projects) — Reusable agent capabilities — browser use, parsing, memory, sandboxes, and guardrails</summary>

| Project | Stars / Type | Stack | Best For |
|---|---|---|---|
| **[Firecrawl](https://liukun-msft.github.io/awesome-ai-landscape/projects/firecrawl)** ([repo](https://github.com/mendableai/firecrawl)) | ⭐ 221.6k | TypeScript, Python | Ingesting live documentation and web pages cleanly into RAG pipelines or agents |
| **[Browser Use](https://liukun-msft.github.io/awesome-ai-landscape/projects/browser-use)** ([repo](https://github.com/browser-use/browser-use)) | ⭐ 123.8k | Python | Autonomous Python agents performing multi-step browser tasks and QA flows |
| **[Mem0](https://liukun-msft.github.io/awesome-ai-landscape/projects/mem0)** ([repo](https://github.com/mem0ai/mem0)) | ⭐ 70.7k | Python, TypeScript | Personal assistants, customer support bots, and coding agents that must remember user preferences over time |
| **[Unstructured](https://liukun-msft.github.io/awesome-ai-landscape/projects/unstructured)** ([repo](https://github.com/Unstructured-IO/unstructured)) | ⭐ 16.0k | Python | Enterprise RAG ingestion pipelines dealing with heterogeneous PDFs, Office docs, and tables |
| **[E2B](https://liukun-msft.github.io/awesome-ai-landscape/projects/e2b)** ([repo](https://github.com/e2b-dev/E2B)) | ⭐ 15.3k | TypeScript, Python | Safely executing untrusted LLM-generated Python/JS/shell code in data analysis & coding agents |
| **[Instructor](https://liukun-msft.github.io/awesome-ai-landscape/projects/instructor)** ([repo](https://github.com/jxnl/instructor)) | ⭐ 14.2k | Python, TypeScript | Reliable structured data extraction, classification, and typed LLM responses without heavy frameworks |
| **[Guardrails AI](https://liukun-msft.github.io/awesome-ai-landscape/projects/guardrails)** ([repo](https://github.com/guardrails-ai/guardrails)) | ⭐ 7.7k | Python | Regulated or customer-facing apps needing PII filtering, compliance checks, and safety gates |

</details>

<details>
<summary><strong>Infrastructure</strong> (16 projects) — Model serving, fine-tuning, vector databases, evaluation, and observability</summary>

| Project | Stars / Type | Stack | Best For |
|---|---|---|---|
| **[Ollama](https://liukun-msft.github.io/awesome-ai-landscape/projects/ollama)** ([repo](https://github.com/ollama/ollama)) | ⭐ 190.6k | Go, C++ | Local development, offline privacy workflows, and testing open models on laptops in 60 seconds |
| **[llama.cpp](https://liukun-msft.github.io/awesome-ai-landscape/projects/llamacpp)** ([repo](https://github.com/ggml-org/llama.cpp)) | ⭐ 139.7k | C++ | Edge/on-device AI, native C++/Rust app embedding, and power users tuning GGUF quantization |
| **[vLLM](https://liukun-msft.github.io/awesome-ai-landscape/projects/vllm)** ([repo](https://github.com/vllm-project/vllm)) | ⭐ 99.1k | Python, C++ | Production self-hosting of open-weight LLMs with maximum tokens-per-dollar throughput |
| **[Unsloth](https://liukun-msft.github.io/awesome-ai-landscape/projects/unsloth)** ([repo](https://github.com/unslothai/unsloth)) | ⭐ 84.6k | Python | ML engineers and indie devs fine-tuning open models on single GPUs quickly and cheaply |
| **[Milvus](https://liukun-msft.github.io/awesome-ai-landscape/projects/milvus)** ([repo](https://github.com/milvus-io/milvus)) | ⭐ 46.9k | Go, C++ | Large-scale enterprise search engines and multimodal retrieval across 100M+ vectors |
| **[SGLang](https://liukun-msft.github.io/awesome-ai-landscape/projects/sglang)** ([repo](https://github.com/sgl-project/sglang)) | ⭐ 40.0k | Python, C++ | Production GPU clusters serving multi-turn agents, RAG, and high-volume structured JSON workloads |
| **[LangFuse](https://liukun-msft.github.io/awesome-ai-landscape/projects/langfuse)** ([repo](https://github.com/langfuse/langfuse)) | ⭐ 38.8k | TypeScript, Python | Any team wanting production-grade open-source LLM observability, prompt management, and evals |
| **[Qdrant](https://liukun-msft.github.io/awesome-ai-landscape/projects/qdrant)** ([repo](https://github.com/qdrant/qdrant)) | ⭐ 36.1k | Rust | Production multi-tenant RAG and high-throughput semantic search with strict metadata filters |
| **[ChromaDB](https://liukun-msft.github.io/awesome-ai-landscape/projects/chromadb)** ([repo](https://github.com/chroma-core/chroma)) | ⭐ 29.9k | Python, Rust | Local RAG prototyping, small-to-medium apps, and rapid developer onboarding |
| **[pgvector](https://liukun-msft.github.io/awesome-ai-landscape/projects/pgvector)** ([repo](https://github.com/pgvector/pgvector)) | ⭐ 24.1k | C, SQL | 90% of SaaS and enterprise RAG apps already running PostgreSQL |
| **[Weaviate](https://liukun-msft.github.io/awesome-ai-landscape/projects/weaviate)** ([repo](https://github.com/weaviate/weaviate)) | ⭐ 17.0k | Go | Production knowledge bases needing built-in hybrid search and auto-vectorization modules |
| **[Ragas](https://liukun-msft.github.io/awesome-ai-landscape/projects/ragas)** ([repo](https://github.com/explodinggradients/ragas)) | ⭐ 16.6k | Python | Systematically benchmarking RAG chunking, retrieval, and prompt changes in CI |
| **[Arize Phoenix](https://liukun-msft.github.io/awesome-ai-landscape/projects/arize-phoenix)** ([repo](https://github.com/Arize-ai/phoenix)) | ⭐ 12.7k | Python, TypeScript | Developers wanting OpenTelemetry-native local & self-hosted LLM tracing and RAG evaluation |
| **[Text Generation Inference (TGI)](https://liukun-msft.github.io/awesome-ai-landscape/projects/tgi)** ([repo](https://github.com/huggingface/text-generation-inference)) | ⭐ 10.9k | Rust, Python | Teams standardized on Hugging Face Hub / Inference Endpoints or non-NVIDIA accelerators |
| **[LangSmith](https://liukun-msft.github.io/awesome-ai-landscape/projects/langsmith)** ([repo](https://github.com/langchain-ai/langsmith-sdk)) | Commercial | Python, TypeScript | Teams built deeply on LangChain/LangGraph who want turnkey managed debugging and evals |
| **[Pinecone](https://liukun-msft.github.io/awesome-ai-landscape/projects/pinecone)** ([repo](https://github.com/pinecone-io/pinecone-python-client)) | Commercial | API, Python | Teams prioritizing zero infrastructure ops and managed enterprise reliability |

</details>
<!-- PROJECTS_TABLE_END -->

---

## Learning Paths

| Path | Difficulty | Interactive Map Overlay |
|---|---|---|
| **[Build Your First AI Chatbot](https://liukun-msft.github.io/awesome-ai-landscape/paths/build-chatbot)** | Beginner | [Highlight on Map](https://liukun-msft.github.io/awesome-ai-landscape/landscape/?path=build-chatbot) |
| **[Build an AI Agent](https://liukun-msft.github.io/awesome-ai-landscape/paths/build-agent)** | Intermediate | [Highlight on Map](https://liukun-msft.github.io/awesome-ai-landscape/landscape/?path=build-agent) |
| **[Build a RAG Pipeline](https://liukun-msft.github.io/awesome-ai-landscape/paths/build-rag)** | Intermediate | [Highlight on Map](https://liukun-msft.github.io/awesome-ai-landscape/landscape/?path=build-rag) |
| **[Deploy Your Own Open Model](https://liukun-msft.github.io/awesome-ai-landscape/paths/deploy-open-model)** | Advanced | [Highlight on Map](https://liukun-msft.github.io/awesome-ai-landscape/landscape/?path=deploy-open-model) |
| **[Build a Coding Assistant](https://liukun-msft.github.io/awesome-ai-landscape/paths/build-coding-assistant)** | Intermediate | [Highlight on Map](https://liukun-msft.github.io/awesome-ai-landscape/landscape/?path=build-coding-assistant) |

---

## Contributing

We welcome PRs adding high-signal AI projects or sharpening existing reviews!

1. Fork this repo
2. Add a YAML file in `data/projects/<slug>.yaml`:

```yaml
name: Project Name
slug: project-slug
repo: owner/repo
website: https://example.com
category: mcp          # llm | framework | agent | mcp | skill | infra
subcategory: server    # See data/categories.yaml for valid subcategories
type: open-source      # open-source | open-weights | commercial
language: [Python, TypeScript]
license: MIT
pricing: open-source   # open-source | freemium | paid
tags: [tag1, tag2]
difficulty: beginner   # beginner | intermediate | advanced
status: active
review: |
  Concise, opinionated review (2-3 sentences).
  Focus on real engineering trade-offs, not marketing slogans.
pros:
  - Clear strength #1
  - Clear strength #2
cons:
  - Honest trade-off #1
  - Honest trade-off #2
best_for: One-sentence ideal scenario
avoid_when: One-sentence anti-pattern
use_cases:
  - tool-integration
related:
  - related-project-slug
last_verified: "2026-12"
```

3. Run `npm run build` to validate schema, regenerate pages, and sync the README directory
4. Open a PR — GitHub Actions CI will verify your changes automatically

## Development

```bash
npm install
npm run dev          # Generate pages + start VitePress dev server
npm run build        # Validate data, regenerate pages + README table, build static site
npm run fetch-stars  # Refresh live GitHub star counts into data/stars.json
```

## Tech Stack

- [VitePress](https://vitepress.dev/) — Static site generator with local full-text search & sitemap
- [D3.js](https://d3js.org/) — Interactive force-directed ecosystem map
- [Vue 3](https://vuejs.org/) — Custom filter, timeline, map drawer & stack recommender components
- GitHub Actions — PR validation CI & daily live-star GitHub Pages deploy

## Star History

If this saved you hours of AI tool research, please consider giving it a ⭐ — it helps other developers discover the guide!

[![Star History Chart](https://api.star-history.com/svg?repos=liukun-msft/awesome-ai-landscape&type=Date)](https://star-history.com/#liukun-msft/awesome-ai-landscape&Date)

## License

[MIT](LICENSE)
