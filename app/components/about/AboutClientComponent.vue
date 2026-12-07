<script setup>
const props = defineProps({
  clients: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <ul class="about-clients-grid" aria-label="Teams and brands">
    <li v-for="client in props.clients" :key="client.id">
      <img
        width="140"
        height="68"
        :src="client.image"
        :alt="client.alt"
        loading="lazy"
        decoding="async"
      />
    </li>
  </ul>
</template>

<style scoped lang="scss" src="./about-client-component.scss"></style>
