<script setup lang="ts">
const SITE_URL = 'https://andrasat.com'

useSeoMeta({
  title: 'Now — Andra Satria',
  ogTitle: 'Now — Andra Satria',
  description: 'What Andra Satria is focused on right now.',
  ogDescription: 'What Andra Satria is focused on right now.',
  ogType: 'website',
  ogUrl: `${SITE_URL}/now`,
  ogImage: `${SITE_URL}/og-now.png`,
  twitterCard: 'summary_large_image',
  twitterTitle: 'Now — Andra Satria',
  twitterDescription: 'What Andra Satria is focused on right now.',
  twitterImage: `${SITE_URL}/og-now.png`
})

useHead({
  link: [
    { rel: 'canonical', href: `${SITE_URL}/now` }
  ]
})

type Segment = string | { readonly text: string, readonly href: string }

const entries: ReadonlyArray<{ readonly label: string, readonly segments: readonly Segment[] }> = [
  {
    label: 'Work',
    segments: [
      'At ',
      { text: 'Jitera', href: 'https://jitera.com/' },
      ', I\'m running two client projects in parallel with Claude Code and Codex CLI agents: a booking platform for a Japanese hotel chain, and an AI impact-analysis platform built on Mastra and Vertex AI.'
    ]
  },
  {
    label: 'Building',
    segments: [
      'A bilingual Japanese and English question-answering system over Japanese AI-governance documents, built eval-first: retrieval quality, answer faithfulness, cost and latency are measured for every configuration.'
    ]
  }
]
</script>

<template>
  <PageContainer>
    <section class="mx-auto max-w-3xl" aria-labelledby="now-heading">
      <header class="mb-[4.5rem]">
        <h1 id="now-heading" class="text-[clamp(2.5rem,7vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink text-balance">
          Now
        </h1>
        <p class="mt-6 text-xs font-semibold tracking-wide text-muted">
          Updated <time datetime="2026-12">December 2026</time> · Jakarta, Indonesia
        </p>
      </header>

      <dl class="border-t border-rule">
        <div
          v-for="entry in entries"
          :key="entry.label"
          class="grid min-w-0 gap-4 border-b border-rule py-6 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-6"
        >
          <dt class="text-xs font-semibold tracking-wide text-muted">
            {{ entry.label }}
          </dt>
          <dd class="max-w-[66ch] text-sm leading-7 text-muted text-pretty">
            <template v-for="(segment, index) in entry.segments" :key="index">
              <TextLink v-if="typeof segment !== 'string'" :href="segment.href">{{ segment.text }}</TextLink>
              <template v-else>{{ segment }}</template>
            </template>
          </dd>
        </div>
      </dl>
    </section>
  </PageContainer>
</template>
