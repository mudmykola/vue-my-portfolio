<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import {
  faCode,
  faStore,
  faChartLine,
  faLayerGroup,
} from '@fortawesome/free-solid-svg-icons';

const props = defineProps({
  services: {
    type: Array,
    default: () => [],
  },
});

const serviceIcons = [faCode, faStore, faChartLine, faLayerGroup];
</script>

<template>
  <ul class="about-services-grid">
    <li
      v-for="service in props.services"
      :key="service.id"
      class="about-service"
    >
      <font-awesome-icon
        class="about-service__icon"
        :icon="serviceIcons[(service.id - 1) % serviceIcons.length]"
        aria-hidden="true"
      />
      <div class="about-service__copy">
        <h3>{{ service.title }}</h3>
        <p>{{ service.desc }}</p>
      </div>
    </li>
  </ul>
</template>

<style scoped lang="scss" src="./about-service-component.scss"></style>
