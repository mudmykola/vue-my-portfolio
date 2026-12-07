<script setup>
import { computed } from 'vue';
import { faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import { getTechnologyIcon } from '@/utils/technologyIcons.js';
const props = defineProps({
  title: String,
  items: { type: Array, default: () => [] },
});

const skills = computed(() =>
  props.items.map((item) => ({
    ...item,
    technologyIcon: getTechnologyIcon(item.name),
  }))
);
</script>

<template>
  <section class="resume-skill-group">
    <header class="resume-skill-group__head">
      <font-awesome-icon :icon="faLayerGroup" aria-hidden="true" />
      <h3>{{ title }}</h3>
    </header>
    <ul class="resume-skill-list">
      <li v-for="item in skills" :key="item.name">
        <span
          v-if="item.technologyIcon.mark"
          class="resume-skill-list__mark"
          :style="{ '--mark-color': item.technologyIcon.color }"
          aria-hidden="true"
        >
          {{ item.technologyIcon.mark }}
        </span>
        <img
          v-else-if="item.technologyIcon.asset"
          class="resume-skill-list__icon"
          :src="item.technologyIcon.asset"
          alt=""
          aria-hidden="true"
        />
        <font-awesome-icon
          v-else
          class="resume-skill-list__icon"
          :icon="item.technologyIcon.icon"
          :style="{ color: item.technologyIcon.color }"
          aria-hidden="true"
        />
        <span>{{ item.name }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped lang="scss" src="./resume-skill-frontend-component.scss"></style>
