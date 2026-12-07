<script setup>
import { ref } from 'vue';

defineProps({
  sections: { type: Array, default: () => [] },
  activeSectionId: { type: String, default: '' },
});

const mobileContents = ref(null);

const closeMobileContents = () => {
  if (mobileContents.value) mobileContents.value.open = false;
};
</script>

<template>
  <template v-if="sections.length">
    <details ref="mobileContents" class="blog-article__contents-mobile">
      <summary>
        On this page <span>{{ sections.length }} sections</span>
      </summary>
      <nav aria-label="Article sections">
        <ol>
          <li v-for="section in sections" :key="section.id">
            <a
              :href="`#${section.id}`"
              :aria-current="
                activeSectionId === section.id ? 'location' : undefined
              "
              @click="closeMobileContents"
              >{{ section.title }}</a
            >
          </li>
        </ol>
      </nav>
    </details>
    <aside class="blog-article__contents" aria-label="On this page">
      <p>On this page</p>
      <nav aria-label="Article sections">
        <ol>
          <li v-for="section in sections" :key="section.id">
            <a
              :href="`#${section.id}`"
              :aria-current="
                activeSectionId === section.id ? 'location' : undefined
              "
              >{{ section.title }}</a
            >
          </li>
        </ol>
      </nav>
    </aside>
  </template>
</template>

<style src="./contents.scss" lang="scss" scoped></style>
