<script setup lang="ts">
import staticArchitecture from "~/assets/images/static-architecture.png";

useHead({
  title: "Image Optimization · ESA Nuxt Hybrid Rendering Template",
});

const remoteImageUrl =
  "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png";
// Keep IPX input site-relative on both SSR and client hydration.
const staticImageSrc = new URL(staticArchitecture, "http://localhost").pathname;
const publicImageSrc = "/images/public-horizon.png";

interface TelemetryState {
  natural: string;
  url: string;
}

const telemetry = reactive<Record<string, TelemetryState>>({
  remote: { natural: "Loading...", url: "--" },
  static: { natural: "Loading...", url: "--" },
  relative: { natural: "Loading...", url: "--" },
});

function readImage(key: string, el: HTMLImageElement | null) {
  if (!el) return;
  const raw = el.currentSrc || el.getAttribute("src") || "";
  let display = raw;
  try {
    const parsed = new URL(raw, window.location.origin);
    if (parsed.origin === window.location.origin) {
      display = `${parsed.pathname}${parsed.search}`;
    }
  } catch {
    // Keep raw string
  }
  telemetry[key] = {
    natural:
      el.naturalWidth > 0 ? `${el.naturalWidth} × ${el.naturalHeight}px` : "Failed",
    url: display,
  };
}

function inspectAll() {
  const pairs: Array<[string, string]> = [
    ["remote", "img-remote"],
    ["static", "img-static"],
    ["relative", "img-relative"],
  ];
  for (const [key, id] of pairs) {
    const img = document.getElementById(id) as HTMLImageElement | null;
    if (!img) continue;
    if (img.complete && img.naturalWidth > 0) {
      readImage(key, img);
    } else {
      img.addEventListener("load", () => readImage(key, img), { once: true });
      img.addEventListener("error", () => readImage(key, img), { once: true });
    }
  }
}

onMounted(() => {
  inspectAll();
});
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-800">
          IMAGE · @nuxt/image
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          Endpoint: /_ipx (IPX / ESA Gateway)
        </span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        Image Optimization
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        Demonstrates
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          &lt;NuxtImg&gt;
        </code>
        resizing and WebP transcoding through
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          /_ipx
        </code>
        across remote HTTPS images, static ES imports from
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          app/assets/
        </code>
        , and relative paths from
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          public/
        </code>
        .
      </p>
    </header>

    <section class="grid gap-6 lg:grid-cols-3">
      <article class="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            01 · Remote Image
          </span>
          <span class="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            image.domains
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          External HTTPS PNG (1004 × 986) authorized via
          <code class="font-mono">image.domains</code>, resized to 502 × 493 WebP (q=75)
          through <code class="font-mono">/_ipx</code>.
        </p>
        <div class="mt-3 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--bg)] aspect-[16/10]">
          <NuxtImg
            id="img-remote"
            :src="remoteImageUrl"
            alt="Remote PNG image optimized by Nuxt Image"
            width="502"
            height="493"
            format="webp"
            quality="75"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="mt-auto pt-3">
          <div class="space-y-1.5 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-[11px]">
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">Decoded</span>
              <span class="text-[var(--ink)]">{{ telemetry.remote.natural }}</span>
            </div>
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">Resolved URL</span>
              <a
                :href="telemetry.remote.url"
                target="_blank"
                rel="noreferrer"
                class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
                :title="telemetry.remote.url"
              >
                {{ telemetry.remote.url }}
              </a>
            </div>
          </div>
        </div>
      </article>

      <article class="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            02 · Static Import
          </span>
          <span class="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            app/assets/
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          Imported from
          <code class="font-mono">~/assets/images/static-architecture.png</code> (1280 ×
          800), fingerprinted under <code class="font-mono">/_nuxt/</code> and transcoded to
          640 × 400 WebP.
        </p>
        <div class="mt-3 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--bg)] aspect-[16/10]">
          <NuxtImg
            id="img-static"
            :src="staticImageSrc"
            alt="Statically imported architectural study optimized by Nuxt Image"
            width="640"
            height="400"
            format="webp"
            quality="75"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="mt-auto pt-3">
          <div class="space-y-1.5 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-[11px]">
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">Decoded</span>
              <span class="text-[var(--ink)]">{{ telemetry.static.natural }}</span>
            </div>
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">Resolved URL</span>
              <a
                :href="telemetry.static.url"
                target="_blank"
                rel="noreferrer"
                class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
                :title="telemetry.static.url"
              >
                {{ telemetry.static.url }}
              </a>
            </div>
          </div>
        </div>
      </article>

      <article class="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            03 · Relative Path
          </span>
          <span class="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            public/
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          Referenced via site-relative path
          <code class="font-mono">/images/public-horizon.png</code> (1280 × 800) and
          optimized to 640 × 400 WebP (q=75) through <code class="font-mono">/_ipx</code>.
        </p>
        <div class="mt-3 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--bg)] aspect-[16/10]">
          <NuxtImg
            id="img-relative"
            :src="publicImageSrc"
            alt="Public relative path horizon study optimized by Nuxt Image"
            width="640"
            height="400"
            format="webp"
            quality="75"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="mt-auto pt-3">
          <div class="space-y-1.5 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-[11px]">
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">Decoded</span>
              <span class="text-[var(--ink)]">{{ telemetry.relative.natural }}</span>
            </div>
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">Resolved URL</span>
              <a
                :href="telemetry.relative.url"
                target="_blank"
                rel="noreferrer"
                class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
                :title="telemetry.relative.url"
              >
                {{ telemetry.relative.url }}
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        Optimization Matrix
      </h2>
      <div class="mt-3 overflow-x-auto">
        <table class="w-full border-collapse text-left text-xs">
          <thead>
            <tr class="border-b border-[var(--border)] text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              <th class="py-2 pr-4">Source Type</th>
              <th class="py-2 pr-4">Input</th>
              <th class="py-2 pr-4">Endpoint</th>
              <th class="py-2">Notes</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border)] text-[var(--ink-secondary)]">
            <tr>
              <td class="py-2.5 pr-4 font-medium text-[var(--ink)]">Remote URL</td>
              <td class="py-2.5 pr-4 font-mono">zos.alipayobjects.com/...</td>
              <td class="py-2.5 pr-4 font-mono">/_ipx</td>
              <td class="py-2.5">Authorized by image.domains, transcoded to WebP</td>
            </tr>
            <tr>
              <td class="py-2.5 pr-4 font-medium text-[var(--ink)]">Static Import</td>
              <td class="py-2.5 pr-4 font-mono">~/assets/images/static-architecture.png</td>
              <td class="py-2.5 pr-4 font-mono">/_ipx</td>
              <td class="py-2.5">Hashed /_nuxt asset passed as site-relative path</td>
            </tr>
            <tr>
              <td class="py-2.5 pr-4 font-medium text-[var(--ink)]">Relative Path</td>
              <td class="py-2.5 pr-4 font-mono">/images/public-horizon.png</td>
              <td class="py-2.5 pr-4 font-mono">/_ipx</td>
              <td class="py-2.5">Served from public/ and resized on demand</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
