<script setup>
import { getTechnologyIcon } from '@/utils/technologyIcons.js';

const groups = [
  {
    title: 'Core Frontend & Architecture',
    labels: [
      'TypeScript',
      'JavaScript (ES2024+)',
      'Vue 3',
      'Nuxt 3 / 4',
      'Composition API',
      'Pinia',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Shopify Plus & Commerce',
    labels: [
      'Shopify Plus',
      'Shopify Liquid',
      'Online Store 2.0',
      'Storefront API',
      'Admin API (GraphQL / REST)',
      'Metafields & Metaobjects',
      'GA4 & CRO',
    ],
  },
  {
    title: 'Full-Stack, Edge & AI-Native',
    labels: [
      'Cloudflare Workers & D1',
      'SSR / Hybrid Rendering',
      'REST / GraphQL',
      'Webhooks',
      'Claude Code & AI Agents',
      'Vitest',
      'CI/CD',
    ],
  },
].map(({ title, labels }) => ({
  title,
  technologies: labels.map((label) => ({
    label,
    ...getTechnologyIcon(label),
  })),
}));
</script>

<template>
  <section class="home-section section-expertise">
    <div class="section-intro">
      <p class="section-eyebrow">Expertise</p>
      <h2>Product engineering for Shopify Plus and modern web.</h2>
      <p class="expertise-intro__description">
        From 0→1 web applications to high-converting Shopify Plus ecosystems, I
        architect scalable products with clean integrations, edge performance,
        and AI-native delivery.
      </p>
    </div>
    <div class="expertise-groups" aria-label="Technical expertise">
      <section
        v-for="group in groups"
        :key="group.title"
        class="expertise-group"
        :aria-label="group.title"
      >
        <h3 class="expertise-group__title">{{ group.title }}</h3>
        <ul class="expertise-group__list">
          <li
            v-for="technology in group.technologies"
            :key="technology.label"
            :aria-label="technology.label"
            :title="technology.label"
          >
            <span
              v-if="technology.mark"
              class="expertise-group__mark"
              :style="{ '--mark-color': technology.color }"
              aria-hidden="true"
            >
              {{ technology.mark }}
            </span>
            <img
              v-else-if="technology.asset"
              :src="technology.asset"
              alt=""
              aria-hidden="true"
            />
            <AppIcon
              v-else
              :icon="technology.icon"
              :style="{ color: technology.color }"
              aria-hidden="true"
            />
            <span class="expertise-group__name">{{ technology.label }}</span>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>
