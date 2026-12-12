<script setup>
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { useAudioStore } from '@/stores/switchingSound.js';
import { firstName, lastName, menuItems } from './navigationData.js';
import { useSiteContent } from '@/composables/useSiteContent.js';

const route = useRoute();
const audioStore = useAudioStore();
const { data, load } = useSiteContent();
const isCurrentRoute = (link) => route.path === link;

const avatar = computed(() => data.value?.avatars?.[0] ?? null);
const socialLinks = computed(() => {
  const links = data.value?.aboutPage?.socialLinks ?? {};

  return [
    { label: 'GitHub', href: links.github, icon: faGithub },
    { label: 'LinkedIn', href: links.linkedin, icon: faLinkedin },
    { label: 'Instagram', href: links.instagram, icon: faInstagram },
  ].filter((item) => item.href);
});

const playNavSound = () => {
  audioStore.playSound();
};

onMounted(() => {
  load();
});
</script>

<template>
  <div class="header-nav">
    <NuxtLink class="brand" to="/" @click="playNavSound">
      <img
        v-if="avatar?.image"
        class="brand__avatar"
        :src="avatar.image"
        :alt="avatar.alt || `${firstName} ${lastName}`"
      />
      <span v-else class="brand__mark" aria-hidden="true">M</span>
      <div class="brand__text">
        <p>{{ firstName }} {{ lastName }}</p>
        <span>Front-End Engineer</span>
      </div>
    </NuxtLink>

    <nav class="header-nav__menu" aria-label="Main navigation">
      <ul>
        <li v-for="item in menuItems" :key="item.id">
          <NuxtLink
            :to="item.link"
            class="header-link"
            :class="{ 'header-link--active': isCurrentRoute(item.link) }"
            :aria-current="isCurrentRoute(item.link) ? 'page' : undefined"
            @click="playNavSound"
          >
            <span>{{ item.name }}</span>
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <div
      class="header-nav__socials"
      :aria-label="socialLinks.length ? 'Social links' : undefined"
      :aria-hidden="socialLinks.length ? undefined : 'true'"
    >
      <a
        v-for="social in socialLinks"
        :key="social.label"
        :href="social.href"
        class="social-link"
        :aria-label="social.label"
        target="_blank"
        rel="noreferrer"
      >
        <font-awesome-icon :icon="social.icon" aria-hidden="true" />
      </a>
    </div>

    <NuxtLink
      class="mobile-header-contact"
      to="/contact"
      :aria-current="isCurrentRoute('/contact') ? 'page' : undefined"
      @click="playNavSound"
    >
      <font-awesome-icon :icon="faEnvelope" aria-hidden="true" />
      <span>Contact</span>
    </NuxtLink>
  </div>
</template>

<style lang="scss" src="./style.scss"></style>
