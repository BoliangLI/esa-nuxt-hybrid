<script setup lang="ts">
const route = useRoute();

const navItems = [
  { to: "/", label: "Overview" },
  { to: "/ssg", label: "SSG" },
  { to: "/isr", label: "ISR" },
  { to: "/ssr", label: "SSR" },
  { to: "/streaming", label: "Streaming" },
  { to: "/image", label: "Image" },
  { to: "/api-demo", label: "API" },
  { to: "/csr", label: "CSR / Cookie" },
];
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xs">
      <div class="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <div class="flex items-center gap-3 min-w-0">
          <NuxtLink
            to="/"
            class="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink)] no-underline"
          >
            <span class="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-[var(--ink)] font-mono text-[11px] font-bold text-white">
              ESA
            </span>
            <span class="truncate">Nuxt Hybrid</span>
          </NuxtLink>
          <span class="hidden whitespace-nowrap rounded-sm border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-muted)] md:inline-block">
            Nuxt 4.7
          </span>
        </div>

        <nav aria-label="Primary" class="flex items-center gap-1 overflow-x-auto">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="whitespace-nowrap rounded-sm px-2.5 py-1.5 text-xs font-medium no-underline transition-colors"
            :class="
              route.path === item.to
                ? 'bg-[var(--ink)] text-white'
                : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
            "
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </div>
    </header>

    <main class="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-12">
      <NuxtPage />
    </main>

    <footer class="border-t border-[var(--border)] bg-[var(--surface)]">
      <div class="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p class="m-0">
          ESA Nuxt Hybrid Rendering Template · Alibaba Cloud ESA Pages
        </p>
        <p class="m-0 font-mono">
          Nuxt 4 · Nitro routeRules · Vue 3.5
        </p>
      </div>
    </footer>
  </div>
</template>
