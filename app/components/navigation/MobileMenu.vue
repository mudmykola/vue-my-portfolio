<template>
  <div class="mobile-navigation" @keydown.esc.stop.prevent="closeMore">
    <Transition name="mobile-more">
      <button
        v-if="isMoreOpen"
        class="mobile-more-backdrop"
        type="button"
        aria-label="Close the More menu"
        @click="closeMore"
      ></button>
    </Transition>

    <Transition name="mobile-more">
      <section
        v-if="isMoreOpen"
        id="mobile-more-sheet"
        ref="moreSheet"
        class="mobile-more-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-more-title"
        @keydown.tab="trapSheetFocus"
      >
        <div class="mobile-more-sheet__header">
          <div>
            <p class="mobile-more-sheet__eyebrow">MORE DESTINATIONS</p>
            <h2 id="mobile-more-title">More</h2>
          </div>
          <button
            ref="closeButton"
            class="mobile-more-sheet__close"
            type="button"
            aria-label="Close menu"
            @click="closeMore"
          >
            <font-awesome-icon :icon="faXmark" aria-hidden="true" />
          </button>
        </div>

        <nav class="mobile-more-sheet__routes" aria-label="More destinations">
          <NuxtLink
            v-for="item in secondaryItems"
            :key="item.id"
            :to="item.link"
            class="mobile-more-link"
            :class="{ 'mobile-more-link--active': isActive(item.link) }"
            :aria-current="isActive(item.link) ? 'page' : undefined"
            @click="closeMore"
          >
            <font-awesome-icon :icon="item.icon" aria-hidden="true" />
            <span>{{ item.name }}</span>
          </NuxtLink>
        </nav>

        <div v-if="socialLinks.length" class="mobile-more-sheet__socials">
          <span class="mobile-more-sheet__eyebrow">ELSEWHERE</span>
          <div class="mobile-more-sheet__social-list">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              class="mobile-more-social"
              :href="social.href"
              target="_blank"
              rel="noreferrer"
              @click="closeMore"
            >
              <font-awesome-icon :icon="social.icon" aria-hidden="true" />
              <span>{{ social.label }}</span>
            </a>
          </div>
        </div>
      </section>
    </Transition>

    <nav class="mobile-tabbar" aria-label="Primary navigation">
      <NuxtLink
        v-for="item in primaryItems"
        :key="item.id"
        :to="item.link"
        class="mobile-tab"
        :class="{ 'mobile-tab--active': isActive(item.link) }"
        :aria-current="isActive(item.link) ? 'page' : undefined"
      >
        <font-awesome-icon :icon="item.icon" aria-hidden="true" />
        <span>{{ item.mobileLabel }}</span>
      </NuxtLink>

      <button
        ref="moreTrigger"
        class="mobile-tab"
        :class="{ 'mobile-tab--active': isMoreActive || isMoreOpen }"
        type="button"
        :aria-controls="isMoreOpen ? 'mobile-more-sheet' : undefined"
        :aria-expanded="isMoreOpen"
        @click="openMore"
      >
        <font-awesome-icon :icon="faEllipsis" aria-hidden="true" />
        <span>More</span>
      </button>
    </nav>
  </div>
</template>

<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { useRoute } from 'vue-router';
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';
import { faEllipsis, faXmark } from '@fortawesome/free-solid-svg-icons';
import { menuItems } from './navigationData.js';
import { useSiteContent } from '@/composables/useSiteContent.js';

const route = useRoute();
const isMoreOpen = ref(false);
const moreTrigger = ref(null);
const moreSheet = ref(null);
const closeButton = ref(null);
const previousBodyOverflow = ref('');
const previousDocumentOverflow = ref('');
const { data, load } = useSiteContent();

const primaryItems = computed(() =>
  menuItems
    .filter((item) =>
      ['/', '/portfolio', '/about', '/blog'].includes(item.link)
    )
    .map((item) => ({
      ...item,
      mobileLabel: item.link === '/portfolio' ? 'Work' : item.name,
    }))
);
const secondaryItems = computed(() =>
  menuItems.filter((item) => item.link === '/resume')
);
const socialLinks = computed(() => {
  const links = data.value?.aboutPage?.socialLinks ?? {};

  return [
    { label: 'GitHub', href: links.github, icon: faGithub },
    { label: 'LinkedIn', href: links.linkedin, icon: faLinkedin },
    { label: 'Instagram', href: links.instagram, icon: faInstagram },
  ].filter((item) => item.href);
});

const isActive = (link) =>
  route.path === link || (link === '/blog' && route.path.startsWith('/blog/'));
const isMoreActive = computed(() => route.path === '/resume');

const lockPageScroll = () => {
  previousBodyOverflow.value = document.body.style.overflow;
  previousDocumentOverflow.value = document.documentElement.style.overflow;
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';
};

const restorePageScroll = () => {
  document.body.style.overflow = previousBodyOverflow.value;
  document.documentElement.style.overflow = previousDocumentOverflow.value;
};

const openMore = async () => {
  if (isMoreOpen.value) return;

  lockPageScroll();
  isMoreOpen.value = true;
  await nextTick();
  closeButton.value?.focus();
};

const closeMore = async (restoreFocus = true) => {
  if (!isMoreOpen.value) return;

  isMoreOpen.value = false;
  restorePageScroll();
  if (!restoreFocus) return;

  await nextTick();
  moreTrigger.value?.focus();
};

const trapSheetFocus = (event) => {
  if (event.key !== 'Tab' || !moreSheet.value) return;

  const focusable = [
    ...moreSheet.value.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ),
  ].filter((element) => element.getClientRects().length);
  const first = focusable[0];
  const last = focusable.at(-1);

  if (!first || !last) return;

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
};

watch(
  () => route.fullPath,
  () => {
    if (isMoreOpen.value) closeMore(false);
  }
);

onMounted(() => {
  load();
});

onBeforeUnmount(() => {
  if (isMoreOpen.value) restorePageScroll();
});
</script>

<style lang="scss" src="./mobile-menu.scss"></style>
