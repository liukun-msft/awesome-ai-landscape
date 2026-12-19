import { defineConfig } from "vitepress";

const SITE_URL = "https://liukun-msft.github.io/awesome-ai-landscape";

export default defineConfig({
  title: "Awesome AI Landscape",
  description:
    "Interactive AI ecosystem map, opinionated pros/cons reviews, side-by-side comparisons, and 3-step stack recommender for 70+ AI tools.",
  base: "/awesome-ai-landscape/",
  cleanUrls: true,
  sitemap: {
    hostname: SITE_URL,
  },

  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/awesome-ai-landscape/favicon.svg" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:title", content: "Awesome AI Landscape — Interactive AI Decision Guide" }],
    [
      "meta",
      {
        property: "og:description",
        content:
          "70+ curated AI projects with pros/cons reviews, side-by-side comparisons, D3 ecosystem map, and a 3-step stack recommender.",
      },
    ],
    ["meta", { property: "og:image", content: `${SITE_URL}/og-image.svg` }],
    ["meta", { property: "og:url", content: `${SITE_URL}/` }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:title", content: "Awesome AI Landscape" }],
    [
      "meta",
      {
        name: "twitter:description",
        content: "Navigate 70+ AI models, frameworks, coding agents, MCP servers & infra with opinionated reviews.",
      },
    ],
    ["meta", { name: "twitter:image", content: `${SITE_URL}/og-image.svg` }],
  ],

  themeConfig: {
    logo: "/favicon.svg",
    nav: [
      { text: "Ecosystem Map", link: "/landscape/" },
      { text: "Stack Recommender", link: "/recommender/" },
      {
        text: "Comparisons",
        items: [
          { text: "All Comparisons", link: "/comparisons/" },
          { text: "AI Coding Agents", link: "/comparisons/coding-agents" },
          { text: "Agent Frameworks", link: "/comparisons/agent-frameworks" },
          { text: "Vector Databases for RAG", link: "/comparisons/vector-databases" },
          { text: "LLM Serving Engines", link: "/comparisons/llm-serving" },
        ],
      },
      {
        text: "Categories",
        items: [
          { text: "Large Language Models", link: "/categories/llm" },
          { text: "App Frameworks", link: "/categories/framework" },
          { text: "AI Agents", link: "/categories/agent" },
          { text: "MCP Ecosystem", link: "/categories/mcp" },
          { text: "Skills & Plugins", link: "/categories/skill" },
          { text: "Infrastructure", link: "/categories/infra" },
        ],
      },
      {
        text: "Learning Paths",
        items: [
          { text: "Build a Chatbot", link: "/paths/build-chatbot" },
          { text: "Build an Agent", link: "/paths/build-agent" },
          { text: "Build a RAG Pipeline", link: "/paths/build-rag" },
          { text: "Deploy Your Own Model", link: "/paths/deploy-open-model" },
          { text: "Build a Coding Assistant", link: "/paths/build-coding-assistant" },
        ],
      },
    ],

    sidebar: {
      "/categories/": [
        {
          text: "Categories",
          items: [
            { text: "Large Language Models", link: "/categories/llm" },
            { text: "App Frameworks", link: "/categories/framework" },
            { text: "AI Agents", link: "/categories/agent" },
            { text: "MCP Ecosystem", link: "/categories/mcp" },
            { text: "Skills & Plugins", link: "/categories/skill" },
            { text: "Infrastructure", link: "/categories/infra" },
          ],
        },
      ],
      "/comparisons/": [
        {
          text: "Side-by-Side Comparisons",
          items: [
            { text: "Overview", link: "/comparisons/" },
            { text: "AI Coding Agents", link: "/comparisons/coding-agents" },
            { text: "Agent Frameworks", link: "/comparisons/agent-frameworks" },
            { text: "Vector Databases for RAG", link: "/comparisons/vector-databases" },
            { text: "LLM Serving Engines", link: "/comparisons/llm-serving" },
          ],
        },
      ],
      "/paths/": [
        {
          text: "Learning Paths",
          items: [
            { text: "Build a Chatbot", link: "/paths/build-chatbot" },
            { text: "Build an Agent", link: "/paths/build-agent" },
            { text: "Build a RAG Pipeline", link: "/paths/build-rag" },
            { text: "Deploy Your Own Model", link: "/paths/deploy-open-model" },
            { text: "Build a Coding Assistant", link: "/paths/build-coding-assistant" },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/liukun-msft/awesome-ai-landscape" },
    ],

    search: {
      provider: "local",
    },

    footer: {
      message: "Released under the MIT License · Curated for AI developers",
    },
  },
});
