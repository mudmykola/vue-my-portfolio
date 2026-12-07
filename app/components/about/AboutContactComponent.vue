<script setup>
import { computed } from 'vue';
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';
import {
  faLocationDot,
  faEnvelope,
  faPhone,
  faGlobe,
} from '@fortawesome/free-solid-svg-icons';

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
  github: faGithub,
  instagram: faInstagram,
  linkedin: faLinkedin,
};

const contactIcons = {
  Location: faLocationDot,
  Email: faEnvelope,
  Phone: faPhone,
  Skype: faGlobe,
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
      <li v-for="info in displayedContacts" :key="info.label">
        <font-awesome-icon
          :icon="contactIcons[info.label]"
          aria-hidden="true"
        />
        <a
          v-if="getHref(info.label, info.value)"
          :href="getHref(info.label, info.value)"
        >
          {{ info.value }}
        </a>
        <span v-else>{{ info.value }}</span>
      </li>
    </ul>

    <ul class="about-social-list" aria-label="Social profiles">
      <li v-for="(link, name) in props.socialLinks" :key="name">
        <a
          :href="link"
          :aria-label="`Visit Mykola on ${name}`"
          :title="name"
          target="_blank"
          rel="noopener noreferrer"
        >
          <font-awesome-icon :icon="socialIcons[name]" aria-hidden="true" />
        </a>
      </li>
    </ul>
  </aside>
</template>

<style scoped lang="scss" src="./about-contact-component.scss"></style>
