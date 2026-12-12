<template>
  <div class="clock-widget" aria-label="Current time and date">
    <div class="clock-time">{{ currentTime }}</div>
    <div class="clock-meta">
      <div class="clock-date">{{ currentDate }}</div>
      <AppIcon :icon="dayNightIcon" class="clock-icon" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import AppIcon from '../../../app/components/AppIcon.vue';
import {
  currentTime,
  currentDate,
  dayNightIcon,
  updateClock,
} from './clockData.js';

let intervalId;

onMounted(() => {
  intervalId = window.setInterval(updateClock, 1000);
});

onUnmounted(() => {
  window.clearInterval(intervalId);
});
</script>

<style lang="scss" scoped src="./style.scss"></style>
