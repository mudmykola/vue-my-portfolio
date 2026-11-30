<script setup>
import {
  temperature,
  weatherDescription,
  weatherIconUrl,
  weatherError,
  city,
  fetchWeatherData,
  chooseLocation,
} from './weatherData.js';
import { ref, onMounted } from 'vue';

const loading = ref(true);
const runtimeConfig = useRuntimeConfig();
const weatherApiKey = runtimeConfig.public.openWeatherApiKey;

onMounted(() => {
  fetchWeatherData(city.value, weatherApiKey).then(() => {
    loading.value = false;
  });
});

const onChooseLocation = () => chooseLocation(weatherApiKey);
</script>

<template>
  <div class="weather-pill" v-if="!loading && weatherIconUrl">
    <img
      class="weather-pill__icon"
      :src="weatherIconUrl"
      :alt="weatherDescription || 'Weather icon'"
      width="18"
      height="18"
      loading="lazy"
      decoding="async"
    />
    <span class="weather-pill__city">{{ city }}</span>
    <strong class="weather-pill__temp"
      >{{ temperature.toFixed(0) }}&deg;C</strong
    >
    <button
      class="weather-pill__action"
      type="button"
      @click="onChooseLocation"
      aria-label="Choose city"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
        <path
          fill="currentColor"
          d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
        />
      </svg>
    </button>
  </div>
  <div class="weather-pill weather-pill--status" v-else-if="loading">
    Weather...
  </div>
  <div class="weather-pill weather-pill--status" v-else-if="weatherError">
    {{ weatherError }}
  </div>
</template>

<style scoped lang="scss" src="./weather-widget.scss"></style>
