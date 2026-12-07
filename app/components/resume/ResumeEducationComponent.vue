<script setup>
import PageSectionHeader from '@/components/shared/PageSectionHeader.vue';

const props = defineProps({
  title: { type: String, default: 'Education & learning' },
  subtitle: { type: String, default: '' },
  items: { type: Array, default: () => [] },
  compact: { type: Boolean, default: false },
});
</script>

<template>
  <section
    class="resume-section resume-education"
    :class="{ 'resume-education--compact': props.compact }"
  >
    <PageSectionHeader
      badge="Education"
      :title="props.title"
      :subtitle="props.subtitle"
      compact
    />

    <ol class="resume-education-list" aria-label="Education and training">
      <li v-for="item in props.items" :key="item.id">
        <span class="resume-education-list__date">{{ item.year }}</span>
        <div class="resume-education-list__content">
          <h3>{{ item.title }}</h3>
          <p>{{ item.institution }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped lang="scss" src="./resume-education-component.scss"></style>
