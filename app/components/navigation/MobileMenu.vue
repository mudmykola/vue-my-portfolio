<template>
  <nav
    class="mobile-navigation"
    aria-label="Mobile navigation"
    @keydown.esc="closeOnEscape"
  >
    <button
      type="button"
      class="mobile-menu-trigger"
      ref="menuTrigger"
      aria-controls="mobile-menu-panel"
      :aria-expanded="isOpen"
      @click="isOpen = !isOpen"
    >
      <font-awesome-icon :icon="isOpen ? faXmark : faBars" aria-hidden="true" />
      <span>{{ isOpen ? 'Close menu' : 'Open menu' }}</span>
    </button>

    <div v-if="isOpen" id="mobile-menu-panel" class="mobile-menu-panel">
      <NuxtLink
        v-for="item in menuItems"
        :key="item.id"
        :to="item.link"
        class="mobile-menu-link"
        :class="{ 'mobile-menu-link--active': isActive(item.link) }"
        :aria-current="isActive(item.link) ? 'page' : undefined"
        @click="isOpen = false"
      >
        <font-awesome-icon :icon="item.icon" aria-hidden="true" />
        <span>{{ item.name }}</span>
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup>
import { nextTick, ref } from 'vue';
import { useRoute } from 'vue-router';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { menuItems } from './navigationData.js';

const route = useRoute();
const isOpen = ref(false);
const menuTrigger = ref(null);

const isActive = (link) => route.path === link;
const closeOnEscape = async (event) => {
  if (!isOpen.value) return;

  event.preventDefault();
  isOpen.value = false;
  await nextTick();
  menuTrigger.value?.focus();
};
</script>

<style lang="scss" src="./mobile-menu.scss"></style>
