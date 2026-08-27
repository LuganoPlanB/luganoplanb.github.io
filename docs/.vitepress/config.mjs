import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Digital sovereignty and resilience | Plan B Foundation",
  description:
    "Plan B Foundation advances Lugano's digital sovereignty and resilience through public-interest research, open knowledge, and practical technology.",
  lang: "en-US",
  base: "/",
  cleanUrls: true,
  head: [
    ["meta", { name: "color-scheme", content: "light dark" }],
    ["link", { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
  ],
  themeConfig: {
    siteTitle: "Plan B Foundation",
    search: { provider: "local" },
    outline: { label: "On this page", level: [2, 3] },
    footer: {
      message: "Digital sovereignty, built in the public interest.",
      copyright: "© Plan B Foundation",
    },
  },
});
