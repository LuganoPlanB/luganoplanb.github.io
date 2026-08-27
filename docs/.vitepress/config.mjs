import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Plan B Foundation",
  description:
    "Plan B Foundation advances Lugano's digital sovereignty and resilience through public-interest research, open knowledge, and practical technology.",
  lang: "en-US",
  base: "/",
  cleanUrls: true,
  appearance: true,
  head: [
    ["meta", { name: "viewport", content: "width=device-width, initial-scale=1" }],
    ["meta", { name: "color-scheme", content: "light dark" }],
    ["meta", { name: "theme-color", content: "#ffffff" }],
    ["link", { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
    ["link", { rel: "preload", as: "image", href: "/front_hero_desktop_frame.jpg", fetchpriority: "high" }],
  ],
  themeConfig: {
    siteTitle: "Plan B Foundation",
    nav: [
      { text: "Foundation", link: "/foundation/", activeMatch: "^/foundation/" },
      {
        text: "Explore",
        items: [
          { text: "Projects", link: "/projects/" },
          { text: "Publications", link: "/publications/" },
          { text: "Participate", link: "/participate/" },
          { text: "Brand guide", link: "/branding/" },
        ],
      },
    ],
    sidebar: [
      {
        text: "Plan B Foundation",
        items: [
          { text: "Foundation", link: "/foundation/" },
          { text: "Projects", link: "/projects/" },
          { text: "Publications and knowledge", link: "/publications/" },
          { text: "Participate", link: "/participate/" },
          { text: "Brand guide", link: "/branding/" },
        ],
      },
    ],
    search: { provider: "local" },
    outline: { label: "On this page", level: [2, 3] },
    footer: {
      message: "Digital sovereignty, built in the public interest.",
      copyright: "© Plan B Foundation",
    },
  },
});
