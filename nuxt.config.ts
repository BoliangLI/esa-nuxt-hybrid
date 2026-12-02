import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2026-01-01",
  telemetry: false,
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  routeRules: {
    "/": { prerender: true },
    "/ssg": { prerender: true },
    "/isr": { isr: 10 },
    "/ssr": { ssr: true },
    "/streaming": { ssr: true },
    "/csr": { ssr: false },
    "/api/**": {
      headers: {
        "x-esa-template": "nuxt-hybrid",
      },
    },
  },
  app: {
    head: {
      title: "ESA Nuxt Hybrid Rendering Template",
      htmlAttrs: { lang: "en" },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Hybrid rendering reference template built with Nuxt 4 for Alibaba Cloud ESA Pages.",
        },
      ],
    },
  },
});
