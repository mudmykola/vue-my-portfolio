<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';
import { useSiteContent } from '@/composables/useSiteContent.js';
import {
  firstName,
  lastName,
  menuItems,
} from '@/components/navigation/navigationData.js';

const route = useRoute();
const currentYear = new Date().getFullYear();
const { data, load } = useSiteContent();
const showBackToTop = ref(false);

const socialLinks = computed(() => {
  const links = data.value?.aboutPage?.socialLinks ?? {};

  return [
    { label: 'GitHub', href: links.github, icon: faGithub },
    { label: 'LinkedIn', href: links.linkedin, icon: faLinkedin },
    { label: 'Instagram', href: links.instagram, icon: faInstagram },
  ].filter(({ href }) => href);
});

const isCurrentRoute = (path) => route.path === path;
const updateBackToTopVisibility = () => {
  showBackToTop.value = window.scrollY > 400;
};

onMounted(() => {
  if (!data.value) load();
  updateBackToTopVisibility();
  window.addEventListener('scroll', updateBackToTopVisibility, {
    passive: true,
  });
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateBackToTopVisibility);
});
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__main">
        <nav class="site-footer__navigation" aria-label="Footer navigation">
          <ul>
            <li v-for="item in menuItems" :key="item.id">
              <router-link
                :to="item.link"
                :aria-current="isCurrentRoute(item.link) ? 'page' : undefined"
              >
                {{ item.name }}
              </router-link>
            </li>
          </ul>
        </nav>

        <div
          v-if="socialLinks.length"
          class="site-footer__socials"
          role="group"
          aria-label="Social profiles"
        >
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            :aria-label="social.label"
            target="_blank"
            rel="noreferrer"
          >
            <font-awesome-icon :icon="social.icon" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div class="site-footer__bottom">
        <p>© {{ currentYear }} {{ firstName }} {{ lastName }}</p>
      </div>
    </div>
  </footer>

  <a
    class="site-footer__top"
    :class="{ 'site-footer__top--visible': showBackToTop }"
    href="#page-top"
    aria-label="Back to top"
    :aria-hidden="!showBackToTop"
    :tabindex="showBackToTop ? 0 : -1"
  >
    <span aria-hidden="true">↑</span>
  </a>
</template>

<style lang="scss" scoped src="./site-footer.scss"></style>
