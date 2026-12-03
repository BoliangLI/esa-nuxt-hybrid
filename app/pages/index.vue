<script setup lang="ts">
useHead({
  title: "ESA Nuxt Hybrid Rendering Template",
});

const { data: buildInfo } = await useAsyncData("overview-build", async () => ({
  builtAt: new Date().toISOString(),
}));

const routes = [
  {
    path: "/ssg",
    mode: "SSG",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    directive: "routeRules: { prerender: true }",
    summary:
      "Pre-rendered statically at build time with extracted payload JSON.",
  },
  {
    path: "/isr",
    mode: "ISR",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    directive: "routeRules: { isr: 10 }",
    summary:
      "Cached by Nitro/CDN and automatically regenerated on the first request after 10 seconds.",
  },
  {
    path: "/ssr",
    mode: "SSR",
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
    directive: "routeRules: { ssr: true }",
    summary:
      "Rendered on the server on every request with header and query parameter inspection.",
  },
  {
    path: "/streaming",
    mode: "Streaming",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    directive: "Nitro sendStream (NDJSON)",
    summary:
      "Immediate SSR shell paired with a live staggered ReadableStream from Nitro.",
  },
  {
    path: "/image",
    mode: "Image",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    directive: "@nuxt/image (/_ipx)",
    summary:
      "Tests WebP resizing and quality optimization for remote URLs, static imports, and public paths.",
  },
  {
    path: "/api-demo",
    mode: "API Routes",
    badgeClass: "bg-zinc-100 text-zinc-800 border-zinc-200",
    directive: "server/api/*.ts",
    summary:
      "Interactive bench for GET /api/time and POST /api/echo with latency and SHA-256 verification.",
  },
  {
    path: "/csr",
    mode: "CSR + Cookie",
    badgeClass: "bg-cyan-50 text-cyan-800 border-cyan-200",
    directive: "routeRules: { ssr: false }",
    summary:
      "Nuxt hybrid client-only SPA route using reactive useCookie persistence and browser telemetry.",
  },
];

interface ProbeResult {
  timestamp: string;
  requestId: string;
  runtime: string;
  latencyMs: number;
}

const probe = ref<ProbeResult | null>(null);
const probeLoading = ref(false);
const probeError = ref<string | null>(null);

async function runProbe() {
  probeLoading.value = true;
  probeError.value = null;
  const start = performance.now();
  try {
    const data = await $fetch<{
      timestamp: string;
      requestId: string;
      runtime: string;
    }>("/api/time?label=overview-probe");
    probe.value = {
      timestamp: data.timestamp,
      requestId: data.requestId,
      runtime: data.runtime,
      latencyMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    probeError.value = err instanceof Error ? err.message : "Request failed";
  } finally {
    probeLoading.value = false;
  }
}
</script>

<template>
  <div class="space-y-10">
    <section class="border-t-2 border-[var(--ink)] pt-6">
      <div class="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--ink-muted)]">
        <span>ALIBABA CLOUD ESA PAGES</span>
        <span aria-hidden="true">/</span>
        <span>HYBRID RENDERING REFERENCE</span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
        ESA Nuxt Hybrid Rendering Template
      </h1>
      <p class="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        A hybrid rendering workbench built with Nuxt 4 and Nitro
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">routeRules</code>.
        Each route isolates a distinct rendering mode—prerendered SSG, 10-second ISR,
        dynamic SSR, chunked Nitro streaming, server APIs, and client-only SPA routing.
      </p>
      <div class="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--ink-muted)]">
        <span>Index Mode: Static (Prerendered)</span>
        <span>Built UTC: {{ buildInfo?.builtAt }}</span>
        <span>Framework: Nuxt 4.7 · Nitro · Vue 3.5</span>
      </div>
    </section>

    <section aria-labelledby="matrix-heading">
      <div class="mb-3 flex items-baseline justify-between">
        <h2
          id="matrix-heading"
          class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
        >
          Route Matrix
        </h2>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          {{ routes.length }} routes configured
        </span>
      </div>

      <div class="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                <th class="px-4 py-3">Route</th>
                <th class="px-4 py-3">Mode</th>
                <th class="px-4 py-3">Configuration</th>
                <th class="px-4 py-3">Behavior</th>
                <th class="px-4 py-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border)]">
              <tr
                v-for="item in routes"
                :key="item.path"
                class="transition-colors hover:bg-[var(--bg)]"
              >
                <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[var(--ink)]">
                  {{ item.path }}
                </td>
                <td class="whitespace-nowrap px-4 py-3.5">
                  <span
                    class="inline-block rounded-xs border px-2 py-0.5 font-mono text-[11px] font-medium"
                    :class="item.badgeClass"
                  >
                    {{ item.mode }}
                  </span>
                </td>
                <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                  {{ item.directive }}
                </td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ item.summary }}
                </td>
                <td class="whitespace-nowrap px-4 py-3.5 text-right">
                  <NuxtLink
                    :to="item.path"
                    class="font-mono text-xs font-medium text-[var(--accent)] no-underline hover:text-[var(--accent-hover)] hover:underline"
                  >
                    Open →
                  </NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="m-0 text-sm font-semibold text-[var(--ink)]">
            Live Runtime Probe
          </h2>
          <p class="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
            Verify Nitro server endpoint execution against
            <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-[11px]">
              GET /api/time
            </code>.
          </p>
        </div>
        <button
          type="button"
          :disabled="probeLoading"
          class="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          @click="runProbe"
        >
          {{ probeLoading ? "Requesting..." : "Ping /api/time" }}
        </button>
      </div>

      <p v-if="probeError" class="mt-3 mb-0 font-mono text-xs text-red-700">
        Error: {{ probeError }}
      </p>

      <dl
        v-if="probe"
        class="mt-4 mb-0 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-4"
      >
        <div>
          <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Server UTC
          </dt>
          <dd class="m-0 mt-1 font-mono text-xs text-[var(--ink)]">
            {{ probe.timestamp }}
          </dd>
        </div>
        <div>
          <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Request ID
          </dt>
          <dd class="m-0 mt-1 font-mono text-xs text-[var(--ink)]">
            {{ probe.requestId }}
          </dd>
        </div>
        <div>
          <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Runtime
          </dt>
          <dd class="m-0 mt-1 font-mono text-xs text-[var(--ink)]">
            {{ probe.runtime }}
          </dd>
        </div>
        <div>
          <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Round Trip
          </dt>
          <dd class="m-0 mt-1 font-mono text-xs font-semibold text-[var(--accent)]">
            {{ probe.latencyMs }} ms
          </dd>
        </div>
      </dl>
    </section>
  </div>
</template>
