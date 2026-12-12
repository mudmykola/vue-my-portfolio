<script setup>
import { computed } from 'vue';
import { Envelope, Phone } from '@/utils/icons.js';
import { Github, Instagram, Linkedin } from '@/utils/icons.js';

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

const contactIcons = {
  Email: Envelope,
  Phone: Phone,
};

const socialProfiles = [
  { key: 'github', label: 'GitHub', icon: Github },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'instagram', label: 'Instagram', icon: Instagram },
];

const directContacts = computed(() =>
  props.contactInfo.filter(
    ({ label, value }) => ['Email', 'Phone'].includes(label) && value
  )
);
const socials = computed(() =>
  socialProfiles.filter(({ key }) => props.socialLinks?.[key])
);
const location = computed(() => {
  const address = props.contactInfo.find(
    (item) => item.label === 'Address'
  )?.value;
  const country = props.contactInfo.find(
    (item) => item.label === 'Residence'
  )?.value;
  return [address, country].filter(Boolean).join(', ');
});

const hrefFor = (item) =>
  item.label === 'Email'
    ? `mailto:${item.value}`
    : `tel:${String(item.value).replace(/\s+/g, '')}`;
</script>

<template>
  <aside class="contact-info-card" aria-labelledby="contact-details-title">
    <h2 id="contact-details-title">
      Let’s discuss<br />your <span>project.</span>
    </h2>
    <p class="contact-info-card__intro">
      Freelance front-end engineer working remotely<span v-if="location">
        from {{ location }}</span
      >.
    </p>

    <ul class="contact-info-list" aria-label="Direct contact details">
      <li v-for="item in directContacts" :key="item.label">
        <a
          class="contact-info-item"
          :href="hrefFor(item)"
          :aria-label="`${item.label}: ${item.value}`"
        >
          <AppIcon :icon="contactIcons[item.label]" aria-hidden="true" />
          <span>{{ item.value }}</span>
        </a>
      </li>
    </ul>

    <ul class="contact-social-list" aria-label="Social profiles">
      <li v-for="profile in socials" :key="profile.key">
        <a
          :href="props.socialLinks[profile.key]"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Open ${profile.label} profile`"
        >
          <AppIcon :icon="profile.icon" aria-hidden="true" />
          <span>{{ profile.label }}</span>
        </a>
      </li>
    </ul>
  </aside>
</template>

<style scoped lang="scss" src="./contact-info-component.scss"></style>
