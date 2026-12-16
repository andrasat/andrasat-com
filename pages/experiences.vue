<script setup lang="ts">
const SITE_URL = 'https://andrasat.com'

useSeoMeta({
  title: 'Experience — Andra Satria',
  ogTitle: 'Experience — Andra Satria',
  description: 'Work history and professional journey of Andra Satria — full-stack engineer since 2017.',
  ogDescription: 'Work history and professional journey of Andra Satria — full-stack engineer since 2017.',
  ogType: 'website',
  ogUrl: `${SITE_URL}/experiences`,
  ogImage: `${SITE_URL}/og-experiences.png`,
  twitterCard: 'summary_large_image',
  twitterTitle: 'Experience — Andra Satria',
  twitterDescription: 'Work history and professional journey of Andra Satria — full-stack engineer since 2017.',
  twitterImage: `${SITE_URL}/og-experiences.png`
})

useHead({
  link: [
    { rel: 'canonical', href: `${SITE_URL}/experiences` }
  ]
})

const experiences = [
  {
    companyName: 'Jitera',
    companyShortUrl: 'jitera.com',
    companyUrl: 'https://jitera.com/',
    role: 'Senior Full-Stack Engineer',
    startDate: new Date('2024-04-05T00:00:00+07:00'),
    endDate: null,
    description: 'Run two client projects in parallel by orchestrating Claude Code and Codex CLI agents, owning architecture, review and delivery: lead engineer on a Japanese hotel chain booking platform (Next.js, React Native, NestJS on AWS) and an AI impact-analysis platform (Mastra, Claude and Gemini on Vertex AI). Built the team\'s AI dev setup and gave internal talks on AI-assisted development.'
  },
  {
    companyName: 'Base',
    companyShortUrl: 'base.co.id',
    companyUrl: 'https://www.base.co.id',
    role: 'Senior Full-Stack Developer',
    startDate: new Date('2019-11-01T00:00:00+07:00'),
    endDate: new Date('2024-04-05T00:00:00+07:00'),
    description: 'Led the migration of a custom React SSR setup to Next.js (~50% lower LCP), rewrote a backend microservice in Go (~90% lower latency), tuned Kubernetes resources (~20% lower monthly infrastructure cost), and built growth features from launch through Series A.'
  },
  {
    companyName: 'Lifepal',
    companyShortUrl: 'lifepal.co.id',
    companyUrl: 'https://lifepal.co.id/',
    role: 'Software Engineer',
    startDate: new Date('2019-04-01T00:00:00+07:00'),
    endDate: new Date('2019-11-01T00:00:00+07:00'),
    description: 'Rewrote a PHP monolith into NestJS and built installment payments via a third-party gateway.'
  },
  {
    companyName: 'YouExpress',
    companyShortUrl: 'youexpress.co.id',
    companyUrl: 'https://youexpress.co.id/',
    role: 'Full-Stack Engineer',
    startDate: new Date('2018-06-01T00:00:00+07:00'),
    endDate: new Date('2019-04-01T00:00:00+07:00'),
    description: 'Built an admin dashboard tracking packages from customs to delivery and automated AWS deploys.'
  },
  {
    companyName: 'RebelWorks',
    companyShortUrl: 'rebelworks.co',
    companyUrl: 'https://www.rebelworks.co/',
    role: 'Junior Developer',
    startDate: new Date('2017-07-01T00:00:00+07:00'),
    endDate: new Date('2018-05-01T00:00:00+07:00'),
    description: 'Built an admin dashboard for a logistics client with integrated digital-locker and routing systems.'
  }
]
</script>

<template>
  <PageContainer>
    <section class="mx-auto max-w-3xl" aria-labelledby="experience-heading">
      <header class="mb-[4.5rem] flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h1 id="experience-heading" class="text-[clamp(2.5rem,7vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink text-balance">
          Professional Journey
        </h1>
        <TextLink href="https://www.linkedin.com/in/andrasat/" class="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm font-medium">
          View LinkedIn →
        </TextLink>
      </header>

      <ol class="border-t border-rule">
        <li
          v-for="experience in experiences"
          :key="experience.companyName"
          class="grid min-w-0 gap-4 border-b border-rule py-6 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-6"
        >
          <p class="text-xs font-semibold tracking-wide text-muted">
            {{ formatDate(experience.startDate) }} — {{ experience.endDate ? formatDate(experience.endDate) : 'Present' }}
          </p>
          <div class="min-w-0 space-y-4">
            <div class="space-y-1">
              <h2 class="text-base font-semibold leading-[1.35] text-ink">
                {{ experience.role }}
              </h2>
              <TextLink :href="experience.companyUrl" class="text-sm font-semibold">
                {{ experience.companyName }}
              </TextLink>
            </div>
            <p class="max-w-[66ch] text-sm leading-7 text-muted">
              {{ experience.description }}
            </p>
          </div>
        </li>
      </ol>
    </section>
  </PageContainer>
</template>
