<script setup>
import { computed } from 'vue';
import { Github, Instagram, Linkedin } from '@/utils/icons.js';
import { LocationDot, Envelope, Phone, Globe } from '@/utils/icons.js';

const props = defineProps({
  contactInfo: {
    type: Array,
    default: () => [],
  },
  socialLinks: {
    type: Object,
    default: () => ({}),
  },
});

const socialIcons = {
  github: Github,
  instagram: Instagram,
  linkedin: Linkedin,
};

const contactIcons = {
  Location: LocationDot,
  Email: Envelope,
  Phone: Phone,
  Skype: Globe,
};

const displayedContacts = computed(() => {
  const locationParts = props.contactInfo
    .filter((item) => item.label === 'Residence' || item.label === 'Address')
    .map((item) => item.value)
    .filter(Boolean);
  const contacts = props.contactInfo
    .filter((item) => ['Email', 'Phone', 'Skype'].includes(item.label))
    .map((item) => ({ label: item.label, value: item.value }));

  return [
    ...(locationParts.length
      ? [{ label: 'Location', value: locationParts.join(' / ') }]
      : []),
    ...contacts,
  ];
});

const getHref = (label, value) => {
  if (label === 'Phone') return `tel:${value.replace(/[\s()-]/g, '')}`;
  if (label === 'Skype') return `skype:${value}`;
  if (label === 'Email') return `mailto:${value}`;
  return undefined;
};
</script>

<template>
  <aside class="about-contact">
    <ul class="about-contact-list" aria-label="Contact details">
      <li
        v-for="info in displayedContacts"
        :key="info.label"
        :class="{
          'about-contact-list__item--location': info.label === 'Location',
        }"
      >
        <AppIcon :icon="contactIcons[info.label]" aria-hidden="true" />
        <a
          v-if="getHref(info.label, info.value)"
          :href="getHref(info.label, info.value)"
        >
          {{ info.value }}
        </a>
        <span v-else>{{ info.value }}</span>
      </li>
    </ul>

    <div class="about-social">
      <span class="about-social__label" aria-hidden="true">Social</span>
      <ul class="about-social-list" aria-label="Social profiles">
        <li v-for="(link, name) in props.socialLinks" :key="name">
          <a
            :href="link"
            :aria-label="`Visit Mykola on ${name}`"
            :title="name"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppIcon :icon="socialIcons[name]" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped lang="scss" src="./about-contact-component.scss"></style>
