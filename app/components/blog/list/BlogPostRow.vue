<script setup>
import {
  featuredTitleParts,
  formatEditorialDate,
  getArticleHref,
  getExcerpt,
  postNumber,
  primaryTopic,
  readTime,
  topicToneClass,
} from '@/utils/blogPresentation.js';

defineProps({
  post: { type: Object, required: true },
  index: { type: Number, required: true },
  currentPage: { type: Number, default: 1 },
  pageOffset: { type: Number, default: 0 },
  returnContext: { type: Object, default: () => ({}) },
});
</script>

<template>
  <router-link
    :to="getArticleHref(post, currentPage, returnContext)"
    class="blog-row"
    :aria-label="`Read article: ${post.title}`"
  >
    <span class="blog-row__number" aria-hidden="true">{{
      postNumber(index, pageOffset)
    }}</span>

    <div class="blog-row__content">
      <div class="blog-row__meta">
        <span
          class="blog-story-meta__category"
          :class="topicToneClass(primaryTopic(post))"
          >{{ primaryTopic(post) }}</span
        >
        <span v-if="post.author">{{ post.author }}</span>
        <time :datetime="post.date">{{ formatEditorialDate(post.date) }}</time>
        <span>{{ readTime(post) }} min read</span>
      </div>
      <h3 :class="topicToneClass(primaryTopic(post))">
        <span
          v-for="(part, partIndex) in featuredTitleParts(post)"
          :key="partIndex"
          :class="{ 'blog-row__title-accent': part.highlighted }"
          >{{ part.text }}</span
        >
      </h3>
      <p>{{ getExcerpt(post, 190) }}</p>
    </div>
  </router-link>
</template>
