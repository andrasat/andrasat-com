<script setup lang="ts">
const SITE_URL = 'https://andrasat.com'

useSeoMeta({
  title: 'Andra Satria — Forward Deployed / AI Engineer',
  ogTitle: 'Andra Satria — Forward Deployed / AI Engineer',
  description: 'Andra Satria — Forward Deployed / AI Engineer. Full-stack engineer working AI-native, building LLM products at Jitera.',
  ogDescription: 'Andra Satria — Forward Deployed / AI Engineer. Full-stack engineer working AI-native, building LLM products at Jitera.',
  ogType: 'website',
  ogUrl: `${SITE_URL}/`,
  ogImage: `${SITE_URL}/og-home.png`,
  twitterCard: 'summary_large_image',
  twitterTitle: 'Andra Satria — Forward Deployed / AI Engineer',
  twitterDescription: 'Andra Satria — Forward Deployed / AI Engineer. Full-stack engineer working AI-native, building LLM products at Jitera.',
  twitterImage: `${SITE_URL}/og-home.png`
})

useHead({
  link: [
    { rel: 'canonical', href: `${SITE_URL}/` }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Andra Satria',
        url: `${SITE_URL}/`,
        jobTitle: 'Senior Full-Stack Engineer',
        worksFor: {
          '@type': 'Organization',
          name: 'Jitera',
          url: 'https://jitera.com/'
        },
        email: 'mailto:andra.satria1@gmail.com',
        sameAs: [
          'https://www.linkedin.com/in/andrasat/',
          'https://github.com/andrasat'
        ]
      })
    }
  ]
})

const START_DEV_WORK = new Date('2017-07-01T00:00:00.000+07:00')
const yoe = Math.floor((Date.now() - START_DEV_WORK.getTime()) / (1000 * 3600 * 24 * 365))

const skillCategories = [
  { id: 'ai-llm', name: 'AI & LLM', skills: ['Claude Code', 'Codex CLI', 'MCP', 'Mastra', 'Vertex AI', 'LiteLLM', 'Langfuse', 'LLM evals'] },
  { id: 'frontend-mobile', name: 'Frontend & Mobile', skills: ['React', 'Next.js', 'React Native', 'SSR', 'Core Web Vitals'] },
  { id: 'backend-data', name: 'Backend & Data', skills: ['Node.js', 'NestJS', 'Express', 'GraphQL', 'REST APIs', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { id: 'cloud-devops', name: 'Cloud & DevOps', skills: ['AWS', 'GCP', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 'Drone CI', 'Sentry'] }
] as const
</script>

<template>
  <ProductEngine />

  <PageContainer>
    <article class="grid gap-16 md:gap-[4.5rem]">
      <section class="grid gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(12rem,0.8fr)] md:items-end">
        <div class="min-w-0">
          <h2 class="text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink text-balance">
            Systems, from interface to infrastructure.
          </h2>
        </div>

        <aside class="grid min-w-0 gap-4 border-t border-rule pt-4" aria-label="Experience summary">
          <p class="max-w-[66ch] text-[clamp(0.9375rem,1.4vw,1.0625rem)] leading-[1.8] text-muted text-pretty">
            I am a full-stack engineer with <strong class="font-semibold text-ink">{{ yoe }}+ years</strong> of experience in TypeScript, Go and Python, now working AI-native: I own client delivery end to end while orchestrating Claude Code and Codex CLI agents.
          </p>
        </aside>
      </section>

      <section class="grid gap-6" aria-labelledby="capabilities-heading">
        <div class="grid max-w-[66ch] gap-2">
          <h2 id="capabilities-heading" class="text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink text-balance">
            What I work with
          </h2>
          <p class="text-[clamp(0.9375rem,1.4vw,1.0625rem)] leading-[1.8] text-muted text-pretty">
            I work across the full stack and the LLM layer — React and Next.js frontends, Node.js and NestJS services, LLM workflows on Vertex AI, deployed to AWS and GCP.
          </p>
        </div>

        <div class="grid gap-4 md:grid-cols-2" aria-label="Capability index">
          <section v-for="category in skillCategories" :key="category.id" class="grid content-start gap-3 border-t border-rule pt-4" :aria-labelledby="`skill-${category.id}`">
            <h3 :id="`skill-${category.id}`" class="text-base font-semibold leading-snug text-ink">
              {{ category.name }}
            </h3>
            <ul class="flex flex-wrap content-start items-start gap-2" role="list">
              <li v-for="skill in category.skills" :key="skill" class="rounded-lg border border-control px-2 py-1 text-xs font-medium leading-snug text-muted">
                {{ skill }}
              </li>
            </ul>
          </section>
        </div>
      </section>

    </article>
  </PageContainer>
</template>
