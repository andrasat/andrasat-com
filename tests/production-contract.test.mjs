import assert from 'node:assert/strict'
import { test } from 'node:test'

const BASE_URL = process.env.BASE_URL ?? 'http://127.0.0.1:3000'

async function getPage(path) {
  const response = await fetch(new URL(path, BASE_URL))
  return { response, html: await response.text() }
}

test('Given retained portfolio routes, When fetched, Then they return 200', async () => {
  for (const path of ['/', '/projects', '/experiences', '/now']) {
    const { response } = await getPage(path)
    assert.equal(response.status, 200, `${path} should remain available`)
  }
})

test('Given removed legal routes, When fetched, Then they return 404', async () => {
  for (const path of ['/legal', '/privacy-policy', '/terms-of-service', '/compliance', '/data-deletion']) {
    const { response } = await getPage(path)
    assert.equal(response.status, 404, `${path} should be removed`)
  }
})

test('Given future-removed mockup routes, When fetched, Then they return 404', async () => {
  for (const path of ['/mockups', '/mockups/evidence-led', '/mockups/quiet-systems', '/mockups/refined-technical']) {
    const { response } = await getPage(path)
    assert.equal(response.status, 404, `${path} should be removed`)
  }
})

test('Given homepage HTML, When rendered, Then introduction is complete immediately and legacy markers are absent', async () => {
  const { response, html } = await getPage('/')
  assert.equal(response.status, 200)

  for (const marker of [
    'Andra Satria.',
    'Building products from 0 to 1.',
    'Now working remotely at',
    'Jitera',
    'Forward Deployed / AI Engineer',
    'Senior Full-Stack Engineer',
    'I am a full-stack engineer with',
    'experience in TypeScript, Go and Python',
    'What I work with'
  ]) {
    assert.ok(html.includes(marker), `homepage should contain ${marker}`)
  }

  for (const marker of ['terminal', 'typewriter', 'devicon', 'Konami', 'Senior Full Stack Developer at Jitera — previously']) {
    assert.ok(!html.includes(marker), `homepage should exclude ${marker}`)
  }
})

test('Given the homepage hero, When its canvas is unavailable, Then project and experience routes remain usable', async () => {
  const { response, html } = await getPage('/')
  assert.equal(response.status, 200)
  assert.match(html, /<canvas\b[^>]*aria-hidden="true"/, 'hero should have a decorative canvas layer')
  assert.match(html, /<a\b[^>]*href="\/projects"[^>]*>Explore projects/, 'hero should retain an HTML project link')
  assert.match(html, /<a\b[^>]*href="\/experiences"[^>]*>View experience/, 'hero should retain an HTML experience link')
})

test('Given projects HTML, When rendered, Then it contains current project facts only', async () => {
  const { response, html } = await getPage('/projects')
  assert.equal(response.status, 200)

  for (const fact of [
    'Projects',
    'pi-llm-self-verify',
    'Independent solution selection for Pi',
    'Release candidate',
    'A Pi package that generates independent, read-only candidate solutions and selects the strongest with a fine-grained logprob verifier.',
    'TypeScript',
    'Pi'
  ]) {
    assert.ok(html.includes(fact), `projects should contain ${fact}`)
  }

  assert.match(html, /<a\b[^>]*\bhref="https:\/\/github\.com\/andrasat\/pi-llm-self-verify"[^>]*>/, 'projects should link to pi-llm-self-verify')

  const body = html.replace(/<head[\s\S]*?<\/head>/, '')
  for (const marker of ['Selected Works', 'andrasat.com', 'aoc', 'Trade Bot', 'Yifa', 'yifa.id']) {
    assert.ok(!body.includes(marker), `projects should exclude ${marker}`)
  }
})

test('Given experiences HTML, When rendered, Then companies appear in current-to-old order', async () => {
  const { response, html } = await getPage('/experiences')
  assert.equal(response.status, 200)

  let previousIndex = -1
  for (const company of ['Jitera', 'Base', 'Lifepal', 'YouExpress', 'RebelWorks']) {
    const index = html.indexOf(company)
    assert.notEqual(index, -1, `experiences should contain ${company}`)
    assert.ok(index > previousIndex, `${company} should follow prior experience`)
    previousIndex = index
  }
})

test('Given retained production HTML, When rendered, Then excluded design markers are absent', async () => {
  for (const path of ['/', '/projects', '/experiences', '/now']) {
    const { response, html } = await getPage(path)
    assert.equal(response.status, 200)
    for (const marker of ['Merriweather', 'Red Hat', 'mockup-', 'font-mono', 'contact.init', '// andrasat']) {
      assert.ok(!html.includes(marker), `${path} should exclude ${marker}`)
    }
  }
})
