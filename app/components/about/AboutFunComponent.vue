<script setup>
const props = defineProps({
  facts: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <ul class="about-fun-grid">
    <li v-for="fact in props.facts" :key="fact.id">
      <p class="about-fun-grid__value">{{ fact.number }}</p>
      <h3 class="about-fun-grid__title">{{ fact.title }}</h3>
      <p class="about-fun-grid__detail">{{ fact.description }}</p>
    </li>
  </ul>
</template>

<style scoped lang="scss" src="./about-fun-component.scss"></style>
