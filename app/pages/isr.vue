<script setup lang="ts">
useHead({
  title: "ISR · ESA Nuxt Hybrid Rendering Template",
});

const { data } = await useAsyncData("isr-snapshot", async () => {
  const generatedAt = new Date().toISOString();
  const generationId = crypto.randomUUID().slice(0, 8);
  return { generatedAt, generationId };
});
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800">
          ISR · 10s TTL
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          routeRules: { &apos;/isr&apos;: { isr: 10 } }
        </span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        Incremental Static Regeneration
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        Configured via Nitro <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">routeRules</code>
        with a 10-second revalidation TTL. Requests inside the window reuse the cached HTML
        snapshot; after 10 seconds, the next request triggers automatic background regeneration.
      </p>
    </header>

    <section class="grid gap-4 sm:grid-cols-3">
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          Cached Snapshot (UTC)
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ data?.generatedAt }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          Generation ID
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ data?.generationId }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          Revalidate Interval
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          10 seconds
        </div>
      </div>
    </section>

    <ElapsedClock
      v-if="data?.generatedAt"
      :generated-at="data.generatedAt"
      :revalidate-seconds="10"
    />

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        Time-Based Revalidation Policy
      </h2>
      <ol class="mt-3 mb-0 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
        <li>
          Record the <strong class="text-[var(--ink)]">Generation ID</strong> and
          <strong class="text-[var(--ink)]">Cached Snapshot</strong> timestamp above.
        </li>
        <li>
          Reload within 10 seconds in production or on ESA Pages: the cached snapshot is
          returned immediately without re-executing server data loaders.
        </li>
        <li>
          After the 10-second bar expires, reload to trigger Nitro background regeneration.
        </li>
      </ol>
      <p class="mt-4 mb-0 border-t border-[var(--border)] pt-3 text-xs text-[var(--ink-muted)]">
        Revalidation is governed strictly by the 10-second TTL configured in
        <code class="font-mono">nuxt.config.ts</code>.
      </p>
    </section>
  </div>
</template>
