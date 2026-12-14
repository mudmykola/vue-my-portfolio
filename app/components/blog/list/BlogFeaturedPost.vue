<script setup>
import { ArrowRight } from '@/utils/icons.js';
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
  post: { type: Object, default: null },
  loading: { type: Boolean, default: false },
  totalPostCount: { type: Number, default: 0 },
  currentPage: { type: Number, default: 1 },
  returnContext: { type: Object, default: () => ({}) },
});
</script>

<template>
  <article v-if="post && !loading" class="blog-featured">
    <div class="blog-featured__index" aria-hidden="true">
      <span class="blog-featured__number">{{ postNumber(0) }}</span>
      <span class="blog-featured__slash" aria-hidden="true"></span>
      <span class="blog-featured__total">{{ totalPostCount }}</span>
    </div>

    <div class="blog-featured__content">
      <div class="blog-story-meta">
        <span class="blog-featured__mobile-index" aria-hidden="true">
          <span class="blog-featured__mobile-index-number">{{
            postNumber(0)
          }}</span>
          <span class="blog-featured__mobile-index-divider">/</span>
          <span>Featured</span>
        </span>
        <span
          class="blog-story-meta__category"
          :class="topicToneClass(primaryTopic(post))"
          >{{ primaryTopic(post) }}</span
        >
        <span class="blog-story-meta__separator" aria-hidden="true"></span>
        <template v-if="post.author">
          <span class="blog-story-meta__author">{{ post.author }}</span>
          <span class="blog-story-meta__separator" aria-hidden="true"></span>
        </template>
        <time :datetime="post.date">{{ formatEditorialDate(post.date) }}</time>
        <span class="blog-story-meta__separator" aria-hidden="true"></span>
        <span>{{ readTime(post) }} min read</span>
      </div>

      <h2
        class="blog-featured__title"
        :class="topicToneClass(primaryTopic(post))"
      >
        <router-link :to="getArticleHref(post, currentPage, returnContext)">
          <span
            v-for="(part, index) in featuredTitleParts(post)"
            :key="index"
            :class="{ 'blog-featured__title-accent': part.highlighted }"
            >{{ part.text }}</span
          >
        </router-link>
      </h2>
      <p class="blog-featured__excerpt">{{ getExcerpt(post) }}</p>
      <div v-if="post.image" class="blog-featured__image-wrap">
        <img
          class="blog-featured__image"
          :src="post.image"
          :alt="post.imageAlt || post.title"
          loading="lazy"
          decoding="async"
        />
      </div>
      <router-link
        :to="getArticleHref(post, currentPage, returnContext)"
        class="blog-read-link"
      >
        Read article
        <AppIcon :icon="ArrowRight" aria-hidden="true" />
      </router-link>
    </div>
  </article>

  <section
    v-else-if="loading"
    class="blog-loading__featured"
    aria-label="Loading featured article"
    aria-busy="true"
  >
    <span class="blog-skeleton blog-skeleton--number" aria-hidden="true"></span>
    <div class="blog-loading__copy" aria-hidden="true">
      <div class="blog-loading__meta">
        <span class="blog-skeleton blog-skeleton--mobile-index"></span>
        <span class="blog-skeleton blog-skeleton--meta"></span>
      </div>
      <span class="blog-skeleton blog-skeleton--title"></span>
      <span class="blog-skeleton blog-skeleton--excerpt"></span>
      <span
        v-if="post?.image"
        class="blog-skeleton blog-skeleton--image"
      ></span>
      <span class="blog-skeleton blog-skeleton--link"></span>
    </div>
  </section>
</template>
