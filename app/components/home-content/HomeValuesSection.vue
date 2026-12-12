<script setup>
import { Cube, GaugeHigh, LayerGroup } from '@/utils/icons.js';

defineProps({
  values: { type: Object, required: true },
  about: { type: Object, required: true },
  technologies: { type: Array, default: () => [] },
});

const principleIcons = [LayerGroup, GaugeHigh, Cube];
</script>

<template>
  <section
    id="section-about"
    class="home-section section-about"
    data-scroll-scene
  >
    <div class="about-preview">
      <div class="about-preview__intro">
        <div class="about-preview__copy">
          <p class="section-eyebrow">About me</p>
          <h2>{{ about.title }}</h2>
          <p>{{ about.description }}</p>
          <router-link class="text-link" to="/about"
            >More about my work <span aria-hidden="true">↗</span></router-link
          >
          <ul
            v-if="technologies.length"
            class="about-preview__technologies"
            aria-label="Core technologies"
          >
            <li v-for="technology in technologies" :key="technology">
              {{ technology }}
            </li>
          </ul>
        </div>
        <figure v-if="about.avatar?.image" class="about-preview__portrait">
          <img
            class="about-preview__image"
            :src="about.avatar.image"
            :alt="about.avatar.alt || 'Portrait of Mykola Mud'"
          />
        </figure>
      </div>
      <div class="about-preview__values">
        <article
          v-for="(item, index) in values.cards"
          :key="item.title"
          class="principle-item"
        >
          <div class="principle-item__head">
            <span class="principle-item__index" aria-hidden="true">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <span class="principle-item__icon" aria-hidden="true">
              <AppIcon :icon="principleIcons[index] || Cube" />
            </span>
          </div>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
