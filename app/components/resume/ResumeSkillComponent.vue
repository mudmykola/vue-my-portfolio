<script setup>
import ResumeSkillFrontendComponent from '@/components/resume/ResumeSkillFrontendComponent.vue';
import ResumeSkillToolsComponent from '@/components/resume/ResumeSkillToolsComponent.vue';

defineProps({
  frontendTitle: String,
  toolsTitle: String,
  frontendItems: { type: Array, default: () => [] },
  toolsItems: { type: Array, default: () => [] },
});
</script>

<template>
  <section
    class="resume-section resume-skills"
    aria-labelledby="resume-skills-title"
  >
    <header class="resume-skills__head">
      <p class="resume-skills__eyebrow">Core stack</p>
      <h2 id="resume-skills-title">Technologies & <span>tools</span></h2>
      <p>
        The core technologies I use to build, optimize, and ship e-commerce
        products.
      </p>
    </header>

    <div class="resume-skill-grid">
      <ResumeSkillFrontendComponent
        :title="frontendTitle"
        :items="frontendItems"
      />
      <ResumeSkillToolsComponent :title="toolsTitle" :items="toolsItems" />
    </div>
  </section>
</template>

<style scoped lang="scss" src="./resume-skill-component.scss"></style>
